import { FiCompass, FiEye } from 'react-icons/fi';
import { ABOUT_DATA } from '../../data/companyData';

export function AboutMissionSection() {
  return (
    <section className="py-6 sm:py-10 bg-[#F8F7FF]">
      <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div data-aos="fade-up" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-7 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
          <div className="w-11 h-11 rounded-2xl bg-codivox-gradient flex items-center justify-center shadow-md shadow-[#6D28D9]/20 mb-4">
            <FiCompass className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Our Mission</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.mission}</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-7 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300"
        >
          <div className="w-11 h-11 rounded-2xl bg-codivox-gradient flex items-center justify-center shadow-md shadow-[#6D28D9]/20 mb-4">
            <FiEye className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Our Vision</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.vision}</p>
        </div>
      </div>
    </section>
  );
}
