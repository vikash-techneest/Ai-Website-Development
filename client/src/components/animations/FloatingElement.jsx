import React from 'react';
import { motion } from 'framer-motion';
import { isLowPowerDevice, prefersReducedMotion } from './motionConfig';

export default function FloatingElement({
  children,
  amplitude = 8,
  duration = 5,
  delay = 0,
  rotate = 0,
  className = '',
}) {
  const skipAnimation = prefersReducedMotion() || isLowPowerDevice();

  if (skipAnimation) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        ...(rotate ? { rotate: [-rotate, rotate, -rotate] } : {}),
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
