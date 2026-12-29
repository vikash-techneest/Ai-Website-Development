import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './motionConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Global Lenis smooth scroll synchronized with GSAP ScrollTrigger.
 * Preserves native touch scrolling on mobile and pauses cleanly during modals.
 */
export default function SmoothScroll({ children, paused = false, navbarOffset = -74 }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.16,
      duration: 0.72,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1.05,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      if (hash === '#top') {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 0.9 });
        return;
      }

      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: navbarOffset, duration: 0.95 });
      }
    };

    const handleLoad = () => ScrollTrigger.refresh();
    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('load', handleLoad);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timerId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('load', handleLoad);
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, [navbarOffset]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paused]);

  return <>{children}</>;
}
