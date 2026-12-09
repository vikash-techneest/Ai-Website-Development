import { Link } from 'react-router-dom';
import { FiAlertCircle, FiArrowRight, FiHome } from 'react-icons/fi';

export function NotFoundPage() {
  return (
    <section className="py-12 sm:py-20 bg-gradient-to-b from-[#F8F7FF] to-white">
      <div className="mx-auto max-w-xl px-3 sm:px-5 text-center">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#7C3AED]/10 text-[#6D28D9] flex items-center justify-center">
          <FiAlertCircle className="w-8 h-8" />
        </div>
        <p className="mt-4 text-sm font-extrabold tracking-widest uppercase text-[#6D28D9]">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B0F19]">
          Page Not Found.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          The page you are looking for may have moved, been removed or is no longer available.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all"
          >
            <FiHome className="w-4 h-4" />
            Go to Homepage
          </Link>
          <Link
            to="/solutions/custom-software"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#F8F7FF] transition-all"
          >
            Explore Solutions
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
