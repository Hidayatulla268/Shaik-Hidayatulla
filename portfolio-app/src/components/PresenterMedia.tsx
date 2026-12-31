import { useEffect, useRef, useState } from 'react';
import type { PresenterVideoSet } from '../data/presenterMedia';

export type PresenterState = 'idle' | 'active';

interface Props {
  media: PresenterVideoSet;
  state: PresenterState;
  alt: string;
  className?: string;
  objectPositionClass?: string;
  fitClass?: string;
  /** Mirror horizontally (direct hero gaze right-to-left toward page title). */
  mirror?: boolean;
  /** Play clip once, rest on pixel-matched poster for delay ms, then replay once. */
  playOncePauseMs?: number;
  /** Increment to immediately replay when playOncePauseMs is active. */
  replayTrigger?: number;
  /** Use a brief dark obsidian veil dip between distinct clips to avoid ghosting/double-exposure. */
  veilTransition?: boolean;
}

/**
 * Executive cinema video stage:
 * - Zero ghosting / double-exposure: uses a smooth dark obsidian lighting dip between distinct clips.
 * - Zero jump on pause: rests on the exact pixel-matched frame extracted from the clip.
 * - Zero blur wobble: keeps razor-sharp portrait fidelity at all times.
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
  veilTransition = false,
}: Props) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [readySrcs, setReadySrcs] = useState<Record<string, boolean>>({});
  const [isPausedHold, setIsPausedHold] = useState(false);
  const [displayedSrc, setDisplayedSrc] = useState<string | undefined>(media.idleVideo);
  const [veilOpacity, setVeilOpacity] = useState(0);

  const idleRef = useRef<HTMLVideoElement | null>(null);
  const activeRef = useRef<HTMLVideoElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const veilTimerRef = useRef<number | null>(null);

  const uniqueSrcs = Array.from(
    new Set([media.idleVideo, media.activeVideo].filter((s): s is string => Boolean(s)))
  );

  const resolveSrc = (s: PresenterState): string | undefined => {
    if (s === 'active' && media.activeVideo && !failedSrcs[media.activeVideo]) return media.activeVideo;
    if (media.idleVideo && !failedSrcs[media.idleVideo]) return media.idleVideo;
    return undefined;
  };

  const targetSrc = resolveSrc(state);
  const desiredSrc = playOncePauseMs && isPausedHold ? undefined : targetSrc;

  const refFor = (src: string) => (src === media.idleVideo ? idleRef : activeRef);

  const clearTimers = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (veilTimerRef.current) {
      window.clearTimeout(veilTimerRef.current);
      veilTimerRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  // Immediate manual replay (e.g. clicking "Play Intro" during the 2-minute pause)
  useEffect(() => {
    if (!playOncePauseMs || replayTrigger === 0) return;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsPausedHold(false);
    setDisplayedSrc(targetSrc);
    if (targetSrc) {
      const el = refFor(targetSrc).current;
      if (el) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore
        }
        el.play().catch(() => {});
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayTrigger]);

  // Smooth clip switching: brief cinema veil dip avoids awkward double-exposed faces/backgrounds
  useEffect(() => {
    if (desiredSrc === displayedSrc) return;

    if (!veilTransition || !displayedSrc || !desiredSrc) {
      setDisplayedSrc(desiredSrc);
      if (desiredSrc) {
        const el = refFor(desiredSrc).current;
        if (el) {
          if (playOncePauseMs || desiredSrc !== media.idleVideo) {
            try {
              el.currentTime = 0;
            } catch {
              // ignore
            }
          }
          el.play().catch(() => {});
        }
      }
      return;
    }

    // Dip cleanly through #070709 studio darkness (~280ms down, swap, ~380ms up)
    setVeilOpacity(0.92);
    if (veilTimerRef.current) window.clearTimeout(veilTimerRef.current);
    veilTimerRef.current = window.setTimeout(() => {
      setDisplayedSrc(desiredSrc);
      const el = refFor(desiredSrc).current;
      if (el) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore
        }
        el.play().catch(() => {});
      }
      window.requestAnimationFrame(() => setVeilOpacity(0));
    }, 280);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desiredSrc, veilTransition]);

  const handleEnded = (src: string) => {
    if (!playOncePauseMs || src !== displayedSrc) return;
    // Settle invisibly onto the pixel-matched final frame, hold for 2 min, then replay once
    setIsPausedHold(true);
    setDisplayedSrc(undefined);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      setIsPausedHold(false);
      setDisplayedSrc(src);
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

  const showPoster = !displayedSrc || !readySrcs[displayedSrc];
  const mirrorClass = mirror ? '-scale-x-100' : '';

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {/* Pixel-matched resting poster (instant paint & seamless 2-min pause frame) */}
      <img
        src={media.poster}
        alt={alt}
        className={`h-full w-full ${fitClass} ${objectPositionClass} ${mirrorClass} transition-opacity duration-300 ${
          showPoster ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Crisp preloaded video layers */}
      {uniqueSrcs.map((src) => {
        if (failedSrcs[src]) return null;
        const isCurrent = src === displayedSrc && Boolean(readySrcs[src]);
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
            className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} ${mirrorClass} ${
              isCurrent ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
        );
      })}

      {/* Cinema lighting dip veil for seamless clip swaps */}
      {veilTransition && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#070709] transition-opacity duration-300 ease-out"
          style={{ opacity: veilOpacity }}
        />
      )}
    </div>
  );
}
