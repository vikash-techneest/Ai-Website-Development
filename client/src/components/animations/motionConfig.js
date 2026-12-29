/**
 * Centralized animation configuration inspired by Mindly AI / Framer motion language.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.25,
  base: 0.55,
  reveal: 0.7,
  slow: 0.9,
};

export const MOTION_STAGGER = {
  tight: 0.06,
  normal: 0.1,
  relaxed: 0.14,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
};

export const HERO_TIMELINE = {
  badge: 0,
  heading: 0.15,
  highlight: 0.3,
  description: 0.45,
  badges: 0.6,
  cta: 0.75,
  stats: 0.9,
};

export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 340,
  damping: 22,
  mass: 0.7,
};

export const SPRING_SOFT = {
  type: 'spring',
  stiffness: 220,
  damping: 24,
};

export function prefersReducedMotion() {
  return false;
}

export function isLowPowerDevice() {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  return cores <= 1 || memory <= 1;
}
