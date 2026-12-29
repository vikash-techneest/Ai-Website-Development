import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  LuArrowRight,
  LuCheck,
  LuGlobe,
  LuRocket,
  LuShieldCheck,
  LuShoppingCart,
  LuSparkles,
  LuStar,
  LuTerminal,
  LuUsers,
  LuZap,
} from 'react-icons/lu';
import { RiOpenaiFill, RiSparkling2Fill } from 'react-icons/ri';
import { SiGithub, SiVercel } from 'react-icons/si';
import {
  AnimatedCounter,
  FadeIn,
  FloatingElement,
  HERO_TIMELINE,
  MOTION_EASE,
  MagneticButton,
  TextReveal,
  TiltCard,
  isLowPowerDevice,
  prefersReducedMotion,
} from './animations';
import { COURSE_INFO } from '../data/courseData';
import techneestLogo from '../assets/techneest-logo.jpg';
import AnimatedTagline from './AnimatedTagline';

gsap.registerPlugin(ScrollTrigger);

const PIPELINE_STEPS = [
  {
    label: '01 • Idea & Prompts',
    title: 'ChatGPT',
    sub: 'Plan structure & requirements',
    snippet: 'prompt> "Build NEXORA Precision Tech with Compare, Wishlist & Cart"',
    icon: RiOpenaiFill,
    gradient: 'from-[#00D4FF] to-[#0057FF]',
    glow: 'shadow-[#00D4FF]/25',
  },
  {
    label: '02 • AI Build',
    title: 'Google Antigravity',
    sub: 'Generate & refine full UI/code',
    snippet: 'agent> Built Hero Carousel, 8 Categories & Trending Hardware UI',
    icon: RiSparkling2Fill,
    gradient: 'from-[#0057FF] to-[#6A00F4]',
    glow: 'shadow-[#6A00F4]/25',
  },
  {
    label: '03 • Store Code',
    title: 'GitHub',
    sub: 'Version & manage project',
    snippet: 'git> pushed main (42 files) -> origin/nexora-store',
    icon: SiGithub,
    gradient: 'from-[#6A00F4] to-[#FF007A]',
    glow: 'shadow-[#FF007A]/25',
  },
  {
    label: '04 • Go Live',
    title: 'Vercel',
    sub: 'Deploy with a live URL',
    snippet: 'live> https://nexora-omega-jade.vercel.app (200 OK)',
    icon: SiVercel,
    gradient: 'from-[#FFB800] to-[#FF007A]',
    glow: 'shadow-[#FFB800]/25',
  },
];

const QUICK_BADGES = [
  'No Prior Coding Needed',
  '4 Industry AI & Dev Tools',
  'Live NEXORA E-Commerce Project',
];

const TRUST_STATS = [
  {
    icon: LuUsers,
    target: 2500,
    decimals: 0,
    suffix: '+',
    label: 'Students Enrolled',
  },
  {
    icon: LuStar,
    target: 4.9,
    decimals: 1,
    suffix: '/5',
    label: 'Average Rating',
  },
  {
    icon: LuShieldCheck,
    target: 100,
    decimals: 0,
    suffix: '%',
    label: 'Practical',
  },
];

export default function Hero({ onEnrollClick, priceLabel = COURSE_INFO.price }) {
  const sectionRef = useRef(null);
  const orbTopRef = useRef(null);
  const orbBottomRef = useRef(null);

  const [activeBadgeIndex, setActiveBadgeIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [pauseStepAuto, setPauseStepAuto] = useState(false);

  const pointerX = useMotionValue(300);
  const pointerY = useMotionValue(180);
  const pointerOpacity = useMotionValue(0);
  const heroRadialGlow = useMotionTemplate`radial-gradient(420px circle at ${pointerX}px ${pointerY}px, rgba(0, 212, 255, 0.11), transparent 65%)`;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBadgeIndex((prev) => (prev + 1) % QUICK_BADGES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (pauseStepAuto) return;
    const stepTimer = setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2500);
    return () => clearInterval(stepTimer);
  }, [pauseStepAuto]);

  useEffect(() => {
    // Removed continuous scroll-scrub parallax on blur orbs to keep 60fps scroll performance
    return undefined;
  }, []);

  const handleHeroPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
    pointerOpacity.set(1);
  };

  const activeStep = PIPELINE_STEPS[activeStepIndex];

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={() => pointerOpacity.set(0)}
      className="relative overflow-hidden bg-mesh-light pt-3 pb-6 sm:pt-5 sm:pb-8 lg:pt-6 lg:pb-9"
    >
      {/* === BACKGROUND LAYERS (Static GPU-friendly grid & soft glow) === */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-60"
      />

      {/* Mouse-following GPU radial glow on desktop */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 lg:block"
        style={{
          opacity: pointerOpacity,
          background: heroRadialGlow,
        }}
      />

      {/* Lightweight Ambient Gradient Blobs */}
      <div
        ref={orbTopRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-10 h-60 w-60 rounded-full bg-gradient-to-br from-[#00D4FF]/22 via-[#0057FF]/12 to-[#FF007A]/14 blur-2xl sm:h-80 sm:w-80"
      />
      <div
        ref={orbBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-gradient-to-tr from-[#FF007A]/14 via-[#6A00F4]/10 to-[#FFB800]/14 blur-2xl sm:h-72 sm:w-72"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* ==================== LEFT COLUMN ==================== */}
          <div className="min-w-0 lg:col-span-7">
            {/* 0.00s: Top Eyebrow Badge Fade-Down */}
            <FadeIn direction="down" delay={HERO_TIMELINE.badge} duration={0.48} immediate>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0057FF]/20 bg-white/95 px-2.5 py-1 shadow-sm shadow-[#0057FF]/8 sm:gap-2.5 sm:px-4 sm:py-2"
              >
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gradient-cool text-white sm:h-6 sm:w-6">
                  <LuSparkles className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wide text-[#0057FF] min-[375px]:text-[10.5px] sm:text-xs sm:tracking-wider">
                  {COURSE_INFO.provider} Presents
                </span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#FF007A]" />
                <span className="inline-flex shrink-0 items-center gap-1 text-[9px] font-semibold text-[#0B1026]/80 min-[375px]:text-[10.5px] sm:gap-1.5 sm:text-xs">
                  <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 sm:h-2 sm:w-2" />
                  </span>
                  Beginner-Friendly
                </span>
              </motion.div>
            </FadeIn>

            {/* 0.15s: Word-by-Word Masked Bottom-to-Top Heading with Animated Shimmer */}
            <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.08] tracking-tight text-[#0B1026] min-[390px]:text-[31px] sm:mt-4 sm:text-5xl sm:leading-[1.1] lg:text-[56px] xl:text-[62px]">
              <TextReveal
                text={COURSE_INFO.name}
                delay={HERO_TIMELINE.heading}
                stagger={0.08}
                highlightWords={['AI']}
                highlightClassName="text-gradient-brand"
                immediate
                blur={false}
              />
            </h1>

            {/* 0.30s: Sequential Animated Gradient Highlighted Tagline */}
            <div className="mt-2 sm:mt-3.5">
              <AnimatedTagline
                tagline={COURSE_INFO.tagline}
                variant="light"
                layoutKey="hero"
                baseDelay={HERO_TIMELINE.highlight}
              />
            </div>

            {/* 0.45s: Description Fade-Up */}
            <FadeIn direction="up" delay={HERO_TIMELINE.description} duration={0.52} immediate>
              <p className="mt-2.5 max-w-2xl text-[13px] leading-relaxed text-[#0B1026]/75 min-[390px]:text-[13.5px] sm:mt-4 sm:text-base lg:text-lg">
                Learn how to{' '}
                <strong className="font-semibold text-[#0B1026]">
                  plan, build, and deploy
                </strong>{' '}
                real-world websites using modern AI tools—from initial prompt to
                live URL. Build the complete{' '}
                <strong className="font-semibold text-[#0057FF]">
                  NEXORA — Precision Tech Store
                </strong>{' '}
                with zero prior coding knowledge required.
              </p>
            </FadeIn>

            {/* 0.60s: Sequential Feature Badges */}
            <FadeIn direction="up" delay={HERO_TIMELINE.badges} duration={0.5} immediate>
              <div className="mt-4 sm:mt-6">
                {/* Mobile: Sleek rotating highlight bar */}
                <div className="sm:hidden" aria-live="polite">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#0057FF]/18 bg-white/95 px-3 py-2.5 shadow-sm shadow-[#0057FF]/8 backdrop-blur">
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={QUICK_BADGES[activeBadgeIndex]}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="flex min-w-0 items-center gap-2.5"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-cool text-white shadow-xs">
                            <LuCheck className="h-3.5 w-3.5 stroke-[3]" />
                          </span>
                          <span className="truncate text-xs font-bold text-[#0B1026]">
                            {QUICK_BADGES[activeBadgeIndex]}
                          </span>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {QUICK_BADGES.map((item, idx) => {
                        const isActive = idx === activeBadgeIndex;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setActiveBadgeIndex(idx)}
                            aria-label={`Show highlight: ${item}`}
                            className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                              isActive
                                ? 'w-5 bg-gradient-to-r from-[#00D4FF] to-[#0057FF]'
                                : 'w-1.5 bg-[#0B1026]/15 hover:bg-[#0B1026]/30'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Tablet/Desktop: Sequential Badge Pills */}
                <ul className="hidden sm:flex sm:flex-wrap sm:gap-2.5">
                  {QUICK_BADGES.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: HERO_TIMELINE.badges + idx * 0.08,
                        ease: MOTION_EASE,
                      }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#0B1026]/10 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#0B1026]/85 shadow-xs hover:border-[#0057FF]/30 hover:shadow-md hover:shadow-[#0057FF]/8"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00D4FF]/20 text-[#0057FF]">
                        <LuCheck className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span className="whitespace-nowrap">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* 0.75s: Magnetic Spring CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 24,
                delay: HERO_TIMELINE.cta,
              }}
              className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <MagneticButton
                onClick={onEnrollClick}
                shine
                className="btn-3d-primary group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white sm:w-auto sm:gap-2.5 sm:px-7 sm:py-4 sm:text-base"
              >
                <LuRocket className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
                <span className="relative z-10">
                  Enroll Now for {priceLabel}
                </span>
                <LuArrowRight className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[5px] sm:h-5 sm:w-5" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#project"
                strength={0.14}
                className="btn-3d-white group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-[#0B1026] hover:text-[#0057FF] sm:w-auto sm:px-6 sm:py-4 sm:text-base"
              >
                <LuShoppingCart className="h-4 w-4 shrink-0 text-[#FF007A] transition-transform duration-200 group-hover:scale-110 sm:h-5 sm:w-5" />
                <span>Preview NEXORA Project</span>
              </MagneticButton>
            </motion.div>

            {/* 0.90s: Trust Stats with Staggered Entrance & Animated Count-Up */}
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#0B1026]/10 pt-3.5 sm:mt-7 sm:gap-4 sm:pt-5">
              {TRUST_STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: HERO_TIMELINE.stats + idx * 0.08,
                      ease: MOTION_EASE,
                    }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex h-full flex-col justify-between gap-1.5 rounded-xl border border-[#0B1026]/8 bg-white/90 p-2.5 shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#0057FF]/25 hover:shadow-md sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:rounded-2xl sm:bg-white/80 sm:p-3"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFF] shadow-2xs ring-1 ring-[#0B1026]/8 transition-transform duration-200 group-hover:scale-108 group-hover:rotate-6 sm:h-10 sm:w-10 sm:rounded-xl sm:bg-white sm:shadow-sm">
                      <Icon className="h-3.5 w-3.5 text-[#0057FF] sm:h-5 sm:w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-extrabold leading-none text-[#0B1026] sm:text-lg">
                        <AnimatedCounter
                          target={stat.target}
                          decimals={stat.decimals}
                          suffix={stat.suffix}
                          delay={HERO_TIMELINE.stats}
                        />
                      </p>
                      <p className="mt-1 text-[10px] font-medium leading-tight text-[#0B1026]/65 sm:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ==================== RIGHT COLUMN: AI-FIRST BUILD WORKFLOW CARD ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.22, ease: MOTION_EASE }}
            className="relative min-w-0 lg:col-span-5"
            onMouseEnter={() => setPauseStepAuto(true)}
            onMouseLeave={() => setPauseStepAuto(false)}
          >
            {/* Subtle Static Dashed Ring Behind Workflow Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 hidden rounded-[38px] border border-dashed border-[#0057FF]/12 lg:block"
            />

            {/* Accent Pill on Desktop (Top-Right) */}
            <div className="pointer-events-none absolute -top-3.5 right-6 z-20 hidden lg:block">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0057FF]/20 bg-white px-3 py-1 text-[11px] font-bold text-[#0B1026] shadow-md shadow-[#0057FF]/12">
                <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                <span>Step {activeStepIndex + 1} of 4 Active</span>
              </div>
            </div>

            {/* Bottom-Left Desktop Chip */}
            <div className="pointer-events-none absolute -bottom-3.5 -left-4 z-20 hidden xl:block">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FF007A]/20 bg-white px-3 py-1 text-[11px] font-bold text-[#0B1026] shadow-md shadow-[#FF007A]/10">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-cool text-white">
                  <LuRocket className="h-2.5 w-2.5" />
                </span>
                <span>Zero Coding • Live Deploy</span>
              </div>
            </div>

            <TiltCard
              maxTilt={2.5}
              className="relative overflow-hidden rounded-3xl border border-[#0B1026]/10 bg-white p-4 shadow-2xl shadow-[#0057FF]/12 transition-shadow duration-300 hover:shadow-[#0057FF]/20 sm:p-6 lg:p-7"
            >
              <div className="bg-shimmer-border absolute inset-x-5 top-0 h-1.5 rounded-b-full sm:inset-x-6" />

              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#0B1026]/8 pb-3.5 sm:gap-3 sm:pb-4">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <motion.img
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    src={techneestLogo}
                    alt="TechNeest Academy"
                    className="h-9 w-9 shrink-0 rounded-xl border border-[#0B1026]/10 object-contain p-0.5 sm:h-10 sm:w-10"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-[13px] font-bold text-[#0B1026] sm:text-sm">
                      AI-First Build Workflow
                    </p>
                    <p className="truncate text-[11px] text-[#0B1026]/60 sm:text-xs">
                      Tap any step • Idea to Live URL
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFB800]/15 px-2.5 py-1 text-[10px] font-bold text-[#FF6B00] sm:text-xs">
                  <LuZap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  {priceLabel} Only
                </span>
              </div>

              {/* 4-Step Animated Progress Track */}
              <div className="mt-3 grid grid-cols-4 gap-1.5 sm:mt-4">
                {PIPELINE_STEPS.map((step, idx) => {
                  const isCompletedOrActive = idx <= activeStepIndex;
                  const isCurrent = idx === activeStepIndex;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      aria-label={`Select step ${idx + 1}: ${step.title}`}
                      className="h-1.5 cursor-pointer overflow-hidden rounded-full bg-[#0B1026]/8"
                    >
                      <motion.div
                        initial={false}
                        animate={{
                          width: isCompletedOrActive ? '100%' : '0%',
                          opacity: isCurrent ? 1 : isCompletedOrActive ? 0.65 : 0,
                        }}
                        transition={{ duration: 0.35, ease: MOTION_EASE }}
                        className={`h-full rounded-full bg-gradient-to-r ${step.gradient}`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Interactive Pipeline Steps with Animated Vertical Progress Beam */}
              <ol className="relative mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 bottom-6 left-[31px] hidden w-0.5 bg-[#0B1026]/8 sm:left-[38px] sm:block"
                >
                  <motion.div
                    initial={false}
                    animate={{
                      scaleY: (activeStepIndex + 1) / PIPELINE_STEPS.length,
                    }}
                    transition={{ duration: 0.4, ease: MOTION_EASE }}
                    className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
                  />
                </div>
                {PIPELINE_STEPS.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeStepIndex;
                  const isDone = idx < activeStepIndex;
                  return (
                    <motion.li
                      key={item.title}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.35 + idx * 0.1,
                        ease: MOTION_EASE,
                      }}
                    >
                      <motion.button
                        type="button"
                        onClick={() => setActiveStepIndex(idx)}
                        whileTap={{ scale: 0.985 }}
                        className={`group relative flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-[border-color,background-color,box-shadow] duration-200 sm:gap-3.5 sm:p-3.5 ${
                          isActive
                            ? `border-[#0057FF]/40 bg-white shadow-lg ${item.glow}`
                            : 'border-[#0B1026]/8 bg-[#F8FAFF] hover:border-[#0057FF]/25 hover:bg-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroStepIndicator"
                            transition={{
                              type: 'spring',
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute inset-y-2.5 left-1 w-1 rounded-full bg-gradient-to-b from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
                          />
                        )}

                        <motion.div
                          animate={
                            isActive
                              ? { scale: 1.08, rotate: [0, -4, 0] }
                              : { scale: 1, rotate: 0 }
                          }
                          whileHover={{ rotate: 8, scale: 1.1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 20,
                          }}
                          className={`ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-md sm:h-11 sm:w-11`}
                        >
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </motion.div>

                        <div className="min-w-0 flex-1">
                          <span className="block font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0057FF] sm:text-[10px]">
                            {item.label}
                          </span>
                          <p className="font-display text-[13px] font-bold leading-tight text-[#0B1026] sm:text-sm">
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] leading-tight text-[#0B1026]/65 sm:text-xs">
                            {item.sub}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          {isActive ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#0057FF]/10 px-2 py-0.5 text-[10px] font-bold text-[#0057FF]">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0057FF]" />
                              <span>Active</span>
                            </span>
                          ) : isDone ? (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                                <motion.path
                                  d="M3.5 8.5L6.5 11.5L12.5 5"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{ pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{ duration: 0.35 }}
                                />
                              </svg>
                            </span>
                          ) : (
                            <span className="rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0B1026]/35">
                              0{idx + 1}
                            </span>
                          )}
                        </div>
                      </motion.button>
                    </motion.li>
                  );
                })}
              </ol>

              {/* Live Step Output Preview Terminal Strip */}
              <div className="mt-3 overflow-hidden rounded-xl border border-[#0B1026]/10 bg-[#0E142E] px-3 py-2.5 font-mono text-[10.5px] text-[#00D4FF] sm:mt-4 sm:text-[11px]">
                <div className="flex min-w-0 items-center gap-2">
                  <LuTerminal className="h-3.5 w-3.5 shrink-0 text-[#FFB800]" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeStep.title}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center gap-1 truncate"
                      >
                        <span className="truncate">{activeStep.snippet}</span>
                        <span className="inline-block h-3.5 w-1.5 shrink-0 animate-pulse bg-[#00D4FF]" />
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Final NEXORA Outcome Reveal */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.75, ease: MOTION_EASE }}
                className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-[#0B1026] px-3.5 py-3 text-white sm:mt-4 sm:gap-3 sm:px-4 sm:py-3.5"
              >
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <span className="shrink-0">
                    <LuGlobe className="h-4 w-4 text-[#00D4FF] sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-white/70 sm:text-xs">
                      Final Practical Outcome
                    </p>
                    <p className="truncate font-display text-[12px] font-bold sm:text-sm">
                      NEXORA Precision Tech Live on Vercel
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-gradient-warm px-2.5 py-1 text-[10px] font-bold sm:text-[11px]">
                  100% Practical
                </span>
              </motion.div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
