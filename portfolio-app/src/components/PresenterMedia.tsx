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
}

/**
 * Lightweight, zero-lag video presenter:
 * - Only decodes & plays the single visible active clip (pauses automatically when scrolled off-screen).
 * - Uses pixel-matched resting poster frames so load and 2-min pause have zero visual jump.
 * - Uses zero heavy CSS masks or blur filters for buttery 60fps scrolling.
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
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);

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

  // Pause decoder completely when scrolled out of viewport (huge lag fix!)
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

  // Manual replay (clicking Play Intro)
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

  const handleEnded = () => {
    if (!playOncePauseMs) return;
    setIsPausedHold(true);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      setIsPausedHold(false);
    }, playOncePauseMs);
  };

  const mirrorStyle = mirror ? { transform: 'scaleX(-1)' } : undefined;

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden bg-[#060506] ${className}`}>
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
