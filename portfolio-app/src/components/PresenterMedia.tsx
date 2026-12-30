import { useEffect, useRef, useState } from 'react';
import type { PresenterVideoSet } from '../data/presenterMedia';

export type PresenterState = 'idle' | 'active' | 'walk';

interface Props {
  media: PresenterVideoSet;
  state: PresenterState;
  alt: string;
  className?: string;
  objectPositionClass?: string;
  fitClass?: string;
  /** Mirror horizontally (e.g. direct hero gesture right-to-left toward the title). */
  mirror?: boolean;
  /** When set (ms), plays the clip once, pauses on the resting poster, then replays after the delay. */
  playOncePauseMs?: number;
  /** Increment this value to immediately trigger a fresh replay when playOncePauseMs is active. */
  replayTrigger?: number;
  /** Enable gentle breathing motion on the resting poster while paused. */
  breathePoster?: boolean;
}

/**
 * Cinema-grade presenter media layer:
 * - Supports mirrored orientation (`mirror`) for natural left/right gaze toward page copy
 * - Supports play-once + timed pause + auto-replay (`playOncePauseMs`)
 * - Performs buttery 1.2s opacity + subtle scale/blur cross-dissolves between clips
 *   with outgoing clip continuing smoothly during fade-out (zero hard cuts).
 */
export function PresenterMedia({
  media,
  state,
  alt,
  className = '',
  objectPositionClass = 'object-top',
  fitClass = 'object-cover',
  mirror = false,
  playOncePauseMs,
  replayTrigger = 0,
  breathePoster = true,
}: Props) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [readySrcs, setReadySrcs] = useState<Record<string, boolean>>({});
  const [isPausedHold, setIsPausedHold] = useState(false);

  const idleRef = useRef<HTMLVideoElement | null>(null);
  const gestureRef = useRef<HTMLVideoElement | null>(null);
  const altRef = useRef<HTMLVideoElement | null>(null);
  const prevSrcRef = useRef<string | undefined>(undefined);
  const holdTimerRef = useRef<number | null>(null);

  const uniqueSrcs = Array.from(
    new Set([media.idleVideo, media.activeVideo, media.walkVideo].filter((s): s is string => Boolean(s)))
  );

  const resolveSrc = (s: PresenterState): string | undefined => {
    if (s === 'walk' && media.walkVideo && !failedSrcs[media.walkVideo]) return media.walkVideo;
    if (s === 'active' && media.activeVideo && !failedSrcs[media.activeVideo]) return media.activeVideo;
    if (media.idleVideo && !failedSrcs[media.idleVideo]) return media.idleVideo;
    return undefined;
  };

  const targetSrc = resolveSrc(state);
  const activeSrc = playOncePauseMs && isPausedHold ? undefined : targetSrc;
  const anyReady = activeSrc ? Boolean(readySrcs[activeSrc]) : false;

  const refFor = (src: string) => {
    if (src === media.idleVideo) return idleRef;
    if (src === media.activeVideo) return gestureRef;
    return altRef;
  };

  const clearHoldTimer = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearHoldTimer();
  }, []);

  // Immediate manual replay support (e.g. clicking "Play Intro" during the 2-minute pause)
  useEffect(() => {
    if (!playOncePauseMs || replayTrigger === 0) return;
    clearHoldTimer();
    setIsPausedHold(false);
    if (targetSrc) {
      const el = refFor(targetSrc).current;
      if (el) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore if metadata not ready
        }
        el.play().catch(() => {});
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayTrigger]);

  // Smooth dissolve controller: rewind incoming clip right before fading it in,
  // while keeping outgoing clip running smoothly as it fades out.
  useEffect(() => {
    if (activeSrc === prevSrcRef.current) return;
    prevSrcRef.current = activeSrc;

    if (!activeSrc) return;
    const el = refFor(activeSrc).current;
    if (!el) return;

    if (playOncePauseMs || activeSrc !== media.idleVideo) {
      try {
        el.currentTime = 0;
      } catch {
        // ignore if metadata not ready
      }
    }
    const p = el.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSrc, playOncePauseMs, media.idleVideo]);

  const handleEnded = (src: string) => {
    if (!playOncePauseMs || src !== activeSrc) return;
    // Smoothly dissolve back to the resting portrait, then wait playOncePauseMs before replaying once
    setIsPausedHold(true);
    clearHoldTimer();
    holdTimerRef.current = window.setTimeout(() => {
      setIsPausedHold(false);
      const el = refFor(src).current;
      if (el) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore
        }
        el.play().catch(() => {});
      }
    }, playOncePauseMs);
  };

  const mirrorClass = mirror ? '-scale-x-100' : '';

  return (
    <div className={`relative h-full w-full ${className}`}>
      {/* Resting high-res studio poster (instant load & calm resting frame during 2-min pause) */}
      <img
        src={media.poster}
        alt={alt}
        className={`h-full w-full ${fitClass} ${objectPositionClass} ${mirrorClass} transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          anyReady ? 'opacity-0' : `${breathePoster ? 'animate-breathe' : ''} opacity-100`
        }`}
      />

      {/* Preloaded video layers with smooth 1.2s cinema dissolve */}
      {uniqueSrcs.map((src) => {
        if (failedSrcs[src]) return null;
        const isCurrent = src === activeSrc && Boolean(readySrcs[src]);
        return (
          <video
            key={src}
            ref={refFor(src)}
            src={src}
            poster={media.poster}
            autoPlay={!playOncePauseMs || (!isPausedHold && src === targetSrc)}
            loop={!playOncePauseMs}
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setReadySrcs((prev) => ({ ...prev, [src]: true }))}
            onCanPlay={() => setReadySrcs((prev) => ({ ...prev, [src]: true }))}
            onEnded={() => handleEnded(src)}
            onError={() => setFailedSrcs((prev) => ({ ...prev, [src]: true }))}
            className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} ${mirrorClass} will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isCurrent
                ? 'scale-100 opacity-100 blur-0'
                : 'pointer-events-none scale-[1.02] opacity-0 blur-[1.5px]'
            }`}
          />
        );
      })}
    </div>
  );
}
