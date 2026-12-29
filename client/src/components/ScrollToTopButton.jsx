import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { LuArrowUp } from 'react-icons/lu';

export function scrollPageToTop() {
  if (typeof window !== 'undefined' && window.__lenis) {
    window.__lenis.scrollTo(0, { duration: 0.9 });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setVisible(scrollY > 240);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className="fixed right-4 bottom-3 z-40 sm:right-6 sm:bottom-3.5"
        >
          <motion.button
            type="button"
            onClick={scrollPageToTop}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Scroll to top"
            title="Back to top"
            className="btn-3d-primary relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white sm:h-12 sm:w-12"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 48 48"
            >
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="#7EE7FF"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>
            <LuArrowUp className="relative z-10 h-4.5 w-4.5 stroke-[2.6] sm:h-5 sm:w-5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
