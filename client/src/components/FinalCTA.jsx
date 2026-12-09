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
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F0B29] via-[#15123B] to-[#0B0F19] px-4 py-8 sm:px-10 sm:py-12 text-center shadow-xl border border-[#7C3AED]/20"
        >
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#7C3AED]/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#0EA5E9]/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={primaryPath}
                className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#7C3AED]/30 hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                {primaryLabel}
                <FiArrowRight className="w-4 h-4" />
              </Link>
              {secondaryLabel && secondaryPath && (
                <Link
                  to={secondaryPath}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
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
