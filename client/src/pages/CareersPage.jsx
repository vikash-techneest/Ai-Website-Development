import { FiBriefcase, FiHeart, FiAward } from 'react-icons/fi';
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
        image="/images/home-trust.jpg"
        imageAlt="Careers at Codivox workspace"
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-8 border border-slate-200/70">
            <FiAward className="w-7 h-7 text-[#6D28D9] mb-4" />
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Why Work With Us</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{CAREERS_DATA.whyWorkWithUs}</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100" className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-8 border border-slate-200/70">
            <FiHeart className="w-7 h-7 text-[#6D28D9] mb-4" />
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Our Work Culture</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{CAREERS_DATA.workCulture}</p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-[#F8F7FF]">
        <div className="mx-auto max-w-4xl px-3 sm:px-5 lg:px-6 space-y-5 sm:space-y-6">
          <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-8 border border-slate-200/80">
            <div className="flex items-center gap-3 mb-4">
              <FiBriefcase className="w-6 h-6 text-[#6D28D9]" />
              <h2 className="text-2xl font-extrabold text-[#0B0F19]">Open Positions</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">{CAREERS_DATA.openPositionsNote}</p>
            <div className="mt-5 rounded-2xl bg-[#F8F7FF] border border-dashed border-[#7C3AED]/30 p-5 text-sm font-medium text-[#6D28D9]">
              Current vacancies: {CAREERS_DATA.openPositionsPlaceholder}
            </div>
          </div>

          <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-8 border border-slate-200/80">
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Apply to Codivox</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{CAREERS_DATA.applyInfo}</p>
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
