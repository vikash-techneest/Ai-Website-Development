import React from 'react';
import { motion } from 'framer-motion';
import { LuSparkles } from 'react-icons/lu';
import techneestLogo from '../assets/techneest-logo.jpg';

/**
 * 3D Tactile Logo + Extruded Wordmark for TechNeest Academy.
 */
export function TechNeestWordmark3D({
  variant = 'light', // 'light' | 'dark'
  className = '',
}) {
  const isDark = variant === 'dark';

  return (
    <span className={`relative inline-block font-display font-extrabold tracking-tight ${className}`}>
      {/* Extruded 3D Back Depth Layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-[0.5px] translate-y-[2px] select-none"
        style={{
          color: isDark ? '#0038b8' : '#b4c6ea',
          textShadow: isDark
            ? '0 1px 0 #002387, 0 2px 6px rgba(0, 212, 255, 0.35)'
            : '0 1px 0 #9bb2df, 0 3px 6px rgba(0, 87, 255, 0.18)',
        }}
      >
        TechNeest Academy
      </span>

      {/* Front Illuminated Face */}
      <span className="relative z-10">
        <span
          className={
            isDark
              ? 'bg-gradient-to-b from-[#66E5FF] via-[#00D4FF] to-[#3B82F6] bg-clip-text text-transparent'
              : 'text-gradient-cool'
          }
        >
          TechNeest
        </span>{' '}
        <span className={isDark ? 'text-white' : 'text-[#0B1026]'}>
          Academy
        </span>
      </span>
    </span>
  );
}

export default function TechNeestBrand3D({
  variant = 'light', // 'light' | 'dark'
  subtitle = 'AI Website Development',
  showLiveBadge = false,
  size = 'md', // 'sm' | 'md' | 'lg'
}) {
  const isDark = variant === 'dark';

  const tileSizeClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl p-1'
      : size === 'lg'
        ? 'h-11 w-11 rounded-2xl p-1.5 sm:h-12 sm:w-12'
        : 'h-11 w-11 rounded-xl p-1';

  const titleSizeClass =
    size === 'sm'
      ? 'text-sm'
      : size === 'lg'
        ? 'text-base sm:text-xl'
        : 'text-[15.5px] sm:text-lg';

  return (
    <div className="flex items-center gap-2.5 sm:gap-3" style={{ perspective: 600 }}>
      <motion.div
        whileHover={{ rotateX: 10, rotateY: -12, y: -2, scale: 1.06 }}
        whileTap={{ scale: 0.95, y: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 20 }}
        className={`flex shrink-0 items-center justify-center overflow-hidden ${tileSizeClass} ${
          isDark ? 'logo-3d-tile-dark' : 'logo-3d-tile'
        }`}
      >
        <img
          src={techneestLogo}
          alt="TechNeest Academy Logo"
          className="h-full w-full object-contain drop-shadow-xs"
        />
      </motion.div>

      <div className="leading-tight">
        <TechNeestWordmark3D variant={variant} className={`block ${titleSizeClass}`} />
        {subtitle && (
          <span
            className={`mt-0.5 flex items-center gap-1.5 font-semibold uppercase tracking-wider ${
              size === 'sm' ? 'text-[10px]' : 'text-[10.5px] sm:text-[11px]'
            } ${isDark ? 'text-[#00D4FF]' : 'text-[#0057FF]'}`}
          >
            <span>{subtitle}</span>
            {showLiveBadge && (
              <span className="hidden items-center gap-1 rounded-full bg-[#00D4FF]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#0057FF] sm:inline-flex">
                <LuSparkles className="h-2.5 w-2.5" />
                Live
              </span>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
