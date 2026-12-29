import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const DEFAULT_PHRASES = ['Your Ideas.', 'AI Tools.', 'Your Own Website.'];

export default function AnimatedTagline({
  tagline = 'Your Ideas. AI Tools. Your Own Website.',
  variant = 'light', // 'light' | 'dark'
  layoutKey = 'hero',
  baseDelay = 0.14,
  className = '',
}) {
  const phrases = React.useMemo(() => {
    const parts = String(tagline)
      .split(/(?<=\.)\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length > 0 ? parts : DEFAULT_PHRASES;
  }, [tagline]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % phrases.length);
    }, 1600);
    return () => clearInterval(timer);
  }, [paused, phrases.length]);

  const isDark = variant === 'dark';

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`flex max-w-full flex-wrap items-baseline gap-x-2 gap-y-1 sm:gap-x-2.5 sm:gap-y-1.5 ${className}`}
      aria-label={tagline}
    >
      {phrases.map((phrase, idx) => {
        const isActive = idx === activeIdx;

        return (
          <motion.span
            key={phrase}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.48,
              delay: baseDelay + idx * 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-flex"
          >
            <motion.span
              animate={{
                y: isActive ? -2 : 0,
                opacity: isActive ? 1 : isDark ? 0.72 : 0.78,
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className="relative inline-block cursor-pointer pb-1 font-display text-[15.5px] font-extrabold leading-snug tracking-tight min-[380px]:text-[17px] sm:cursor-default sm:text-xl lg:text-2xl"
            >
              <span
                className={
                  isActive
                    ? isDark
                      ? 'bg-gradient-to-r from-[#00D4FF] via-white to-[#FFB800] bg-clip-text text-transparent'
                      : 'text-gradient-brand'
                    : isDark
                      ? 'text-white/80'
                      : 'text-[#0B1026]/80'
                }
              >
                {phrase}
              </span>

              {isActive && (
                <motion.span
                  layoutId={`taglineUnderline-${layoutKey}`}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
                />
              )}
            </motion.span>
          </motion.span>
        );
      })}
    </div>
  );
}
