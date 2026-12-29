import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isLowPowerDevice, prefersReducedMotion } from './motionConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger scrubbed parallax wrapper.
 * Automatically disables heavy scrub transforms on reduced-motion or low-power devices.
 */
export default function ParallaxImage({
  children,
  yOffset = 36,
  scaleFrom = 1,
  scaleTo = 1.03,
  className = '',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isLowPowerDevice()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -yOffset / 2, scale: scaleFrom },
        {
          y: yOffset / 2,
          scale: scaleTo,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [yOffset, scaleFrom, scaleTo]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
