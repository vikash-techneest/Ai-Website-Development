import React, { useEffect, useState } from 'react';
import {
  LuArrowRight,
  LuCheck,
  LuGlobe,
  LuRocket,
  LuShoppingCart,
  LuSparkles,
  LuZap,
  LuUsers,
  LuStar,
  LuShieldCheck,
} from 'react-icons/lu';
import { RiOpenaiFill, RiSparkling2Fill } from 'react-icons/ri';
import { SiGithub, SiVercel } from 'react-icons/si';
import { COURSE_INFO } from '../data/courseData';
import techneestLogo from '../assets/techneest-logo.jpg';

const PIPELINE_STEPS = [
  {
    label: '01 • Idea & Prompts',
    title: 'ChatGPT',
    sub: 'Plan structure & requirements',
    icon: RiOpenaiFill,
    gradient: 'from-[#00D4FF] to-[#0057FF]',
  },
  {
    label: '02 • AI Build',
    title: 'Google Antigravity',
    sub: 'Generate & refine full UI/code',
    icon: RiSparkling2Fill,
    gradient: 'from-[#0057FF] to-[#6A00F4]',
  },
  {
    label: '03 • Store Code',
    title: 'GitHub',
    sub: 'Version & manage project',
    icon: SiGithub,
    gradient: 'from-[#6A00F4] to-[#FF007A]',
  },
  {
    label: '04 • Go Live',
    title: 'Vercel',
    sub: 'Deploy with a live URL',
    icon: SiVercel,
    gradient: 'from-[#FFB800] to-[#FF007A]',
  },
];

const QUICK_BADGES = [
  'No Prior Coding Needed',
  '4 Industry AI & Dev Tools',
  'Live NEXORA E-Commerce Project',
];

// Trust Stats to fill the left gap
const TRUST_STATS = [
  { icon: LuUsers, value: '2,500+', label: 'Students Enrolled' },
  { icon: LuStar, value: '4.9/5', label: 'Average Rating' },
  { icon: LuShieldCheck, value: '100%', label: 'Practical' },
];

export default function Hero({ onEnrollClick, priceLabel = COURSE_INFO.price }) {
  const [activeBadgeIndex, setActiveBadgeIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBadgeIndex((prev) => (prev + 1) % QUICK_BADGES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-mesh-light pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-9 lg:pb-12"
    >
      {/* === BACKGROUND LAYERS === */}
      <div
        className="pointer-events-none absolute inset-0 grid-pattern opacity-60"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-gradient-to-br from-[#00D4FF]/20 via-[#0057FF]/12 to-[#FF007A]/15 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-gradient-to-tr from-[#FF007A]/12 to-[#FFB800]/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        
        {/* Grid — Changed to items-center on desktop to balance heights */}
        <div className="grid items-start gap-7 sm:gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">

          {/* ==================== LEFT COLUMN*/}
          <div data-aos="fade-up" className="lg:col-span-7 min-w-0">
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1.5 rounded-full border border-[#0057FF]/20 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur sm:gap-2.5 sm:px-4 sm:py-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-cool text-white sm:h-6 sm:w-6">
                <LuSparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0057FF] sm:text-xs">
                {COURSE_INFO.provider} Presents
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-[#FF007A] sm:inline-block" />
              <span className="text-[10px] font-semibold text-[#0B1026]/75 sm:text-xs">
                Beginner-Friendly
              </span>
            </div>

            <h1 className="mt-3 font-display text-[26px] font-extrabold leading-[1.1] tracking-tight text-[#0B1026] min-[400px]:text-[30px] sm:mt-4 sm:text-5xl sm:leading-tight lg:text-[54px] xl:text-6xl">
              {COURSE_INFO.name}
            </h1>

            <p className="mt-2.5 font-display text-base font-bold leading-snug min-[400px]:text-lg sm:mt-3 sm:text-2xl">
              <span className="text-gradient-brand">{COURSE_INFO.tagline}</span>
            </p>

            <p className="mt-3.5 max-w-2xl text-[13.5px] leading-relaxed text-[#0B1026]/75 sm:mt-4 sm:text-base lg:text-lg">
              Learn how to{' '}
              <strong className="font-semibold text-[#0B1026]">
                plan, build, and deploy
              </strong>{' '}
              real-world websites using modern AI tools—from initial prompt to
              live URL. Build the complete{' '}
              <strong className="font-semibold text-[#0057FF]">
                NEXORA E-commerce Store
              </strong>{' '}
              with zero prior coding knowledge required.
            </p>

            <div className="mt-5 sm:mt-6">
              {/* Mobile: Sleek full-width highlight bar matching CTA width */}
              <div
                className="sm:hidden"
                aria-live="polite"
              >
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#0057FF]/18 bg-white/95 px-3 py-2.5 shadow-sm shadow-[#0057FF]/8 backdrop-blur">
                  <div className="grid min-w-0 flex-1 items-center">
                    {QUICK_BADGES.map((item, idx) => {
                      const isActive = idx === activeBadgeIndex;
                      return (
                        <div
                          key={item}
                          aria-hidden={!isActive}
                          className={`col-start-1 row-start-1 flex min-w-0 items-center gap-2.5 transition-all duration-500 ease-out ${
                            isActive
                              ? 'translate-y-0 opacity-100'
                              : 'pointer-events-none translate-y-1 opacity-0'
                          }`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-cool text-white shadow-xs">
                            <LuCheck className="h-3.5 w-3.5 stroke-[3]" />
                          </span>
                          <span className="truncate text-xs font-bold text-[#0B1026]">
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive progress indicator pills */}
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

              {/* Tablet/Desktop: All badges visible */}
              <ul className="hidden sm:flex sm:flex-wrap sm:gap-2">
                {QUICK_BADGES.map((item) => (
                  <li
                    key={item}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#0B1026]/10 bg-white/90 px-3 py-2 text-xs font-semibold text-[#0B1026]/85 shadow-xs"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00D4FF]/20 text-[#0057FF]">
                      <LuCheck className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span className="whitespace-nowrap">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={onEnrollClick}
                className="btn-3d-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white sm:w-auto sm:gap-2.5 sm:px-7 sm:py-4 sm:text-base"
              >
                <LuRocket className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                <span>Enroll Now for {priceLabel}</span>
                <LuArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              </button>

              <a
                href="#project"
                className="btn-3d-white inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-[#0B1026] hover:text-[#0057FF] sm:w-auto sm:px-6 sm:py-4 sm:text-base"
              >
                <LuShoppingCart className="h-4 w-4 shrink-0 text-[#FF007A] sm:h-5 sm:w-5" />
                <span>Preview NEXORA Project</span>
              </a>
            </div>

            {/* ✅ NEW: Trust Stats to fill left bottom gap */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#0B1026]/10 pt-5 sm:mt-7 sm:gap-5">
              {TRUST_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-[#0B1026]/5 sm:h-10 sm:w-10 sm:rounded-xl">
                      <Icon className="h-4 w-4 text-[#0057FF] sm:h-5 sm:w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-extrabold leading-none text-[#0B1026] sm:text-lg">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[10px] font-medium leading-tight text-[#0B1026]/60 sm:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* ==================== RIGHT COLUMN ==================== */}
          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-5 min-w-0">
            <div className="relative rounded-3xl border border-[#0B1026]/10 bg-white/95 p-5 shadow-2xl shadow-[#0057FF]/10 backdrop-blur-xl sm:p-6 lg:p-7">
              <div className="absolute inset-x-5 top-0 h-1.5 rounded-b-full bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A] sm:inset-x-6" />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1026]/8 pb-4">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <img
                    src={techneestLogo}
                    alt="TechNeest Academy"
                    className="h-9 w-9 shrink-0 rounded-xl border border-[#0B1026]/10 object-contain p-0.5 sm:h-10 sm:w-10"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-[13px] font-bold text-[#0B1026] sm:text-sm">
                      AI-First Build Workflow
                    </p>
                    <p className="truncate text-[11px] text-[#0B1026]/60 sm:text-xs">
                      From Idea to Live Website
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFB800]/15 px-2.5 py-1 text-[10px] font-bold text-[#FF6B00] sm:text-xs">
                  <LuZap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  {priceLabel} Only
                </span>
              </div>

              <ol className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                {PIPELINE_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      className="group flex items-center gap-3 rounded-2xl border border-[#0B1026]/8 bg-[#F8FAFF] p-2.5 transition-all hover:border-[#0057FF]/30 hover:bg-white hover:shadow-sm sm:gap-3.5 sm:p-3.5"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-md sm:h-11 sm:w-11`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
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
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-[#0B1026] px-3.5 py-3 text-white sm:mt-5 sm:gap-3 sm:px-4 sm:py-3.5">
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <LuGlobe className="h-4 w-4 shrink-0 text-[#00D4FF] sm:h-5 sm:w-5" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-white/70 sm:text-xs">
                      Final Practical Outcome
                    </p>
                    <p className="truncate font-display text-[12px] font-bold sm:text-sm">
                      NEXORA Store Live on Vercel
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-gradient-warm px-2 py-1 text-[10px] font-bold sm:px-2.5 sm:text-[11px]">
                  100% Practical
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}