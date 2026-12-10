import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronRight,
  FiCode,
  FiGrid,
  FiLayers,
  FiShield,
  FiStar,
  FiUsers,
  FiZap,
} from 'react-icons/fi';
import { HeroBackground } from './HeroBackground';
import { Interactive3DCard } from './Interactive3DCard';

function splitHeadingHighlight(text = '') {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) {
    return { prefix: '', highlight: text };
  }
  const splitCount = words.length >= 4 ? 2 : 1;
  return {
    prefix: words.slice(0, words.length - splitCount).join(' '),
    highlight: words.slice(words.length - splitCount).join(' '),
  };
}

const PAGE_HERO_STATS = [
  {
    value: '100+',
    label: 'Projects Delivered',
    Icon: FiCode,
    color: 'text-blue-600',
    bg: 'from-blue-500/10 to-blue-500/0',
    ring: 'ring-blue-500/20',
  },
  {
    value: '50+',
    label: 'Expert Team',
    Icon: FiUsers,
    color: 'text-violet-600',
    bg: 'from-violet-500/10 to-violet-500/0',
    ring: 'ring-violet-500/20',
  },
  {
    value: '98%',
    label: 'Client Satisfaction',
    Icon: FiStar,
    color: 'text-amber-500',
    bg: 'from-amber-500/10 to-amber-500/0',
    ring: 'ring-amber-500/20',
  },
];

export function PageHero({
  eyebrow,
  heading,
  description,
  primaryBtn,
  secondaryBtn,
  breadcrumbs = [],
  image,
  imageAlt = 'Codivox digital solution showcase',
  hideImageOnMobile = false,
}) {
  const { prefix, highlight } = splitHeadingHighlight(heading);

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9FF] py-7 sm:py-10 lg:py-12 border-b border-slate-100">
      {/* ============ BACKGROUND LAYERS (Matches Home Hero) ============ */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8FF] via-white to-[#F3EFFF]" />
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
        <div
          className="absolute -top-40 -left-40 h-[24rem] w-[24rem] rounded-full bg-[#7C3AED]/15 blur-3xl animate-pulse"
          style={{ animationDuration: '6s' }}
        />
        <div
          className="absolute top-1/4 -right-40 h-[26rem] w-[26rem] rounded-full bg-[#2563EB]/15 blur-3xl animate-pulse"
          style={{ animationDuration: '8s' }}
        />
        <div
          className="absolute -bottom-24 left-1/3 h-[20rem] w-[20rem] rounded-full bg-[#F59E0B]/10 blur-3xl animate-pulse"
          style={{ animationDuration: '10s' }}
        />
      </div>

      <HeroBackground />

      <div className="relative site-container w-full">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3.5 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-white/75 backdrop-blur-md border border-slate-200/80 px-3 py-1 text-[11px] sm:text-xs text-slate-500 shadow-2xs animate-[fadeUp_0.5s_ease-out_both]"
          >
            <Link to="/" className="hover:text-[#6D28D9] font-medium transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 min-w-0">
                <FiChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
                {crumb.path ? (
                  <Link
                    to={crumb.path}
                    className="hover:text-[#6D28D9] transition-colors truncate max-w-[180px] sm:max-w-none"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#0B0F19] font-semibold truncate max-w-[210px] sm:max-w-none">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 items-center">
          {/* ============ LEFT: CONTENT ============ */}
          <div className="md:col-span-7 text-left min-w-0" data-aos="fade-right" data-aos-duration="750">
            {eyebrow && (
              <div className="animate-[fadeUp_0.6s_ease-out_both]">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-white/70 backdrop-blur-md px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B0F19] border border-[#7C3AED]/20 shadow-[0_2px_12px_-2px_rgba(124,58,237,0.15)] ring-1 ring-white/60">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7C3AED] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7C3AED]" />
                  </span>
                  <FiGrid className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                  <span className="truncate max-w-[220px] sm:max-w-none">{eyebrow}</span>
                </span>
              </div>
            )}

            <h1 className="mt-4 text-[26px] min-[360px]:text-[29px] sm:text-[40px] lg:text-[46px] xl:text-[50px] font-extrabold tracking-[-0.02em] text-[#0B0F19] leading-[1.08] animate-[fadeUp_0.7s_ease-out_both] [animation-delay:80ms]">
              {prefix ? `${prefix} ` : ''}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#2563EB] via-[#5B21B6] to-[#7C3AED] bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_3s_linear_infinite]">
                  {highlight}
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 12"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-[#7C3AED]/50"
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
            </h1>

            {description && (
              <p className="mt-4 text-[13.5px] sm:text-[15px] lg:text-base text-slate-600 leading-relaxed max-w-[600px] animate-[fadeUp_0.7s_ease-out_both] [animation-delay:180ms]">
                {description}
              </p>
            )}

            {(primaryBtn || secondaryBtn) && (
              <div className="mt-6 flex flex-col min-[400px]:flex-row flex-wrap items-stretch min-[400px]:items-center gap-3 animate-[fadeUp_0.7s_ease-out_both] [animation-delay:260ms]">
                {primaryBtn && (
                  <Link
                    to={primaryBtn.path}
                    className="group relative inline-flex min-h-[46px] items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(109,40,217,0.5)] hover:shadow-[0_12px_32px_-6px_rgba(109,40,217,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative">{primaryBtn.label}</span>
                    <FiArrowRight className="relative w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
                {secondaryBtn && (
                  <Link
                    to={secondaryBtn.path}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/80 backdrop-blur-sm px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#0B0F19] hover:border-[#7C3AED]/60 hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-sm"
                  >
                    {secondaryBtn.label}
                  </Link>
                )}
              </div>
            )}

            {/* Trust bar */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] sm:text-xs text-slate-500 animate-[fadeUp_0.7s_ease-out_both] [animation-delay:340ms]">
              {[
                { label: '100+ Projects Delivered', Icon: FiCheckCircle, color: 'text-emerald-500' },
                { label: '24h Consultation', Icon: FiZap, color: 'text-[#0EA5E9]' },
                { label: 'NDA & IP Protected', Icon: FiShield, color: 'text-[#6D28D9]' },
              ].map((item) => {
                const TrustIcon = item.Icon;
                return (
                  <span key={item.label} className="inline-flex items-center gap-1.5 font-medium">
                    <TrustIcon className={`w-3.5 h-3.5 shrink-0 ${item.color}`} />
                    {item.label}
                  </span>
                );
              })}
            </div>

            {/* Stats tiles (Matches Home Hero) */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-[540px] animate-[fadeUp_0.7s_ease-out_both] [animation-delay:420ms]">
              {PAGE_HERO_STATS.map((stat) => {
                const StatIcon = stat.Icon;
                return (
                  <div
                    key={stat.label}
                    className="group relative flex flex-col items-center sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 rounded-2xl bg-white/70 backdrop-blur-md border border-slate-200/80 p-2.5 sm:p-3 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_20px_-6px_rgba(124,58,237,0.25)] hover:-translate-y-0.5 hover:border-[#7C3AED]/30 transition-all duration-200"
                  >
                    <span
                      className={`flex items-center justify-center h-8 w-8 shrink-0 rounded-xl bg-gradient-to-br ${stat.bg} ${stat.color} ring-1 ${stat.ring}`}
                    >
                      <StatIcon className="w-4 h-4" />
                    </span>
                    <div className="text-center sm:text-left min-w-0">
                      <div className="font-display text-sm sm:text-lg font-extrabold text-[#0B0F19] leading-none">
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
          <div
            data-aos="fade-left"
            data-aos-duration="800"
            data-aos-delay="120"
            className={`md:col-span-5 max-w-lg mx-auto w-full md:max-w-none min-w-0 ${
              hideImageOnMobile ? 'hidden sm:block' : ''
            }`}
          >
            <div className="relative">
              {/* Glow halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 sm:-inset-8 rounded-[2.5rem] bg-gradient-to-tr from-[#7C3AED]/20 via-transparent to-[#2563EB]/20 blur-3xl"
              />

              {/* Floating accent chips matching Home Hero */}
              <div
                aria-hidden="true"
                className="absolute -top-3.5 -left-2.5 sm:-top-4 sm:-left-3 z-20 hidden sm:flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 shadow-lg ring-1 ring-black/5 animate-[float_4s_ease-in-out_infinite]"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold text-slate-700">Live</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-2 sm:-bottom-3.5 sm:-right-2.5 z-20 hidden sm:flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 shadow-lg ring-1 ring-black/5 animate-[float_5s_ease-in-out_infinite] [animation-delay:1s]"
              >
                <FiLayers className="w-3 h-3 text-[#6D28D9]" />
                <span className="text-[11px] font-semibold text-slate-700 truncate max-w-[140px]">
                  {eyebrow || 'Codivox Platform'}
                </span>
              </div>

              <Interactive3DCard restingRotateX={4} restingRotateY={-7} maxTilt={8}>
                {image ? (
                  <div className="relative rounded-2xl sm:rounded-3xl bg-[#0B0F19] p-1.5 sm:p-2 shadow-[0_24px_60px_-16px_rgba(109,40,217,0.35)] border border-slate-700/80 ring-1 ring-white/10 [transform:translateZ(10px)]">
                    <div className="flex items-center justify-between px-2.5 py-1.5 mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-400/90" />
                        <span className="w-2 h-2 rounded-full bg-amber-400/90" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 truncate max-w-[160px]">
                        codivox.com
                      </span>
                      <span className="inline-flex items-center gap-1 text-[9px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-cyan-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Ready
                      </span>
                    </div>

                    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900">
                      <img
                        src={image}
                        alt={imageAlt}
                        className="w-full aspect-[16/10] object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0B0F19] via-[#17153B] to-[#0B0F19] p-6 sm:p-7 text-white shadow-[0_24px_60px_-16px_rgba(109,40,217,0.35)] border border-slate-700/80 ring-1 ring-white/10 [transform:translateZ(10px)]">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-codivox-gradient text-white shadow-lg">
                      <FiShield className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 text-lg sm:text-xl font-bold">Codivox Standards &amp; Clarity</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Transparent documentation, business-first engineering, and dependable support
                      built for growing teams.
                    </p>
                  </div>
                )}
              </Interactive3DCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
