import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { isLowPowerDevice, prefersReducedMotion } from './motionConfig';

/**
 * Interactive 3D perspective card on desktop mouse hover; static on touch/low-power.
 */
export default function TiltCard({
  children,
  maxTilt = 4,
  perspective = 1100,
  className = '',
  ...rest
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 24 });
  const sy = useSpring(my, { stiffness: 170, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const disabled = prefersReducedMotion() || isLowPowerDevice();

  const handlePointerMove = (e) => {
    if (disabled || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective }} className="w-full">
      <motion.div
        style={disabled ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    </div>
  );
}
