import React, { useEffect, useRef } from 'react';
import { Video } from 'lucide-react';

export interface ShortFormVideoItem {
  id: string;
  url: string;
  poster: string;
  title: string;
}

interface ShortFormVideoShowcaseProps {
  videos: ShortFormVideoItem[];
  format?: string;
  tools: string[];
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
}

export const ShortFormVideoShowcase: React.FC<ShortFormVideoShowcaseProps> = ({
  videos,
  format,
  tools,
  scrollRootRef,
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const focusedIndexRef = useRef<number | null>(null);
  const programmaticPlayRef = useRef<Set<number>>(new Set());
  const visibleSetRef = useRef<Set<number>>(new Set());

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
            visibleSetRef.current.add(idx);
            // Only autoplay muted if no other video is currently focused by user interaction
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
            visibleSetRef.current.delete(idx);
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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2D2424]/10 pb-3">
        <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
          <Video className="w-4 h-4 text-[#E892A2]" />
          <span>Selected Video Edits</span>
        </h3>
        <span className="shrink-0 text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
          {videos.length} Videos
        </span>
      </div>

      {/* First 6 Vertical Videos: 3 cols desktop, 2 cols tablet, 1 col mobile */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          {videos.slice(0, 6).map((video, idx) => (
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
                aria-label={video.title}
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
        {videos.length > 6 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {videos.slice(6).map((video, offsetIdx) => {
              const idx = offsetIdx + 6;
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
                    aria-label={video.title}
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

      {/* Existing format and tool badges beneath the showcase */}
      <div className="pt-3 border-t border-[#2D2424]/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tools.map((tool, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono bg-[#FFF3C7] text-[#2D2424] px-2.5 py-1 rounded font-semibold border border-[#2D2424]/10"
            >
              {tool}
            </span>
          ))}
        </div>
        {format && (
          <span className="text-[11px] font-mono bg-[#FFF9E6] px-2.5 py-1 rounded-md border border-[#2D2424]/10 text-[#2D2424]/80">
            {format}
          </span>
        )}
      </div>
    </div>
  );
};
