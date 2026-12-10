import React, { useEffect, useState } from 'react';
import { LuArrowUp } from 'react-icons/lu';

export function scrollPageToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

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
    <div
      className={`fixed right-4 bottom-4 z-40 transition-all duration-300 sm:right-6 sm:bottom-6 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={scrollPageToTop}
        aria-label="Scroll to top"
        title="Back to top"
        className="btn-3d-primary inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl text-white sm:h-12 sm:w-12"
      >
        <LuArrowUp className="h-5 w-5 stroke-[2.5]" />
      </button>
    </div>
  );
}
