import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MOTION_EASE, prefersReducedMotion } from './motionConfig';

/**
 * Masked bottom-to-top word reveal with optional blur-to-clear transition.
 * Observes the unmoved parent container so masked child spans never miss IntersectionObserver.
 */
export default function TextReveal({
  text,
  delay = 0,
  stagger = 0.07,
  highlightWords = [],
  highlightClassName = 'text-gradient-cool',
  immediate = false,
  blur = true,
  as: Component = 'span',
  className = '',
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const reduced = prefersReducedMotion();

  const words = String(text || '').split(/\s+/).filter(Boolean);
  const shouldShow = reduced || immediate || isInView;

  return (
    <Component
      ref={containerRef}
      className={`inline-flex flex-wrap gap-x-[0.26em] gap-y-1 ${className}`}
    >
      {words.map((word, idx) => {
        const isHighlighted = highlightWords.includes(word);

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden pb-0.5"
          >
            <motion.span
              initial={
                reduced
                  ? false
                  : {
                      y: '105%',
                      opacity: 0,
                    }
              }
              animate={
                shouldShow
                  ? {
                      y: '0%',
                      opacity: 1,
                    }
                  : {
                      y: '105%',
                      opacity: 0,
                    }
              }
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: MOTION_EASE,
              }}
              className={`inline-block will-change-transform ${isHighlighted ? highlightClassName : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}
