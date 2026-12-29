import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuBookOpen,
  LuBrain,
  LuCheck,
  LuCircleCheck,
  LuCirclePlay,
  LuClipboardList,
  LuGitBranch,
  LuLayers,
  LuMinus,
  LuPalette,
  LuPlus,
  LuRocket,
  LuServer,
  LuSparkles,
} from 'react-icons/lu';
import {
  FadeIn,
  MOTION_EASE,
  ScrollReveal,
  TextReveal,
  isLowPowerDevice,
  prefersReducedMotion,
} from './animations';
import { CURRICULUM_SUMMARY, LEARNING_MODULES } from '../data/courseData';

gsap.registerPlugin(ScrollTrigger);

const MODULE_ICONS = {
  brain: LuBrain,
  clipboard: LuClipboardList,
  palette: LuPalette,
  server: LuServer,
  git: LuGitBranch,
  rocket: LuRocket,
};

const MODULE_META = {
  '01': {
    outcome: 'Understand how websites & AI prompts work together from day one.',
    tools: ['Core Concepts', 'AI Mindset'],
  },
  '02': {
    outcome: 'Turn plain English ideas into structured blueprints & setup.',
    tools: ['ChatGPT', 'Google Antigravity'],
  },
  '03': {
    outcome: 'Design & customize responsive NEXORA storefront UI & components.',
    tools: ['Google Antigravity', 'UI Customization'],
  },
  '04': {
    outcome: 'Connect dynamic product data, forms & third-party APIs.',
    tools: ['Backend Logic', 'Integrations'],
  },
  '05': {
    outcome: 'Push clean code to GitHub & deploy live on Vercel with HTTPS.',
    tools: ['GitHub', 'Vercel Hosting'],
  },
};

export default function CurriculumSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);

  const activeModule = LEARNING_MODULES[activeIndex] || LEARNING_MODULES[0];
  const ActiveIcon = MODULE_ICONS[activeModule.iconKey] || LuLayers;
  const activeMeta = MODULE_META[activeModule.number] || {
    outcome: 'Hands-on practical training step by step.',
    tools: ['AI Workflow'],
  };

  // GSAP ScrollTrigger vertical progress line along the curriculum timeline
  useEffect(() => {
    const timeline = timelineRef.current;
    const line = progressLineRef.current;
    if (!timeline || !line || prefersReducedMotion() || isLowPowerDevice()) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.4,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="curriculum"
      className="relative overflow-hidden bg-[#F8FAFF] py-6 sm:py-8 lg:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#6A00F4]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-[#00D4FF]/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <FadeIn direction="down" duration={0.45}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#6A00F4]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6A00F4] sm:px-3.5 sm:text-xs">
                <LuLayers className="h-3.5 w-3.5" />
                What Students Will Learn
              </span>
            </FadeIn>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-2.5 sm:text-4xl">
              <TextReveal text="Step-by-Step Practical Curriculum" stagger={0.06} />
            </h2>
            <FadeIn direction="up" delay={0.1}>
              <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
                {CURRICULUM_SUMMARY.totalModules} structured modules with{' '}
                {CURRICULUM_SUMMARY.totalLectures} focused lectures taking you
                from fundamentals and AI planning to backend APIs, Git, and live
                hosting.
              </p>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.1}>
            <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-[#0057FF]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#0057FF] shadow-xs sm:px-4 sm:py-2.5 sm:text-sm">
              <span>{CURRICULUM_SUMMARY.totalModules} Modules</span>
              <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
              <span className="text-[#0B1026]">
                {CURRICULUM_SUMMARY.totalLectures} Lectures
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Interactive Progress Stepper Pills (Tablet/Desktop) */}
        <div className="mt-5 hidden flex-wrap items-center gap-2 sm:flex">
          {LEARNING_MODULES.map((mod, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={mod.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                  isSelected
                    ? 'border-transparent text-white'
                    : 'border-[#0B1026]/10 bg-white text-[#0B1026]/70 hover:border-[#0057FF]/30 hover:text-[#0B1026]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="curriculumStepperPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0057FF] to-[#6A00F4] shadow-md shadow-[#0057FF]/20"
                  />
                )}
                <span className="relative z-10 font-mono">M{mod.number}</span>
                <span className="relative z-10">{mod.stage}</span>
              </button>
            );
          })}
        </div>

        {/* Main Split: Connected Roadmap (Left) + Dark Module Inspector (Right on Desktop) */}
        <div className="mt-4 grid gap-4 sm:mt-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* LEFT: Connected Vertical Roadmap with Scroll-Driven Timeline */}
          <div ref={timelineRef} className="relative space-y-2.5 lg:col-span-7">
            {/* Base Timeline Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[27px] hidden w-0.5 bg-[#0B1026]/10 sm:block"
            />
            {/* GSAP Scrubbed Progress Line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[27px] hidden w-0.5 bg-gradient-to-b from-[#00D4FF] via-[#0057FF] to-[#FF007A] sm:block"
            />

            {LEARNING_MODULES.map((mod, index) => {
              const Icon = MODULE_ICONS[mod.iconKey] || LuLayers;
              const isSelected = index === activeIndex;
              const panelId = `curriculum-panel-${mod.number}`;

              return (
                <motion.div
                  key={mod.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.06,
                    ease: MOTION_EASE,
                  }}
                  className={`relative overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                    isSelected
                      ? 'border-[#0057FF]/50 shadow-lg shadow-[#0057FF]/10 ring-2 ring-[#0057FF]/12'
                      : 'border-[#0B1026]/8 shadow-2xs hover:border-[#0057FF]/30 hover:shadow-md'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded={isSelected}
                    aria-controls={panelId}
                    className="group relative flex w-full cursor-pointer items-center gap-3 p-3.5 text-left sm:gap-4 sm:p-4"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="curriculumActiveBar"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
                      />
                    )}

                    <motion.div
                      animate={isSelected ? { scale: 1.06 } : { scale: 1 }}
                      whileHover={{ rotate: 6 }}
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all sm:h-11 sm:w-11 ${
                        isSelected
                          ? 'bg-gradient-cool text-white shadow-md'
                          : 'bg-[#F8FAFF] text-[#0057FF] ring-1 ring-[#0B1026]/8 group-hover:bg-gradient-cool group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 sm:justify-start">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <motion.span
                            key={`${mod.number}-${isSelected}`}
                            animate={isSelected ? { scale: [1, 1.08, 1] } : undefined}
                            transition={{ duration: 0.25 }}
                            className="font-mono text-[10px] font-bold text-[#FF007A] sm:text-xs"
                          >
                            MODULE {mod.number}
                          </motion.span>
                          <span className="hidden rounded-md border border-[#0B1026]/8 bg-[#F8FAFF] px-2 py-0.5 text-[11px] font-semibold text-[#0B1026]/65 min-[420px]:inline-block">
                            {mod.stage}
                          </span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#0057FF]/15 bg-[#0057FF]/8 px-2 py-0.5 text-[10px] font-bold text-[#0057FF] sm:ml-auto sm:px-2.5 sm:text-xs">
                          <LuCirclePlay className="h-3 w-3 shrink-0" />
                          <span>
                            {mod.lectures}{' '}
                            {mod.lectures === 1 ? 'Lecture' : 'Lectures'}
                          </span>
                        </span>
                      </div>

                      <h3 className="mt-1 font-display text-[13.5px] font-bold leading-snug text-[#0B1026] sm:text-base">
                        {mod.title}
                      </h3>
                    </div>

                    {/* Plus -> Minus morph on mobile, arrow on desktop */}
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors lg:hidden ${
                        isSelected
                          ? 'bg-[#0057FF] text-white'
                          : 'bg-[#F8FAFF] text-[#0B1026]/65'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isSelected ? (
                          <motion.span
                            key="minus"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                          >
                            <LuMinus className="h-3.5 w-3.5" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="plus"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                          >
                            <LuPlus className="h-3.5 w-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>

                    <LuArrowRight
                      className={`hidden h-4 w-4 shrink-0 transition-transform lg:block ${
                        isSelected
                          ? 'translate-x-0.5 text-[#0057FF]'
                          : 'text-[#0B1026]/25 group-hover:translate-x-[5px] group-hover:text-[#0057FF]'
                      }`}
                    />
                  </button>

                  {/* Mobile Inline Accordion Topics */}
                  <AnimatePresence initial={false}>
                    {isSelected && mod.topics && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: MOTION_EASE }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="border-t border-[#0B1026]/8 bg-[#F8FAFF]/85 px-3.5 py-3">
                          <ul className="space-y-2">
                            {mod.topics.map((topic, tIdx) => (
                              <motion.li
                                key={topic}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: tIdx * 0.05, duration: 0.22 }}
                                className="flex items-start gap-2.5 text-xs text-[#0B1026]/80"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00D4FF]/20 text-[#0057FF]">
                                  <LuCheck className="h-2.5 w-2.5 stroke-[3]" />
                                </span>
                                <span>{topic}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: Sticky Dark Module Breakdown Card (Desktop) + Summary Footer */}
          <ScrollReveal
            variant="scaleIn"
            delay={0.1}
            className="flex lg:col-span-5"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#0B1026] p-5 text-white shadow-2xl shadow-[#0057FF]/14 sm:rounded-3xl sm:p-6 lg:p-7">
              <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />
              <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#00D4FF]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-14 -left-14 h-44 w-44 rounded-full bg-[#FF007A]/20 blur-3xl" />

              <div className="hidden lg:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: MOTION_EASE }}
                    className="relative"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#00D4FF]">
                        <LuSparkles className="h-3 w-3" />
                        MODULE {activeModule.number} • {activeModule.stage}
                      </span>

                      <span className="rounded-full bg-[#FFB800]/20 px-2.5 py-1 text-[11px] font-bold text-[#FFB800]">
                        {activeModule.lectures}{' '}
                        {activeModule.lectures === 1 ? 'Lecture' : 'Lectures'}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#0057FF] text-white shadow-lg">
                        <ActiveIcon className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-lg font-extrabold leading-snug text-white sm:text-xl">
                        {activeModule.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
                      {activeMeta.outcome}
                    </p>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                        Inside This Module
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        {activeModule.topics?.map((topic, idx) => (
                          <motion.li
                            key={topic}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.07, duration: 0.24 }}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90 sm:text-sm"
                          >
                            <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#00D4FF] to-[#0057FF] text-white">
                              <LuCheck className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                            <span>{topic}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {activeMeta.tools.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/6 px-2.5 py-1 text-[11px] font-semibold text-white/85"
                        >
                          <LuCircleCheck className="h-3 w-3 text-[#00D4FF]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Summary & Next Module Switcher */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 lg:mt-5 lg:border-t lg:border-white/10 lg:pt-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#00D4FF]">
                    <LuBookOpen className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-xs font-bold text-white sm:text-sm">
                      {CURRICULUM_SUMMARY.totalModules} Modules •{' '}
                      {CURRICULUM_SUMMARY.totalLectures} Lectures
                    </p>
                    <p className="text-[10px] text-white/60 sm:text-[11px]">
                      100% Practical Hands-On Learning
                    </p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % LEARNING_MODULES.length)
                  }
                  className="group hidden cursor-pointer items-center gap-1.5 rounded-xl bg-white/12 px-3.5 py-2 text-xs font-bold text-[#00D4FF] transition-colors hover:bg-white/20 lg:inline-flex"
                >
                  <span>Next Module</span>
                  <LuArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-[5px]" />
                </motion.button>

                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#FFB800] lg:hidden">
                  <LuCircleCheck className="h-3 w-3" />
                  <span>Hands-On</span>
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
