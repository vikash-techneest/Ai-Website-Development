import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RiOpenaiFill, RiSparkling2Fill } from 'react-icons/ri';
import { SiGithub, SiVercel } from 'react-icons/si';
import {
  LuArrowRight,
  LuCircleCheck,
  LuPause,
  LuPlay,
  LuSparkles,
  LuWrench,
} from 'react-icons/lu';
import {
  FadeIn,
  FloatingElement,
  MOTION_EASE,
  Marquee,
  SpotlightCard,
  TextReveal,
} from './animations';
import { TOOLS_COVERED } from '../data/courseData';

const TOOL_ICONS = {
  openai: RiOpenaiFill,
  antigravity: RiSparkling2Fill,
  github: SiGithub,
  vercel: SiVercel,
};

export default function ToolsCovered() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [hoveredToolTip, setHoveredToolTip] = useState(null);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOOLS_COVERED.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused]);

  const activeTool = TOOLS_COVERED[activeIndex];
  const ActiveIcon = TOOL_ICONS[activeTool.iconKey] || RiSparkling2Fill;

  return (
    <section
      id="tools"
      className="relative overflow-hidden bg-white py-6 sm:py-8 lg:py-9"
    >
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn direction="down" duration={0.45}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#00D4FF]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0057FF] sm:px-3.5 sm:text-xs">
              <LuWrench className="h-3.5 w-3.5" />
              Tools Covered in the Course
            </span>
          </FadeIn>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-2.5 sm:text-4xl">
            <TextReveal
              text="Master the Modern AI Web Stack"
              stagger={0.07}
              highlightWords={['AI', 'Web', 'Stack']}
              highlightClassName="text-gradient-brand"
              className="justify-center"
            />
          </h2>
          <FadeIn direction="up" delay={0.1}>
            <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
              Four industry-standard tools working seamlessly together—from
              brainstorming prompts to one-click live deployment.
            </p>
          </FadeIn>
        </div>

        {/* Seamless Infinite AI Tools Logo Marquee Strip + Mobile 2x2 Grid */}
        <div className="mt-4 sm:mt-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B1026]/50 sm:text-[11px]">
              Continuous AI &amp; Dev Pipeline
            </span>
            <button
              type="button"
              onClick={() => setMarqueePaused((prev) => !prev)}
              aria-pressed={marqueePaused}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#0B1026]/10 bg-[#F8FAFF] px-3 py-1 text-[11px] font-bold text-[#0B1026]/80 transition-colors hover:border-[#0057FF]/35 hover:text-[#0057FF] sm:inline-flex"
            >
              {marqueePaused ? (
                <>
                  <LuPlay className="h-3 w-3 text-[#0057FF]" />
                  <span>Resume Strip</span>
                </>
              ) : (
                <>
                  <LuPause className="h-3 w-3 text-[#FF007A]" />
                  <span>Pause Strip</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile: 2 upar, 2 neeche (2x2 clean grid) */}
          <div className="grid grid-cols-2 gap-2 py-1 sm:hidden">
            {TOOLS_COVERED.map((tool, idx) => {
              const Icon = TOOL_ICONS[tool.iconKey] || RiSparkling2Fill;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={tool.name}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                  className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-2xl border px-2.5 py-2 text-left transition-all ${
                    isSelected
                      ? 'border-[#0057FF]/45 bg-white shadow-md shadow-[#0057FF]/10'
                      : 'border-[#0B1026]/10 bg-[#F8FAFF] shadow-2xs hover:border-[#0057FF]/35 hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tool.iconBg} text-white shadow-sm`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-display text-[11.5px] font-extrabold leading-tight text-[#0B1026]">
                      {tool.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] font-semibold text-[#0057FF]">
                      {tool.role}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tablet/Desktop: Seamless Infinite Marquee */}
          <div className="hidden sm:block">
            <Marquee
              direction="left"
              duration={24}
              paused={marqueePaused}
              edgeFadeClass="from-white"
              className="py-1.5"
            >
              {TOOLS_COVERED.map((tool, idx) => {
                const Icon = TOOL_ICONS[tool.iconKey] || RiSparkling2Fill;
                const isTipOpen = hoveredToolTip === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onMouseEnter={() => setHoveredToolTip(tool.name)}
                    onMouseLeave={() => setHoveredToolTip(null)}
                    onFocus={() => setHoveredToolTip(tool.name)}
                    onBlur={() => setHoveredToolTip(null)}
                    onClick={() => {
                      setActiveIndex(idx);
                      setPaused(true);
                    }}
                    className="group relative inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] px-4 py-2.5 shadow-2xs transition-all hover:scale-105 hover:border-[#0057FF]/40 hover:bg-white hover:shadow-md"
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${tool.iconBg} text-white shadow-sm`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="text-left">
                      <span className="block font-display text-sm font-extrabold text-[#0B1026]">
                        {tool.name}
                      </span>
                      <span className="block text-[10px] font-semibold text-[#0057FF]">
                        {tool.role}
                      </span>
                    </div>

                    {/* Smooth Tooltip Pill on Hover/Focus */}
                    <AnimatePresence>
                      {isTipOpen && (
                        <motion.span
                          initial={{ opacity: 0, y: 4, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.94 }}
                          transition={{ duration: 0.16 }}
                          className="pointer-events-none hidden rounded-lg bg-[#0B1026] px-2 py-0.5 text-[10px] font-bold text-[#00D4FF] shadow-md sm:inline-block"
                        >
                          Step {tool.step}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </Marquee>
          </div>
        </div>

        {/* Interactive Dock + Spotlight Stage + 4 Bento Cards */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-4 sm:mt-5"
        >
          <div className="flex justify-center">
            <div className="grid w-full max-w-2xl grid-cols-2 gap-1.5 rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] p-1.5 shadow-2xs sm:inline-flex sm:w-auto sm:items-center sm:gap-1.5">
              {TOOLS_COVERED.map((tool, idx) => {
                const Icon = TOOL_ICONS[tool.iconKey] || RiSparkling2Fill;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setPaused(true);
                    }}
                    className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-colors sm:px-3.5 sm:py-2 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#0B1026]/70 hover:text-[#0B1026]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="toolsDockActivePill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className={`absolute inset-0 rounded-xl bg-gradient-to-r ${tool.iconBg} shadow-md`}
                      />
                    )}
                    <span className="relative z-10 flex min-w-0 items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                      <span className="truncate">{tool.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Dark Featured Stage */}
          <div className="relative mt-4 overflow-hidden rounded-2xl bg-[#0B1026] p-4 text-white shadow-2xl shadow-[#0057FF]/12 sm:mt-5 sm:rounded-3xl sm:p-6">
            <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#00D4FF]/18 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#FF007A]/18 blur-3xl" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTool.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
                className="relative flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-8"
              >
                <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeTool.iconBg} text-white shadow-lg sm:h-14 sm:w-14`}
                  >
                    <ActiveIcon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00D4FF] sm:text-xs">
                        Step {activeTool.step}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-[#FFB800] sm:text-xs">
                        {activeTool.role}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-white sm:text-2xl">
                      {activeTool.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm lg:text-base">
                      {activeTool.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-3 lg:shrink-0 lg:border-t-0 lg:pt-0">
                  <div className="flex flex-wrap gap-2">
                    {activeTool.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 py-1.5 text-[11px] font-semibold text-white sm:text-xs"
                      >
                        <LuCircleCheck className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setActiveIndex((prev) => (prev + 1) % TOOLS_COVERED.length);
                      setPaused(true);
                    }}
                    className="group inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white/12 px-3 py-1.5 text-xs font-bold text-[#00D4FF] transition-colors hover:bg-white/20"
                  >
                    <span>Next Tool</span>
                    <LuArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-[5px]" />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4 Interactive Tool Cards */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-4 lg:grid-cols-4">
            {TOOLS_COVERED.map((tool, index) => {
              const Icon = TOOL_ICONS[tool.iconKey] || RiSparkling2Fill;
              const isSelected = index === activeIndex;
              return (
                <SpotlightCard
                  as="button"
                  key={tool.name}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: MOTION_EASE,
                  }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  onMouseEnter={() => {
                    setActiveIndex(index);
                    setPaused(true);
                  }}
                  onClick={() => {
                    setActiveIndex(index);
                    setPaused(true);
                  }}
                  spotlightColor="rgba(0, 87, 255, 0.09)"
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-[border-color,background-color,box-shadow] duration-200 sm:rounded-3xl sm:p-5 ${
                    isSelected
                      ? 'border-[#0057FF]/55 bg-white shadow-xl shadow-[#0057FF]/12 ring-2 ring-[#0057FF]/12'
                      : 'border-[#0B1026]/10 bg-[#F8FAFF] shadow-2xs hover:border-[#0057FF]/30 hover:bg-white hover:shadow-lg'
                  }`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tool.gradientBar} transition-opacity ${
                      isSelected
                        ? 'opacity-100'
                        : 'opacity-45 group-hover:opacity-100'
                    }`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <motion.div
                        animate={isSelected ? { scale: 1.06 } : { scale: 1 }}
                        whileHover={{ rotate: 8, scale: 1.1 }}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tool.iconBg} text-white shadow-md sm:h-12 sm:w-12 sm:rounded-2xl`}
                      >
                        <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                      </motion.div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0B1026]/5 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B1026]/55 sm:px-2.5 sm:text-xs">
                        {isSelected && (
                          <LuSparkles className="h-2.5 w-2.5 text-[#0057FF]" />
                        )}
                        {tool.step}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-sm font-extrabold leading-snug text-[#0B1026] sm:mt-4 sm:text-lg">
                      {tool.name}
                    </h3>

                    <span
                      className={`mt-1 inline-flex items-center rounded-full border px-2 py-0.5 text-[9.5px] font-bold sm:mt-1.5 sm:px-2.5 sm:text-[11px] ${tool.badgeClass}`}
                    >
                      {tool.role}
                    </span>

                    <p className="mt-2 hidden text-xs leading-relaxed text-[#0B1026]/70 sm:block sm:text-sm">
                      {tool.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-3 hidden flex-wrap gap-1.5 border-t border-[#0B1026]/8 pt-2.5 sm:flex sm:pt-3">
                    {tool.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFF] px-2 py-0.5 text-[10px] font-semibold text-[#0B1026]/75 ring-1 ring-[#0B1026]/8 sm:px-2.5 sm:py-1 sm:text-[11px]"
                      >
                        <LuCircleCheck className="h-3 w-3 shrink-0 text-[#0057FF]" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
