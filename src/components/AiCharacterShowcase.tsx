import React, { useEffect, useRef } from 'react';
import { Video } from 'lucide-react';

export interface AiCharacterVideoItem {
  id: string;
  url: string;
  poster: string;
  ariaLabel: string;
}

interface AiCharacterShowcaseProps {
  videos: AiCharacterVideoItem[];
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
}

export const AiCharacterShowcase: React.FC<AiCharacterShowcaseProps> = ({
  videos,
  scrollRootRef,
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const focusedIndexRef = useRef<number | null>(null);
  const programmaticPlayRef = useRef<Set<number>>(new Set());

  // Ensure initial muted state and pause all videos on unmount / modal close
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) {
        video.defaultMuted = true;
        video.muted = true;
      }
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) {
          video.pause();
        }
      });
    };
  }, []);

  // Autoplay muted videos when visible in the modal viewport and pause when leaving
  useEffect(() => {
    const elements = videoRefs.current;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idxAttr = entry.target.getAttribute('data-video-index');
          if (idxAttr === null) return;
          const idx = Number(idxAttr);
          const video = videoRefs.current[idx];
          if (!video) return;

          if (entry.isIntersecting) {
            if (focusedIndexRef.current === null || focusedIndexRef.current === idx) {
              if (focusedIndexRef.current === null) {
                video.muted = true;
              }
              if (video.paused) {
                programmaticPlayRef.current.add(idx);
                video.play().catch(() => {
                  programmaticPlayRef.current.delete(idx);
                });
              }
            }
          } else {
            if (!video.paused) {
              video.pause();
            }
            if (focusedIndexRef.current === idx) {
              focusedIndexRef.current = null;
              video.muted = true;
            }
          }
        });
      },
      {
        root: scrollRootRef.current ?? null,
        threshold: 0.25,
      },
    );

    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [scrollRootRef, videos.length]);

  const pauseOtherVideos = (activeIdx: number) => {
    videoRefs.current.forEach((other, idx) => {
      if (idx !== activeIdx && other && !other.paused) {
        other.pause();
      }
    });
  };

  const handleManualPlay = (idx: number) => {
    if (programmaticPlayRef.current.has(idx)) {
      programmaticPlayRef.current.delete(idx);
      return;
    }
    focusedIndexRef.current = idx;
    pauseOtherVideos(idx);
  };

  const handleVolumeChange = (idx: number) => {
    const video = videoRefs.current[idx];
    if (!video) return;
    if (!video.muted && video.volume > 0) {
      focusedIndexRef.current = idx;
      pauseOtherVideos(idx);
      if (video.paused) {
        programmaticPlayRef.current.add(idx);
        video.play().catch(() => {
          programmaticPlayRef.current.delete(idx);
        });
      }
    }
  };

  return (
    <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-5">
      <div className="border-b border-[#2D2424]/10 pb-3">
        <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
          <Video className="w-4 h-4 text-[#E892A2]" />
          <span>Selected AI Character Videos</span>
        </h3>
      </div>

      <div className="space-y-4">
        {/* Vertical Videos: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          {videos.slice(0, 5).map((video, idx) => (
            <div
              key={video.id}
              className="p-2 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 overflow-hidden"
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                data-video-index={idx}
                src={video.url}
                poster={video.poster}
                aria-label={video.ariaLabel}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => handleManualPlay(idx)}
                onVolumeChange={() => handleVolumeChange(idx)}
                className="w-full h-auto object-contain block rounded-xl bg-[#2D2424]/5"
              />
            </div>
          ))}
        </div>

        {/* Final 2 Landscape Videos: 2 equal-width columns spanning full gallery width, 1 col on mobile */}
        {videos.length > 5 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {videos.slice(5).map((video, offsetIdx) => {
              const idx = offsetIdx + 5;
              return (
                <div
                  key={video.id}
                  className="p-2 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 overflow-hidden"
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    data-video-index={idx}
                    src={video.url}
                    poster={video.poster}
                    aria-label={video.ariaLabel}
                    controls
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => handleManualPlay(idx)}
                    onVolumeChange={() => handleVolumeChange(idx)}
                    className="w-full h-auto object-contain block rounded-xl bg-[#2D2424]/5"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
