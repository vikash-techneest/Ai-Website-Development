import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

export function FinalCTA({
  heading = "Have an Idea? Let's Build It.",
  description = 'Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step.',
  primaryLabel = 'Start a Project',
  primaryPath = '/start-a-project',
  secondaryLabel,
  secondaryPath,
}) {
  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div
          data-aos="zoom-in-up"
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F0B29] via-[#15123B] to-[#0B0F19] px-4 py-6 sm:px-10 sm:py-10 text-center shadow-xl ring-1 ring-white/10 border border-[#7C3AED]/25"
        >
          <div
            className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#7C3AED]/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -right-20 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#0EA5E9]/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-[22px] leading-snug sm:text-3xl font-extrabold text-white tracking-tight">
              {heading}
            </h2>
            <p className="mt-2 sm:mt-2.5 text-xs sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
              {description}
            </p>

            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 max-w-[280px] sm:max-w-none mx-auto">
              <Link
                to={primaryPath}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/30 hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                {primaryLabel}
                <FiArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              {secondaryLabel && secondaryPath && (
                <Link
                  to={secondaryPath}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
