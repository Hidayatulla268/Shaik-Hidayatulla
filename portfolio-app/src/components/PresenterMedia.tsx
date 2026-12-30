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
}

/**
 * Seamlessly cross-fades preloaded silent MP4 presenter clips inside the dark stage
 * so switching between idle breathing/blinking and presenting hand gestures looks like
 * one continuous person living inside the page.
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
  const [readySrcs, setReadySrcs] = useState<Record<string, boolean>>({});
  const idleRef = useRef<HTMLVideoElement | null>(null);
  const gestureRef = useRef<HTMLVideoElement | null>(null);
  const altRef = useRef<HTMLVideoElement | null>(null);

  const uniqueSrcs = Array.from(
    new Set([media.idleVideo, media.activeVideo, media.walkVideo].filter((s): s is string => Boolean(s)))
  );

  const resolveSrc = (s: PresenterState): string | undefined => {
    if (s === 'walk' && media.walkVideo && !failedSrcs[media.walkVideo]) return media.walkVideo;
    if (s === 'active' && media.activeVideo && !failedSrcs[media.activeVideo]) return media.activeVideo;
    if (media.idleVideo && !failedSrcs[media.idleVideo]) return media.idleVideo;
    return undefined;
  };

  const activeSrc = resolveSrc(state);
  const anyReady = activeSrc ? Boolean(readySrcs[activeSrc]) : false;

  // Keep active clip smoothly playing
  useEffect(() => {
    const map: Array<[string | undefined, HTMLVideoElement | null]> = [
      [media.idleVideo, idleRef.current],
      [media.activeVideo, gestureRef.current],
      [media.walkVideo, altRef.current],
    ];
    for (const [src, el] of map) {
      if (!el || !src) continue;
      if (src === activeSrc) {
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    }
  }, [activeSrc, media.idleVideo, media.activeVideo, media.walkVideo]);

  const markReady = (src: string) => setReadySrcs((prev) => ({ ...prev, [src]: true }));
  const markFailed = (src: string) => setFailedSrcs((prev) => ({ ...prev, [src]: true }));

  const refFor = (src: string) => {
    if (src === media.idleVideo) return idleRef;
    if (src === media.activeVideo) return gestureRef;
    return altRef;
  };

  return (
    <div className={`relative h-full w-full ${className}`}>
      {/* Instant high-res studio poster shown until first video frame paints */}
      <img
        src={media.poster}
        alt={alt}
        className={`h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-700 ${
          anyReady ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Preloaded unique video layers with smooth 700ms cross-fade */}
      {uniqueSrcs.map((src) => {
        if (failedSrcs[src]) return null;
        const isCurrent = src === activeSrc && readySrcs[src];
        return (
          <video
            key={src}
            ref={refFor(src)}
            src={src}
            poster={media.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => markReady(src)}
            onCanPlay={() => markReady(src)}
            onError={() => markFailed(src)}
            className={`absolute inset-0 h-full w-full ${fitClass} ${objectPositionClass} transition-opacity duration-700 ease-out ${
              isCurrent ? 'opacity-100' : 'opacity-0'
            }`}
          />
        );
      })}
    </div>
  );
}
