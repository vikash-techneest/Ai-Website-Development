import React, { useState } from 'react';
import { prefersReducedMotion } from './motionConfig';

/**
 * Seamless infinite horizontal marquee with hover/focus pause,
 * directional control, gradient edge masks, and reduced-motion support.
 */
export default function Marquee({
  children,
  direction = 'left', // 'left' | 'right'
  duration = 28,
  paused = false,
  pauseOnHover = true,
  edgeFadeClass = 'from-white',
  className = '',
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = prefersReducedMotion();

  const isPaused = paused || (pauseOnHover && (hovered || focused));

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={() => setFocused(false)}
    >
      {/* Left & Right Gradient Edge Fades */}
      {!reduced && (
        <>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r ${edgeFadeClass} to-transparent sm:w-14`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l ${edgeFadeClass} to-transparent sm:w-14`}
          />
        </>
      )}

      {reduced ? (
        <div className="flex flex-nowrap items-center gap-2.5 overflow-x-auto px-1 py-1 sm:flex-wrap sm:justify-center sm:gap-3">
          {children}
        </div>
      ) : (
        <div
          className="flex w-max will-change-transform"
          style={{
            animationName: direction === 'left' ? 'marquee-left' : 'marquee-right',
            animationDuration: `${duration}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
            {children}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
