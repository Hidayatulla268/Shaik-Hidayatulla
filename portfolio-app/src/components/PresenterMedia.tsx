import { useEffect, useState } from 'react';
import type { PresenterVideoSet } from '../data/presenterMedia';

export type PresenterState = 'idle' | 'active' | 'walk';

interface Props {
  media: PresenterVideoSet;
  state: PresenterState;
  alt: string;
  className?: string;
  objectPositionClass?: string;
  fitClass?: string;
}

/**
 * Seamlessly renders situational looping video clips (idle blink, speaking/gesturing, walking)
 * with smooth opacity cross-fades — and falls back cleanly to the high-res studio portrait
 * with subtle breathing motion when video clips are not configured yet (zero 404 console errors).
 */
export function PresenterMedia({
  media,
  state,
  alt,
  className = '',
  objectPositionClass = 'object-top',
  fitClass = 'object-cover',
}: Props) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const resolveSrc = (s: PresenterState): string | undefined => {
    if (s === 'walk' && media.walkVideo && !failedSrcs[media.walkVideo]) return media.walkVideo;
    if (s === 'active' && media.activeVideo && !failedSrcs[media.activeVideo]) return media.activeVideo;
    if (media.idleVideo && !failedSrcs[media.idleVideo]) return media.idleVideo;
    return undefined;
  };

  const activeSrc = resolveSrc(state);
  const idleSrc = media.idleVideo && !failedSrcs[media.idleVideo] ? media.idleVideo : undefined;
  const gestureSrc = media.activeVideo && !failedSrcs[media.activeVideo] ? media.activeVideo : undefined;
  const walkSrc = media.walkVideo && !failedSrcs[media.walkVideo] ? media.walkVideo : undefined;

  useEffect(() => {
    setFailedSrcs({});
  }, [media.idleVideo, media.activeVideo, media.walkVideo]);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className={`relative h-full w-full ${className}`}>
      {/* Base high-resolution portrait (always present as instant poster & fallback) */}
      <img
        src={media.poster}
        alt={alt}
        className={`h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-500 ${
          activeSrc ? 'opacity-0' : 'animate-breathe opacity-100'
        }`}
      />

      {/* Idle blinking / breathing loop */}
      {idleSrc && (
        <video
          src={idleSrc}
          poster={media.poster}
          autoPlay
          loop
          muted
          playsInline
          onError={() => markFailed(idleSrc)}
          className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-500 ${
            activeSrc === idleSrc ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Active speaking / gesturing clip */}
      {gestureSrc && (
        <video
          src={gestureSrc}
          poster={media.poster}
          autoPlay
          loop
          muted
          playsInline
          onError={() => markFailed(gestureSrc)}
          className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-500 ${
            activeSrc === gestureSrc ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Optional walk / entrance shift clip */}
      {walkSrc && (
        <video
          src={walkSrc}
          poster={media.poster}
          autoPlay
          muted
          playsInline
          onError={() => markFailed(walkSrc)}
          className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-500 ${
            activeSrc === walkSrc ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
