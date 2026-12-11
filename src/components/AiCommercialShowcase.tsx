import React, { useEffect, useRef } from 'react';
import { Video } from 'lucide-react';

export interface AiCommercialVideoItem {
  id: string;
  title: string;
  url: string;
  poster: string;
}

interface AiCommercialShowcaseProps {
  videos: AiCommercialVideoItem[];
  format?: string;
  tools: string[];
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
}

export const AiCommercialShowcase: React.FC<AiCommercialShowcaseProps> = ({
  videos,
  format,
  tools,
  scrollRootRef,
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const focusedIndexRef = useRef<number | null>(null);
  const programmaticPlayRef = useRef<Set<number>>(new Set());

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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2D2424]/10 pb-3">
        <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
          <Video className="w-4 h-4 text-[#E892A2]" />
          <span>Selected Video Concepts</span>
        </h3>
        {format && (
          <span className="shrink-0 text-[11px] font-mono bg-[#FFF9E6] px-2.5 py-1 rounded-md border border-[#2D2424]/10 text-[#2D2424]/80">
            {format}
          </span>
        )}
      </div>

      {/* Two equal-width columns on desktop, one column on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        {videos.map((video, idx) => (
          <div
            key={video.id}
            className="p-3 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-2.5"
          >
            <div className="font-display font-bold text-sm text-[#2D2424]">
              {video.title}
            </div>
            <div className="rounded-xl overflow-hidden bg-[#2D2424]/5">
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
                className="w-full h-auto object-contain block rounded-xl"
              />
            </div>
          </div>
        ))}
      </div>

      {tools.length > 0 && (
        <div className="pt-3 border-t border-[#2D2424]/10 flex flex-wrap gap-1.5">
          {tools.map((tool, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono bg-[#FFF3C7] text-[#2D2424] px-2.5 py-1 rounded font-semibold border border-[#2D2424]/10"
            >
              {tool}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
