import { FiUsers, FiLayers, FiMessageCircle } from 'react-icons/fi';
import { TEAM_DATA } from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { SectionHeading } from '../components/SectionHeading';

export function TeamPage() {
  return (
    <div>
      <PageHero
        eyebrow={TEAM_DATA.eyebrow}
        heading={TEAM_DATA.heading}
        description={TEAM_DATA.description}
        breadcrumbs={[{ label: 'Company' }, { label: 'Our Team' }]}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div data-aos="fade-up" className="rounded-2xl bg-[#F8F7FF] p-5 sm:p-7 border border-slate-200/70">
            <FiUsers className="w-7 h-7 text-[#6D28D9] mb-4" />
            <h2 className="text-xl font-bold text-[#0B0F19]">Our Team</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {TEAM_DATA.ourTeam}
            </p>
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="rounded-2xl bg-[#F8F7FF] p-5 sm:p-7 border border-slate-200/70"
          >
            <FiMessageCircle className="w-7 h-7 text-[#6D28D9] mb-4" />
            <h2 className="text-xl font-bold text-[#0B0F19]">How We Work Together</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {TEAM_DATA.howWeWork}
            </p>
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="160"
            className="rounded-2xl bg-[#F8F7FF] p-5 sm:p-7 border border-slate-200/70"
          >
            <FiLayers className="w-7 h-7 text-[#6D28D9] mb-4" />
            <h2 className="text-xl font-bold text-[#0B0F19]">Work With Us</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {TEAM_DATA.workWithUs}
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-[#F8F7FF]">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <SectionHeading eyebrow="Capabilities" heading="Core Disciplines" />
          <div className="mt-7 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TEAM_DATA.disciplines.map((d, idx) => (
              <div
                key={d.title}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="rounded-2xl bg-white p-6 border border-slate-200/80"
              >
                <h3 className="text-lg font-bold text-[#0B0F19]">{d.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Our Team?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Explore Careers"
        primaryPath="/careers"
      />
    </div>
  );
}
