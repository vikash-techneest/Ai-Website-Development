import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

/**
 * Lightweight GPU radial spotlight container (zero React re-renders, zero spring overhead).
 */
export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(0, 212, 255, 0.14)',
  className = '',
  as = 'div',
  ...rest
}) {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const opacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(240px circle at ${x}px ${y}px, ${spotlightColor}, transparent 72%)`;

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
  };

  const MotionComp = as === 'button' ? motion.button : motion.div;

  return (
    <MotionComp
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity,
          background,
        }}
      />
      {children}
    </MotionComp>
  );
}
