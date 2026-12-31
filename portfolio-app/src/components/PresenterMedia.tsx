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
  mirror?: boolean;
  playOncePauseMs?: number;
  replayTrigger?: number;
  onTimeSync?: (timeSec: number, isResting: boolean) => void;
}

/**
 * Lightweight, zero-lag video presenter:
 * - Only decodes & plays the single visible active clip (pauses automatically when scrolled off-screen).
 * - Uses pixel-matched resting poster frames so load and 2-min pause have zero visual jump.
 * - Optional GPU-friendly `onTimeSync` rAF hook lets page lighting track `<video>.currentTime` with zero React re-renders.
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
  onTimeSync,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const onTimeSyncRef = useRef(onTimeSync);
  onTimeSyncRef.current = onTimeSync;

  const [inView, setInView] = useState(true);
  const [isPausedHold, setIsPausedHold] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const activeSrc =
    videoFailed || (playOncePauseMs && isPausedHold)
      ? undefined
      : state === 'active' && media.activeVideo
      ? media.activeVideo
      : media.idleVideo;

  // Pause decoder completely when scrolled out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  // Reset ready state when switching clip source
  useEffect(() => {
    setVideoReady(false);
  }, [activeSrc]);

  // Optional manual replay trigger
  useEffect(() => {
    if (!playOncePauseMs || replayTrigger === 0) return;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsPausedHold(false);
    const v = videoRef.current;
    if (v) {
      try {
        v.currentTime = 0;
      } catch {
        // ignore
      }
      v.play().catch(() => {});
    }
  }, [replayTrigger, playOncePauseMs]);

  // Sync play/pause with viewport visibility
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !activeSrc) return;
    if (inView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, activeSrc]);

  // Zero-re-render rAF lighting sync while video is actively playing in view
  useEffect(() => {
    if (!activeSrc || !inView || isPausedHold) return;
    if (!onTimeSyncRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v && !v.paused) {
        onTimeSyncRef.current?.(v.currentTime, false);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeSrc, inView, isPausedHold]);

  const handleEnded = () => {
    if (!playOncePauseMs) return;
    const v = videoRef.current;
    onTimeSyncRef.current?.(v?.duration || 7.8, true);
    setIsPausedHold(true);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      setIsPausedHold(false);
    }, playOncePauseMs);
  };

  const mirrorStyle = mirror ? { transform: 'scaleX(-1)' } : undefined;

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden bg-transparent ${className}`}>
      {/* Instant pixel-matched poster frame */}
      <img
        src={media.poster}
        alt={alt}
        style={mirrorStyle}
        className={`h-full w-full ${fitClass} ${objectPositionClass}`}
      />

      {/* Single active video decoder (only mounted when playing) */}
      {activeSrc && (
        <video
          ref={videoRef}
          key={activeSrc}
          src={activeSrc}
          poster={media.poster}
          autoPlay={inView}
          loop={!playOncePauseMs}
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onEnded={handleEnded}
          onError={() => setVideoFailed(true)}
          style={mirrorStyle}
          className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-500 ease-out ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
