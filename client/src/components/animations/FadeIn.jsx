import React from 'react';
import { motion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE, VIEWPORT_ONCE } from './motionConfig';

const DIRECTION_MAP = {
  up: { y: 32, x: 0 },
  down: { y: -32, x: 0 },
  left: { x: 32, y: 0 },
  right: { x: -32, y: 0 },
  none: { x: 0, y: 0 },
};

export default function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  duration = MOTION_DURATION.reveal,
  blur = false,
  immediate = false,
  className = '',
}) {
  const offset = DIRECTION_MAP[direction] || DIRECTION_MAP.up;

  const initialState = {
    opacity: 0,
    ...offset,
    ...(blur ? { filter: 'blur(8px)' } : {}),
  };

  const targetState = {
    opacity: 1,
    x: 0,
    y: 0,
    ...(blur ? { filter: 'blur(0px)' } : {}),
  };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={targetState}
        transition={{ duration, delay, ease: MOTION_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={targetState}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
