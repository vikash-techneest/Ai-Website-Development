import React from 'react';
import { motion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE, VIEWPORT_ONCE } from './motionConfig';

const VARIANTS = {
  fadeUp: {
    initial: { opacity: 0, y: 40, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
  },
  fadeDown: {
    initial: { opacity: 0, y: -32, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
  },
  fadeLeft: {
    initial: { opacity: 0, x: 36, scale: 0.97 },
    animate: { opacity: 1, x: 0, scale: 1 },
  },
  fadeRight: {
    initial: { opacity: 0, x: -36, scale: 0.97 },
    animate: { opacity: 1, x: 0, scale: 1 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1 },
  },
  blur: {
    initial: { opacity: 0, y: 28, filter: 'blur(8px)', scale: 0.97 },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 },
  },
  clipReveal: {
    initial: { opacity: 0, clipPath: 'inset(12% 0% 12% 0% round 20px)' },
    animate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 20px)' },
  },
};

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = MOTION_DURATION.reveal,
  className = '',
}) {
  const preset = VARIANTS[variant] || VARIANTS.fadeUp;

  return (
    <motion.div
      initial={preset.initial}
      whileInView={preset.animate}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
