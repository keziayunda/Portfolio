import React, { useEffect, useRef } from 'react';

export interface VideoScriptResultShowcaseProps {
  ideaImage: { url: string; alt: string };
  scriptTableImage: { url: string; alt: string };
  reelVideo: { url: string; poster: string; title: string };
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
  onEnlargeImage: (img: { url: string; alt: string }) => void;
}

export const VideoScriptResultShowcase: React.FC<VideoScriptResultShowcaseProps> = ({
  ideaImage,
  scriptTableImage,
  reelVideo,
  scrollRootRef,
  onEnlargeImage,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
    }

    return () => {
      if (video) {
        video.pause();
      }
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (video.paused) {
              video.play().catch(() => {
                // Poster image remains visible if browser blocks autoplay
              });
            }
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      {
        root: scrollRootRef.current ?? null,
        threshold: 0.25,
      },
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [scrollRootRef]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
      {/* Left: Script & Planning */}
      <div className="md:col-span-7 space-y-3 min-w-0">
        <div className="text-xs font-display font-bold text-[#2D2424]">
          Script &amp; Planning
        </div>

        <div className="space-y-3">
          {/* 1. Idea screenshot (compact) */}
          <div className="max-w-[260px] rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-1.5">
            <button
              type="button"
              onClick={() => onEnlargeImage(ideaImage)}
              aria-label={`Enlarge ${ideaImage.alt}`}
              className="w-full block cursor-zoom-in rounded-lg overflow-hidden hover:opacity-95 transition-opacity"
            >
              <img
                src={ideaImage.url}
                alt={ideaImage.alt}
                className="w-full h-auto object-contain rounded-lg"
              />
            </button>
          </div>

          {/* 2. Script / Visual table screenshot (full column width) */}
          <div className="w-full rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-1.5">
            <button
              type="button"
              onClick={() => onEnlargeImage(scriptTableImage)}
              aria-label={`Enlarge ${scriptTableImage.alt}`}
              className="w-full block cursor-zoom-in rounded-lg overflow-hidden hover:opacity-95 transition-opacity"
            >
              <img
                src={scriptTableImage.url}
                alt={scriptTableImage.alt}
                className="w-full h-auto object-contain rounded-lg"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Right: Final Reel */}
      <div className="md:col-span-5 space-y-3 min-w-0">
        <div className="text-xs font-display font-bold text-[#2D2424]">
          Final Reel
        </div>

        <div className="w-full max-w-[300px] md:max-w-full mx-auto p-2 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 overflow-hidden">
          <video
            ref={videoRef}
            src={reelVideo.url}
            poster={reelVideo.poster}
            aria-label={reelVideo.title}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-auto object-contain block rounded-xl bg-[#2D2424]/5"
          />
        </div>
      </div>
    </div>
  );
};
