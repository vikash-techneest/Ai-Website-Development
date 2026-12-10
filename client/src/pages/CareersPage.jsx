import { FiAward, FiBriefcase, FiHeart, FiSend } from 'react-icons/fi';
import { CAREERS_DATA } from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

export function CareersPage() {
  return (
    <div>
      <PageHero
        eyebrow={CAREERS_DATA.eyebrow}
        heading={CAREERS_DATA.heading}
        description={CAREERS_DATA.description}
        breadcrumbs={[{ label: 'Company' }, { label: 'Careers' }]}
        image="/images/hero-careers.jpg"
        imageAlt="Careers at Codivox workspace"
      />

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div data-aos="fade-up" className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-4 shadow-md shadow-[#6D28D9]/20">
              <FiAward className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Why Work With Us</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{CAREERS_DATA.whyWorkWithUs}</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100" className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-4 shadow-md shadow-[#6D28D9]/20">
              <FiHeart className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Our Work Culture</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{CAREERS_DATA.workCulture}</p>
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10 bg-[#F8F7FF]">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center mb-4">
              <FiBriefcase className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Open Positions</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{CAREERS_DATA.openPositionsNote}</p>
            <div className="mt-4 rounded-2xl bg-[#F8F7FF] border border-dashed border-[#7C3AED]/30 p-4 text-sm font-medium text-[#6D28D9]">
              Current vacancies: {CAREERS_DATA.openPositionsPlaceholder}
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center mb-4">
              <FiSend className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Apply to Codivox</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{CAREERS_DATA.applyInfo}</p>
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Careers?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Apply Now"
        primaryPath="/contact"
      />
    </div>
  );
}
