import { Link } from 'react-router-dom';
import { FaCirclePlay } from 'react-icons/fa6';
import {
  FiArrowRight,
  FiCode,
  FiGrid,
  FiStar,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { HeroBackground } from '../HeroBackground';
import { HeroDeviceVisual } from './HeroDeviceVisual';

const STAT_ICONS = {
  code: { Icon: FiCode, color: 'text-blue-600', bg: 'from-blue-500/10 to-blue-500/0', ring: 'ring-blue-500/20' },
  users: { Icon: FiUsers, color: 'text-violet-600', bg: 'from-violet-500/10 to-violet-500/0', ring: 'ring-violet-500/20' },
  star: { Icon: FiStar, color: 'text-amber-500', bg: 'from-amber-500/10 to-amber-500/0', ring: 'ring-amber-500/20' },
};

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#FAF9FF] py-10 sm:py-14 lg:py-16 lg:min-h-[calc(100vh-84px)] flex items-center border-b border-slate-100"
    >
      {/* ============ BACKGROUND LAYERS ============ */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8FF] via-white to-[#F3EFFF]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgb(148 163 184 / 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.15) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent 75%)',
          }}
        />
        {/* Animated blobs */}
        <div className="absolute -top-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-[#7C3AED]/15 blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute top-1/4 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#2563EB]/15 blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute -bottom-20 left-1/3 h-[22rem] w-[22rem] rounded-full bg-[#F59E0B]/10 blur-3xl animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <HeroBackground />

      <div className="relative site-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 sm:gap-12 lg:gap-14">

          {/* ============ LEFT: CONTENT ============ */}
          <div className="lg:col-span-6 text-left min-w-0" data-aos="fade-right" data-aos-duration="750">

            {/* Eyebrow badge — live pulse */}
            <div className="animate-[fadeUp_0.6s_ease-out_both]">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white/70 backdrop-blur-md px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B0F19] border border-[#7C3AED]/20 shadow-[0_2px_12px_-2px_rgba(124,58,237,0.15)] ring-1 ring-white/60">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7C3AED] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7C3AED]" />
                </span>
                <FiGrid className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                <span className="truncate max-w-[200px] sm:max-w-none">
                  {HOME_DATA.hero.eyebrow}
                </span>
              </span>
            </div>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="mt-5 text-[27px] min-[360px]:text-[31px] min-[400px]:text-[35px] sm:text-[46px] lg:text-[50px] xl:text-[56px] font-extrabold tracking-[-0.02em] text-[#0B0F19] leading-[1.05]"
            >
              <span className="block animate-[fadeUp_0.7s_ease-out_both] [animation-delay:80ms]">
                {HOME_DATA.hero.headingLine1}
              </span>
              <span className="block animate-[fadeUp_0.7s_ease-out_both] [animation-delay:160ms]">
                {HOME_DATA.hero.headingLine2}
              </span>
              <span className="mt-1 block animate-[fadeUp_0.7s_ease-out_both] [animation-delay:240ms]">
                <span className="block min-[400px]:inline">
                  {HOME_DATA.hero.headingPrefix}{' '}
                </span>
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#5B21B6] to-[#7C3AED] bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_3s_linear_infinite]">
                    {HOME_DATA.hero.headingHighlight}
                  </span>
                  {/* Underline stroke */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 12"
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-[#7C3AED]/50"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8 Q 50 2, 100 6 T 198 5"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 text-[13.5px] sm:text-[15px] lg:text-base text-slate-600 leading-relaxed max-w-[560px] animate-[fadeUp_0.7s_ease-out_both] [animation-delay:320ms]">
              {HOME_DATA.hero.description}
            </p>

            {/* CTA buttons */}
            <div className="mt-7 flex flex-col min-[400px]:flex-row items-stretch min-[400px]:items-center gap-3 max-w-md animate-[fadeUp_0.7s_ease-out_both] [animation-delay:400ms]">
              <Link
                to={HOME_DATA.hero.primaryBtn.path}
                className="group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-6 py-3 text-[14px] sm:text-[15px] font-semibold text-white shadow-[0_8px_24px_-6px_rgba(109,40,217,0.5)] hover:shadow-[0_12px_32px_-6px_rgba(109,40,217,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative">{HOME_DATA.hero.primaryBtn.label}</span>
                <FiArrowRight className="relative w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                to={HOME_DATA.hero.secondaryBtn.path}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/80 backdrop-blur-sm px-6 py-3 text-[14px] sm:text-[15px] font-semibold text-[#0B0F19] hover:border-[#7C3AED]/60 hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
              >
                <FaCirclePlay className="w-4 h-4 text-[#6D28D9] shrink-0 transition-transform group-hover:scale-110" />
                {HOME_DATA.hero.secondaryBtn.label}
              </Link>
            </div>

            {/* Trust bar — NEW */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] sm:text-xs text-slate-500 animate-[fadeUp_0.7s_ease-out_both] [animation-delay:480ms]">
              {['No credit card required', 'Free 14-day trial', 'Cancel anytime'].map((text) => (
                <span key={text} className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  {text}
                </span>
              ))}
            </div>

            {/* Stats tiles */}
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-[560px] animate-[fadeUp_0.7s_ease-out_both] [animation-delay:560ms]">
              {HOME_DATA.hero.stats.map((stat, i) => {
                const entry = STAT_ICONS[stat.icon] || STAT_ICONS.code;
                const Icon = entry.Icon;
                return (
                  <div
                    key={stat.label}
                    className="group relative flex flex-col items-center sm:flex-row sm:items-center gap-1.5 sm:gap-3 rounded-2xl bg-white/70 backdrop-blur-md border border-slate-200/80 p-2.5 sm:p-3 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_20px_-6px_rgba(124,58,237,0.25)] hover:-translate-y-0.5 hover:border-[#7C3AED]/30 transition-all duration-200"
                    style={{ animationDelay: `${600 + i * 80}ms` }}
                  >
                    <span className={`flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-xl bg-gradient-to-br ${entry.bg} ${entry.color} ring-1 ${entry.ring}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="text-center sm:text-left min-w-0">
                      <div className="font-display text-base sm:text-xl font-extrabold text-[#0B0F19] leading-none">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-[11px] text-slate-600 font-medium leading-tight truncate">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ============ RIGHT: VISUAL ============ */}
          <div className="lg:col-span-6 min-w-0" data-aos="fade-left" data-aos-duration="800" data-aos-delay="120">
            <div className="relative">
              {/* Glow halo */}
              <div aria-hidden="true" className="absolute -inset-6 sm:-inset-10 rounded-[3rem] bg-gradient-to-tr from-[#7C3AED]/20 via-transparent to-[#2563EB]/20 blur-3xl" />

              {/* Floating accent chips */}
              <div aria-hidden="true" className="absolute -top-4 -left-3 sm:-top-5 sm:-left-4 z-20 hidden sm:flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 shadow-lg ring-1 ring-black/5 animate-[float_4s_ease-in-out_infinite]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold text-slate-700">Live</span>
              </div>
              <div aria-hidden="true" className="absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-3 z-20 hidden sm:flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 shadow-lg ring-1 ring-black/5 animate-[float_5s_ease-in-out_infinite] [animation-delay:1s]">
                <FiStar className="w-3 h-3 text-amber-500" />
                <span className="text-[11px] font-semibold text-slate-700">4.9 / 5</span>
              </div>

              {/* Visual */}
              <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden ring-1 ring-black/5 shadow-[0_20px_60px_-20px_rgba(109,40,217,0.35)]">
                <HeroDeviceVisual />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ============ KEYFRAMES (inject once) ============ */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}