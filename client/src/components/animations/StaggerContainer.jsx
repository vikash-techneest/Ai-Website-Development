import React from 'react';
import { motion } from 'framer-motion';
import { MOTION_EASE, MOTION_STAGGER, VIEWPORT_ONCE } from './motionConfig';

export function StaggerContainer({
  children,
  stagger = MOTION_STAGGER.normal,
  delayChildren = 0.04,
  immediate = false,
  className = '',
}) {
  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  y = 24,
  blur = false,
  className = '',
}) {
  const itemVariants = {
    hidden: {
      opacity: 0,
      y,
      scale: 0.97,
      ...(blur ? { filter: 'blur(6px)' } : {}),
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      ...(blur ? { filter: 'blur(0px)' } : {}),
      transition: {
        duration: 0.55,
        ease: MOTION_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export default StaggerContainer;
