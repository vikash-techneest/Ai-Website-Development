import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { MOTION_EASE, prefersReducedMotion } from './motionConfig';

export default function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1.25,
  delay = 0,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const [display, setDisplay] = useState(
    decimals > 0 ? target.toFixed(decimals) : target.toLocaleString('en-US')
  );

  useEffect(() => {
    if (!isInView || prefersReducedMotion()) return;
    const controls = animate(0, target, {
      duration,
      delay,
      ease: MOTION_EASE,
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString('en-US'));
        }
      },
    });
    return () => controls.stop();
  }, [isInView, target, decimals, duration, delay]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
