import { FiCompass, FiEye } from 'react-icons/fi';
import { ABOUT_DATA } from '../../data/companyData';

export function AboutMissionSection() {
  return (
    <section className="py-8 sm:py-14 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-sm">
          <div className="w-11 h-11 rounded-2xl bg-codivox-gradient flex items-center justify-center mb-4">
            <FiCompass className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Our Mission</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.mission}</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-sm"
        >
          <div className="w-11 h-11 rounded-2xl bg-codivox-gradient flex items-center justify-center mb-4">
            <FiEye className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Our Vision</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.vision}</p>
        </div>
      </div>
    </section>
  );
}
