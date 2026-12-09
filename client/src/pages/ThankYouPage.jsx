import { Link } from 'react-router-dom';
import { FiCheckCircle, FiArrowLeft } from 'react-icons/fi';

export function ThankYouPage() {
  return (
    <section className="py-12 sm:py-20 bg-gradient-to-b from-[#F8F7FF] to-white">
      <div className="mx-auto max-w-xl px-3 sm:px-5 text-center" data-aos="fade-up">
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
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
