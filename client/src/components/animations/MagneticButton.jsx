import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { SPRING_TACTILE, prefersReducedMotion } from './motionConfig';

/**
 * Reusable tactile CTA wrapper with magnetic cursor pull, scale micro-interactions,
 * optional shine sweep, and accessible keyboard focus states.
 */
export default function MagneticButton({
  children,
  as = 'button',
  href,
  onClick,
  type = 'button',
  disabled = false,
  strength = 0.2,
  shine = false,
  className = '',
  ...rest
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });
  const [ripple, setRipple] = useState(null);

  const handlePointerMove = (e) => {
    if (disabled || e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = (e.clientX - rect.left - rect.width / 2) * strength;
    const offsetY = (e.clientY - rect.top - rect.height / 2) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now(),
    });
    if (onClick) onClick(e);
  };

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type : undefined}
      disabled={as === 'button' ? disabled : undefined}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={SPRING_TACTILE}
      className={`magnetic-btn relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057FF] ${className}`}
      {...rest}
    >
      {shine && !disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
        />
      )}

      {ripple && (
        <motion.span
          key={ripple.id}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          onAnimationComplete={() => setRipple(null)}
          style={{ left: ripple.x, top: ripple.y }}
          className="pointer-events-none absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35"
        />
      )}

      {children}
    </MotionTag>
  );
}
