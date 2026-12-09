import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const RING_RADIUS = 22;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ScrollToTopButton() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setVisible(scrollTop > 200);
      setScrollProgress(progress);
    };

    const rafId = requestAnimationFrame(updateScroll);
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      title="Back to top"
      className="group fixed right-4 bottom-4 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 p-1 shadow-lg shadow-[#6D28D9]/15 ring-1 ring-slate-200/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:right-6 sm:bottom-6"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="codivoxScrollRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r={RING_RADIUS} fill="none" stroke="#e2e8f0" strokeWidth="3" />
        <circle
          cx="24"
          cy="24"
          r={RING_RADIUS}
          fill="none"
          stroke="url(#codivoxScrollRing)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE * (1 - scrollProgress / 100)}
        />
      </svg>

      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-codivox-gradient text-white shadow-sm">
        <FiArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
