import { Link } from 'react-router-dom';
import { FiAlertCircle, FiArrowRight, FiHome } from 'react-icons/fi';

export function NotFoundPage() {
  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-24 bg-[#FAF9FF]">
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
      </div>
      <div className="site-container" data-aos="fade-up">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#7C3AED]/10 text-[#6D28D9] flex items-center justify-center">
            <FiAlertCircle className="w-8 h-8" />
          </div>
          <p className="mt-4 text-sm font-extrabold tracking-widest uppercase text-[#6D28D9]">404 Error</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B0F19]">Page Not Found.</h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            The page you are looking for may have moved, been removed or is no longer available.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link to="/" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all">
              <FiHome className="w-4 h-4" />
              Go to Homepage
            </Link>
            <Link to="/solutions/custom-software" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#F8F7FF] transition-all">
              Explore Solutions
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
