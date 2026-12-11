import React, { useEffect, useState } from 'react';

export const RetroCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isTextTarget, setIsTextTarget] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch / coarse pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isTextInput = Boolean(
          target.closest('input, textarea, select, [contenteditable="true"]')
        );
        setIsTextTarget(isTextInput);

        const isClickable = Boolean(
          target.closest('a, button, [role="button"], .cursor-pointer, [data-cursor-interactive="true"]')
        );
        setIsPointer(isClickable && !isTextInput);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible || isTextTarget) {
    return null;
  }

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        willChange: 'transform',
      }}
    >
      {isPointer ? (
        /* Small, simple four-point star cursor */
        <div className="-translate-x-1/2 -translate-y-1/2 select-none filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Dark Outline */}
            <path
              d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
              fill="#2D2424"
              stroke="#2D2424"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Simple Golden Star Core */}
            <path
              d="M12 3.2L14.2 9.8L20.8 12L14.2 14.2L12 20.8L9.8 14.2L3.2 12L9.8 9.8L12 3.2Z"
              fill="#FDE047"
            />
          </svg>
        </div>
      ) : (
        /* Normal retro arrow pointer */
        <div className="-translate-x-1 -translate-y-1 select-none filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Dark Outline */}
            <path
              d="M2 1L2 19L7 14L11 22L14 20.5L10 12.5L17 12.5L2 1Z"
              fill="#2D2424"
            />
            {/* Crisp Pure White / Cream Core */}
            <path
              d="M3.5 3.2L3.5 16.5L7.3 12.7L10.5 19.3L12.2 18.5L9 11.7L14.4 11.7L3.5 3.2Z"
              fill="#FFFDF7"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
