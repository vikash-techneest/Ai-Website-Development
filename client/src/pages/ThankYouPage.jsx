import { Link } from 'react-router-dom';
import { FiCheckCircle, FiArrowLeft } from 'react-icons/fi';

export function ThankYouPage() {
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
          <div className="mx-auto w-16 h-16 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center shadow-lg shadow-[#6D28D9]/25">
            <FiCheckCircle className="w-8 h-8" />
          </div>
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-[#0B0F19]">
            Thank You for Reaching Out!
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Your enquiry has been received. The Codivox team will review the information you shared
            and get in touch using your provided contact details.
          </p>
          <div className="mt-8">
            <Link to="/" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all">
              <FiArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
