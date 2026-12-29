import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top linear scroll progress bar driven by smooth spring physics.
 */
export default function ScrollProgress({ className = '' }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`h-[2.5px] w-full origin-left bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A] ${className}`}
    />
  );
}
