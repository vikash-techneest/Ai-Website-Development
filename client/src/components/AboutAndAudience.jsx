import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuAward,
  LuBookOpen,
  LuBriefcase,
  LuCircleCheck,
  LuCircleX,
  LuClock,
  LuCompass,
  LuGraduationCap,
  LuLaptop,
  LuLayers,
  LuLightbulb,
  LuRocket,
  LuShieldCheck,
  LuSparkles,
  LuStore,
  LuUsers,
  LuWandSparkles,
  LuZap,
} from 'react-icons/lu';
import {
  FadeIn,
  MOTION_EASE,
  MagneticButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './animations';
import {
  COURSE_HIGHLIGHTS,
  COURSE_INFO,
  CURRICULUM_SUMMARY,
  TARGET_AUDIENCE,
} from '../data/courseData';

const AUDIENCE_ICONS = {
  laptop: LuLaptop,
  book: LuBookOpen,
  grad: LuGraduationCap,
  store: LuStore,
  sparkles: LuSparkles,
  briefcase: LuBriefcase,
  compass: LuCompass,
};

const ABOUT_PILLARS = [
  {
    step: '01',
    title: 'Plan in Plain English',
    desc: 'Turn simple ideas into clear website blueprints & prompts using ChatGPT.',
    icon: LuLightbulb,
    gradient: 'from-[#00D4FF] to-[#0057FF]',
  },
  {
    step: '02',
    title: 'Build Without Syntax',
    desc: 'Generate modern UI, search, filters & cart features with Google Antigravity.',
    icon: LuWandSparkles,
    gradient: 'from-[#0057FF] to-[#6A00F4]',
  },
  {
    step: '03',
    title: 'Ship to a Live URL',
    desc: 'Manage code on GitHub and publish your NEXORA Precision Tech store on Vercel.',
    icon: LuRocket,
    gradient: 'from-[#FF007A] to-[#FFB800]',
  },
];

const COMPARISON_MODES = {
  ai: {
    label: 'AI-First Way (This Course)',
    items: [
      'Start immediately with zero prior coding',
      'Build real NEXORA e-commerce store step-by-step',
      'Go from prompt to live HTTPS URL in days',
    ],
  },
  traditional: {
    label: 'Traditional Way',
    items: [
      'Months memorizing syntax before building anything real',
      'Complex tooling setup & frustrating configuration errors',
      'Theory-heavy tutorials without live deployment',
    ],
  },
};

function AnimatedCheckSvg({ active }) {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3 sm:h-3.5 sm:w-3.5" fill="none">
      <motion.path
        d="M3 8.5L6.5 12L13 4.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0.2, opacity: 0.7 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        animate={active ? { pathLength: [0.4, 1], scale: [0.95, 1.05, 1] } : undefined}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: MOTION_EASE }}
      />
    </svg>
  );
}

export default function AboutAndAudience({ priceLabel = '₹999' }) {
  const [compareTab, setCompareTab] = useState('ai');
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [pauseHighlights, setPauseHighlights] = useState(false);
  const [selectedAudience, setSelectedAudience] = useState(
    TARGET_AUDIENCE[0].title
  );
  const [pauseAudienceAuto, setPauseAudienceAuto] = useState(false);

  useEffect(() => {
    if (pauseHighlights) return undefined;
    const timer = setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % COURSE_HIGHLIGHTS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [pauseHighlights]);

  useEffect(() => {
    if (pauseAudienceAuto) return undefined;
    const timer = setInterval(() => {
      setSelectedAudience((prev) => {
        const idx = TARGET_AUDIENCE.findIndex((item) => item.title === prev);
        const nextIdx = (idx + 1) % TARGET_AUDIENCE.length;
        return TARGET_AUDIENCE[nextIdx].title;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [pauseAudienceAuto]);

  const activeComparison = COMPARISON_MODES[compareTab];
  const activeAudienceCard =
    TARGET_AUDIENCE.find((item) => item.title === selectedAudience) ||
    TARGET_AUDIENCE[0];

  return (
    <>
      {/* ==================== ABOUT & HIGHLIGHTS ==================== */}
      <section
        id="about"
        className="relative overflow-hidden bg-white py-6 sm:py-8 lg:py-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#00D4FF]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-[#6A00F4]/8 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            {/* LEFT COLUMN: Narrative + 3 Bento Pillars + Interactive Comparison */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
              <div>
                <FadeIn direction="down" duration={0.45}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0057FF]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0057FF] sm:px-3.5 sm:text-xs">
                    <LuLightbulb className="h-3.5 w-3.5" />
                    About the Course
                  </span>
                </FadeIn>

                <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
                  <TextReveal
                    text="Build Real Websites with AI—Even with Zero Coding Experience"
                    stagger={0.05}
                    highlightWords={['Zero', 'Coding', 'Experience']}
                    highlightClassName="text-gradient-cool"
                  />
                </h2>

                <FadeIn direction="up" delay={0.12}>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B1026]/75 sm:mt-4 sm:text-base lg:text-[17px]">
                    {COURSE_INFO.aboutParagraphs[0]}{' '}
                    {COURSE_INFO.aboutParagraphs[2]}
                  </p>
                </FadeIn>

                {/* 3 Visual Workflow Pillar Cards with SpotlightCard */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3.5">
                  {ABOUT_PILLARS.map((pillar, idx) => {
                    const Icon = pillar.icon;
                    const isThird = idx === 2;
                    return (
                      <ScrollReveal
                        key={pillar.step}
                        variant="fadeUp"
                        delay={idx * 0.08}
                        className={isThird ? 'col-span-2 sm:col-span-1' : ''}
                      >
                        <SpotlightCard
                          whileHover={{ y: -4 }}
                          whileTap={{ scale: 0.98 }}
                          className="group h-full rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] p-3 shadow-2xs transition-colors hover:border-[#0057FF]/35 hover:bg-white hover:shadow-lg hover:shadow-[#0057FF]/8 sm:p-4"
                        >
                          <div
                            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${pillar.gradient}`}
                          />
                          <div
                            className={
                              isThird ? 'flex items-center gap-3 sm:block' : ''
                            }
                          >
                            <div className="flex items-center justify-between pt-0.5">
                              <motion.div
                                whileHover={{ rotate: 8, scale: 1.1 }}
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.gradient} text-white shadow-md sm:h-9 sm:w-9`}
                              >
                                <Icon className="h-4 w-4" />
                              </motion.div>
                              <span
                                className={`font-mono text-[11px] font-bold text-[#0B1026]/25 sm:text-xs ${
                                  isThird ? 'hidden sm:inline' : ''
                                }`}
                              >
                                {pillar.step}
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3
                                className={`font-display text-[13px] font-bold leading-snug text-[#0B1026] sm:mt-3 sm:text-[15px] ${
                                  isThird ? 'mt-0' : 'mt-2.5'
                                }`}
                              >
                                {pillar.title}
                              </h3>
                              <p className="mt-1 text-[11px] leading-relaxed text-[#0B1026]/65 sm:text-xs">
                                {pillar.desc}
                              </p>
                            </div>
                          </div>
                        </SpotlightCard>
                      </ScrollReveal>
                    );
                  })}
                </div>

                {/* Interactive Comparison Switcher */}
                <ScrollReveal variant="fadeUp" delay={0.14}>
                  <div className="mt-4 rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] p-3 sm:mt-5 sm:p-4">
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1026]">
                        <LuZap className="h-3.5 w-3.5 text-[#FF6B00]" />
                        Compare Learning Approach
                      </span>

                      <div className="grid grid-cols-2 rounded-xl border border-[#0B1026]/10 bg-white p-1 sm:inline-flex">
                        {[
                          { id: 'ai', label: 'AI-First Way' },
                          { id: 'traditional', label: 'Traditional Way' },
                        ].map((tab) => {
                          const active = compareTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setCompareTab(tab.id)}
                              className={`relative cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors sm:px-3 sm:py-1 sm:text-xs ${
                                active
                                  ? 'text-white'
                                  : 'text-[#0B1026]/65 hover:text-[#0B1026]'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="aboutComparePill"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 380,
                                    damping: 30,
                                  }}
                                  className={`absolute inset-0 rounded-lg ${
                                    tab.id === 'ai'
                                      ? 'bg-gradient-to-r from-[#0057FF] to-[#6A00F4]'
                                      : 'bg-[#0B1026]'
                                  }`}
                                />
                              )}
                              <span className="relative z-10">{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={compareTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="mt-2.5 divide-y divide-[#0B1026]/8 rounded-xl border border-[#0B1026]/10 bg-white sm:mt-3 sm:grid sm:grid-cols-3 sm:gap-2 sm:divide-y-0 sm:border-0 sm:bg-transparent"
                      >
                        {activeComparison.items.map((item) => (
                          <div
                            key={item}
                            className={`flex items-start gap-2 px-3 py-2.5 text-[11.5px] font-medium sm:rounded-xl sm:border sm:text-xs ${
                              compareTab === 'ai'
                                ? 'text-[#0B1026]/85 sm:border-[#0057FF]/15 sm:bg-white'
                                : 'text-[#0B1026]/65 sm:border-[#0B1026]/10 sm:bg-white/70'
                            }`}
                          >
                            {compareTab === 'ai' ? (
                              <LuCircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0057FF]" />
                            ) : (
                              <LuCircleX className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF007A]/70" />
                            )}
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              </div>

              {/* Bottom Zero-Prereq Callout with Clip Reveal */}
              <ScrollReveal variant="clipReveal" delay={0.16}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="mt-4 flex items-start gap-3.5 rounded-2xl border border-[#00D4FF]/30 bg-gradient-to-r from-[#00D4FF]/10 via-[#0057FF]/5 to-transparent p-3.5 sm:mt-5 sm:gap-4 sm:p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-cool text-white shadow-md sm:h-11 sm:w-11">
                    <LuShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B1026] sm:text-base">
                      No Technical Background Needed
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#0B1026]/70 sm:text-sm">
                      {COURSE_INFO.providerNote}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            </div>

            {/* RIGHT COLUMN: Dark Bento Course Highlights Card */}
            <ScrollReveal
              variant="scaleIn"
              delay={0.1}
              className="flex lg:col-span-5"
            >
              <div
                onMouseEnter={() => setPauseHighlights(true)}
                onMouseLeave={() => setPauseHighlights(false)}
                className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#0B1026] p-5 text-white shadow-2xl shadow-[#0057FF]/12 sm:rounded-3xl sm:p-7"
              >
                <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />

                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-[#00D4FF]/25 to-[#6A00F4]/25 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gradient-to-tr from-[#FFB800]/20 to-[#FF007A]/20 blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#00D4FF] sm:px-3.5 sm:text-xs">
                      <LuAward className="h-3.5 w-3.5" />
                      Course Highlights
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB800]/15 px-2.5 py-1 text-[10px] font-bold text-[#FFB800]">
                      <LuClock className="h-3 w-3" />
                      {CURRICULUM_SUMMARY.totalLectures} Lectures
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold sm:mt-4 sm:text-2xl">
                    Why Learners Choose This Course
                  </h3>

                  <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:grid-cols-1 sm:gap-2.5">
                    {COURSE_HIGHLIGHTS.map((highlight, idx) => {
                      const isFocused = activeHighlight === idx;
                      return (
                        <motion.li
                          key={highlight}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.06,
                            ease: MOTION_EASE,
                          }}
                          onMouseEnter={() => setActiveHighlight(idx)}
                          onClick={() => setActiveHighlight(idx)}
                          className={`relative flex cursor-pointer flex-col items-start gap-2 overflow-hidden rounded-xl border p-3 transition-colors sm:flex-row sm:items-center sm:gap-3.5 sm:px-4 sm:py-3 ${
                            isFocused
                              ? 'border-[#00D4FF]/50 bg-white/12 shadow-md shadow-[#00D4FF]/10'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          {isFocused && (
                            <motion.span
                              layoutId="aboutHighlightBar"
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 28,
                              }}
                              className="absolute inset-x-2 top-0 h-0.5 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#FF007A] sm:inset-x-auto sm:inset-y-2 sm:left-1 sm:h-auto sm:w-1 sm:bg-gradient-to-b"
                            />
                          )}
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#00D4FF] to-[#0057FF] text-white sm:ml-1 sm:h-6 sm:w-6">
                            <AnimatedCheckSvg active={isFocused} />
                          </span>
                          <span className="text-[11.5px] font-medium leading-snug text-white/95 sm:text-sm lg:text-[15px]">
                            {highlight}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>

                {/* Bottom Bento Summary + Quick Link */}
                <div className="relative mt-4 flex flex-col gap-3 rounded-2xl border border-white/12 bg-white/6 p-3.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0057FF]/30 text-[#00D4FF]">
                      <LuLayers className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold text-white sm:text-sm">
                        {CURRICULUM_SUMMARY.totalModules} Modules • Live Project
                      </p>
                      <p className="text-[11px] text-white/60">
                        Includes NEXORA Precision Tech on Vercel
                      </p>
                    </div>
                  </div>

                  <MagneticButton
                    as="a"
                    href="#curriculum"
                    strength={0.14}
                    className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/12 px-3 py-2 text-xs font-bold text-[#00D4FF] transition-colors hover:bg-white/20 sm:w-auto sm:py-1.5"
                  >
                    <span>See Syllabus</span>
                    <LuArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-[5px]" />
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ==================== TARGET AUDIENCE (INTERACTIVE BENTO + SPOTLIGHT) ==================== */}
      <section
        id="audience"
        className="relative overflow-hidden bg-[#F8FAFF] py-6 sm:py-8 lg:py-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-64 w-64 rounded-full bg-[#FF007A]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-8 h-64 w-64 rounded-full bg-[#00D4FF]/10 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
          <div className="mx-auto max-w-2xl text-center">
           
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
              <TextReveal text="Who Should Join This Course?" stagger={0.07} />
            </h2>
            <FadeIn direction="up" delay={0.1}>
              <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
                Select any learner profile to explore how this AI workflow fits
                your goals—no prior coding experience required.
              </p>
            </FadeIn>
          </div>

          {/* Desktop 12-Col Bento Split (4x2 Cards Left + Rich Spotlight Right) */}
          <div
            onMouseEnter={() => setPauseAudienceAuto(true)}
            onMouseLeave={() => setPauseAudienceAuto(false)}
            className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-6"
          >
            {/* LEFT: 4x2 Symmetrical Selector Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:col-span-7">
              {TARGET_AUDIENCE.map((audience, index) => {
                const Icon = AUDIENCE_ICONS[audience.iconKey] || LuSparkles;
                const isSelected = selectedAudience === audience.title;

                return (
                  <SpotlightCard
                    as="button"
                    key={audience.title}
                    type="button"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: (index % 4) * 0.06,
                      ease: MOTION_EASE,
                    }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    onMouseEnter={() => setSelectedAudience(audience.title)}
                    onClick={() => {
                      setSelectedAudience(audience.title);
                      setPauseAudienceAuto(true);
                    }}
                    spotlightColor="rgba(0, 87, 255, 0.1)"
                    className={`group relative flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-left transition-[border-color,background-color,box-shadow] duration-200 sm:gap-3.5 sm:p-4 ${
                      isSelected
                        ? 'border-[#0057FF]/55 bg-white shadow-lg shadow-[#0057FF]/12 ring-2 ring-[#0057FF]/12'
                        : 'border-[#0B1026]/8 bg-white/85 shadow-2xs hover:border-[#0057FF]/30 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="audienceActiveBar"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className={`absolute inset-y-2 left-0 w-1 rounded-r-full bg-gradient-to-b ${audience.accent}`}
                      />
                    )}

                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${audience.accent} text-white shadow-sm sm:h-11 sm:w-11`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.div>

                    <div className="relative z-10 min-w-0 flex-1">
                      <h3 className="truncate font-display text-xs font-bold text-[#0B1026] sm:text-sm lg:text-[15px]">
                        {audience.title}
                      </h3>
                      <span className="mt-0.5 block truncate text-[10px] font-semibold text-[#0057FF] sm:text-xs">
                        {audience.tag}
                      </span>
                    </div>

                    <LuArrowRight
                      className={`relative z-10 hidden h-4 w-4 shrink-0 transition-all sm:block ${
                        isSelected
                          ? 'translate-x-0.5 text-[#0057FF]'
                          : 'text-[#0B1026]/25 group-hover:translate-x-[5px] group-hover:text-[#0057FF]'
                      }`}
                    />
                  </SpotlightCard>
                );
              })}

              {/* 8th Card: Zero Prerequisites Tile */}
              <motion.a
                href="#pricing"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: 0.18, ease: MOTION_EASE }}
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex items-center justify-between gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0057FF] via-[#6A00F4] to-[#FF007A] p-3 text-white shadow-md sm:gap-3.5 sm:p-4"
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur sm:h-11 sm:w-11">
                    <LuShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-xs font-bold sm:text-sm lg:text-[15px]">
                      Zero Coding Needed
                    </h3>
                    <span className="mt-0.5 block truncate text-[10px] font-medium text-white/85 sm:text-xs">
                      Start • {priceLabel}
                    </span>
                  </div>
                </div>
                <LuArrowRight className="hidden h-4 w-4 shrink-0 transition-transform group-hover:translate-x-[5px] sm:block" />
              </motion.a>
            </div>

            {/* RIGHT: Animated Dark Spotlight Card */}
            <ScrollReveal
              variant="scaleIn"
              delay={0.12}
              className="flex lg:col-span-5"
            >
              <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#0B1026] p-5 text-white shadow-2xl shadow-[#0057FF]/14 sm:rounded-3xl sm:p-7">
                <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />
                <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#00D4FF]/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-14 -left-14 h-44 w-44 rounded-full bg-[#FF007A]/20 blur-3xl" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAudienceCard.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: MOTION_EASE }}
                    className="relative"
                  >
                    {(() => {
                      const ActiveIcon =
                        AUDIENCE_ICONS[activeAudienceCard.iconKey] || LuSparkles;
                      return (
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeAudienceCard.accent} text-white shadow-lg`}
                            >
                              <ActiveIcon className="h-6 w-6" />
                            </div>
                            <div>
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                                <LuSparkles className="h-3 w-3" />
                                Best Fit For
                              </span>
                              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                                {activeAudienceCard.title}
                              </h3>
                            </div>
                          </div>

                          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-[#FFB800]">
                            {activeAudienceCard.tag}
                          </span>
                        </div>
                      );
                    })()}

                    <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                      {activeAudienceCard.desc}
                    </p>

                    <div className="mt-4 rounded-2xl border border-[#00D4FF]/25 bg-white/6 p-3.5 sm:p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#00D4FF]">
                        Your Practical Outcome
                      </p>
                      <p className="mt-1 flex items-start gap-2 text-xs font-semibold leading-relaxed text-white sm:text-sm">
                        <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                        <span>{activeAudienceCard.outcome}</span>
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 sm:mt-6">
                  <div className="flex items-center gap-1.5">
                    {TARGET_AUDIENCE.map((item) => {
                      const active = item.title === activeAudienceCard.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => {
                            setSelectedAudience(item.title);
                            setPauseAudienceAuto(true);
                          }}
                          aria-label={`Select ${item.title}`}
                          className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                            active
                              ? 'w-5 bg-gradient-to-r from-[#00D4FF] to-[#FF007A]'
                              : 'w-1.5 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <MagneticButton
                    as="a"
                    href="#pricing"
                    shine
                    className="btn-3d-primary group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white sm:w-auto sm:text-sm"
                  >
                    <span className="relative z-10">
                      Enroll Now • {priceLabel}
                    </span>
                    <LuArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-[5px]" />
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
