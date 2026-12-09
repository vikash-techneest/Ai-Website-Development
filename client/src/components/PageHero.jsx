import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronRight } from 'react-icons/fi';
import { HeroBackground } from './HeroBackground';

export function PageHero({
  eyebrow,
  heading,
  description,
  primaryBtn,
  secondaryBtn,
  breadcrumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F7FF] via-white to-white pt-6 pb-9 sm:pt-10 sm:pb-14 border-b border-slate-100">
      <HeroBackground />

      <div className="relative mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
            <Link to="/" className="hover:text-[#6D28D9] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <FiChevronRight className="w-3.5 h-3.5 text-slate-400" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-[#6D28D9] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#0B0F19] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl" data-aos="fade-up">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#7C3AED]/10 text-[#6D28D9] border border-[#7C3AED]/20 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-codivox-gradient" />
              {eyebrow}
            </span>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B0F19] leading-[1.15]">
            {heading}
          </h1>

          {description && (
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}

          {(primaryBtn || secondaryBtn) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryBtn && (
                <Link
                  to={primaryBtn.path}
                  className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all"
                >
                  {primaryBtn.label}
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryBtn && (
                <Link
                  to={secondaryBtn.path}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#F8F7FF] transition-all"
                >
                  {secondaryBtn.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
