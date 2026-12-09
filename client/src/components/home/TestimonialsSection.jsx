import { Link } from 'react-router-dom';
import { FiArrowRight, FiMessageSquare, FiShield } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';

export function TestimonialsSection() {
  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8 items-center rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-6 lg:p-8 shadow-sm"
        >
          <div className="md:col-span-6 space-y-3 text-left" data-aos="fade-up" data-aos-delay="50">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#EFEAFF] text-[#6D28D9] border border-[#7C3AED]/15">
              <FiMessageSquare className="w-3.5 h-3.5 text-[#6D28D9]" />
              Testimonials
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19] tracking-tight leading-tight">
              {HOME_DATA.testimonials.heading}
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
              {HOME_DATA.testimonials.content}
            </p>
            <div className="rounded-xl bg-[#FAF8FF] border border-[#7C3AED]/20 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <FiShield className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
              <span>{HOME_DATA.testimonials.note}</span>
            </div>
            <div className="pt-1">
              <Link
                to="/start-a-project"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#6D28D9] hover:gap-3 transition-all"
              >
                Partner With Codivox
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-6" data-aos="zoom-in-up" data-aos-delay="80">
            <div className="overflow-hidden rounded-xl sm:rounded-2xl bg-[#FAF8FF] border border-slate-200/80 p-1.5 shadow-sm">
              <img
                src="/images/home-trust.jpg"
                alt="Codivox client digital products"
                className="w-full aspect-video object-cover rounded-lg sm:rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
