import { FiCompass, FiEye } from 'react-icons/fi';
import { ABOUT_DATA } from '../../data/companyData';

export function AboutMissionSection() {
  return (
    <section className="py-6 sm:py-9 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <div data-aos="fade-up" className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-6 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all">
          <div className="w-10 h-10 rounded-xl bg-codivox-gradient flex items-center justify-center mb-3">
            <FiCompass className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-extrabold text-[#0B0F19]">Our Mission</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.mission}</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-6 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-codivox-gradient flex items-center justify-center mb-3">
            <FiEye className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-extrabold text-[#0B0F19]">Our Vision</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.vision}</p>
        </div>
      </div>
    </section>
  );
}
