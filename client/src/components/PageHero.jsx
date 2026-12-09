import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronRight,
  FiLayers,
  FiShield,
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
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F4FF] via-white to-[#EEF7FF] pt-4 pb-6 sm:pt-7 sm:pb-10 border-b border-slate-200/70">
      <HeroBackground />

      <div className="relative mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-xs border border-slate-200/80 px-3 py-1 text-[11px] sm:text-xs text-slate-500 shadow-2xs"
          >
            <Link to="/" className="hover:text-[#6D28D9] font-medium transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <FiChevronRight className="w-3 h-3 text-slate-400" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-[#6D28D9] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#0B0F19] font-semibold">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            {eyebrow && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#EFEAFF] text-[#6D28D9] border border-[#7C3AED]/20 mb-2.5 sm:mb-3 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-codivox-gradient" />
                {eyebrow}
              </span>
            )}

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-extrabold tracking-tight text-[#0B0F19] leading-[1.1]">
              {prefix ? `${prefix} ` : ''}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#5B21B6] to-[#7C3AED] bg-clip-text text-transparent">
                {highlight}
              </span>
            </h1>

            {description && (
              <p className="mt-2.5 sm:mt-3.5 text-[13px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}

            {(primaryBtn || secondaryBtn) && (
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                {primaryBtn && (
                  <Link
                    to={primaryBtn.path}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all"
                  >
                    {primaryBtn.label}
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                )}
                {secondaryBtn && (
                  <Link
                    to={secondaryBtn.path}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-300/90 bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#FAF8FF] transition-all shadow-xs"
                  >
                    {secondaryBtn.label}
                  </Link>
                )}
              </div>
            )}

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-slate-200/80 px-2.5 py-1 shadow-2xs">
                <FiCheckCircle className="w-3.5 h-3.5 text-[#6D28D9]" />
                100+ Projects Delivered
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-slate-200/80 px-2.5 py-1 shadow-2xs">
                <FiZap className="w-3.5 h-3.5 text-[#0EA5E9]" />
                24h Consultation
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-slate-200/80 px-2.5 py-1 shadow-2xs">
                <FiShield className="w-3.5 h-3.5 text-emerald-600" />
                NDA &amp; IP Protected
              </span>
            </div>
          </div>

          <div className={`lg:col-span-5 ${hideImageOnMobile ? 'hidden sm:block' : ''}`}>
            <Interactive3DCard restingRotateX={4} restingRotateY={-7} maxTilt={8}>
              {/* 3D offset gradient backdrop glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-[#7C3AED]/25 via-[#4F46E5]/12 to-[#0EA5E9]/25 blur-lg [transform:translateZ(-24px)]"
              />

              {image ? (
                <div className="relative rounded-2xl bg-[#0B0F19] p-1.5 sm:p-2 shadow-[0_26px_60px_-14px_rgba(91,33,182,0.35)] border border-slate-700/80 ring-1 ring-white/10 [transform:translateZ(10px)]">
                  {/* Dark browser window top strip */}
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
                      Live
                    </span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden bg-slate-900">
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
                <div className="relative rounded-2xl bg-gradient-to-br from-[#0B0F19] via-[#17153B] to-[#0B0F19] p-6 text-white shadow-[0_26px_60px_-14px_rgba(91,33,182,0.35)] border border-slate-700/80 [transform:translateZ(10px)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-codivox-gradient text-white shadow-lg">
                    <FiShield className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">Codivox Standards &amp; Clarity</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Transparent documentation, business-first engineering, and dependable support
                    built for growing teams.
                  </p>
                </div>
              )}

              {/* Floating 3D top-right highlight chip */}
              <div className="hidden sm:inline-flex items-center gap-1.5 absolute -top-2.5 right-3 rounded-full bg-white/95 backdrop-blur-sm text-[#0B0F19] border border-slate-200 px-3 py-1 text-[11px] font-bold shadow-lg [transform:translateZ(42px)]">
                <FiZap className="w-3.5 h-3.5 text-[#6D28D9]" />
                <span>Built to Scale</span>
              </div>

              {/* Floating 3D bottom-left context chip */}
              <div className="hidden sm:inline-flex items-center gap-1.5 absolute -bottom-2.5 left-4 rounded-xl bg-[#0B0F19]/95 text-white border border-white/15 px-3 py-1.5 text-[11px] font-semibold shadow-xl [transform:translateZ(36px)]">
                <FiLayers className="w-3.5 h-3.5 text-cyan-400" />
                <span>{eyebrow || 'Codivox Platform'}</span>
              </div>
            </Interactive3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
