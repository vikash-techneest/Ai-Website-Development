import { FiCheckCircle, FiLayers, FiMessageCircle, FiUsers } from 'react-icons/fi';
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
        image="/images/hero-team.jpg"
        imageAlt="Codivox engineering and design team"
      />

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <div data-aos="fade-up" className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-4 shadow-md shadow-[#6D28D9]/20">
              <FiUsers className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B0F19]">Our Team</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{TEAM_DATA.ourTeam}</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="80" className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-4 shadow-md shadow-[#6D28D9]/20">
              <FiMessageCircle className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B0F19]">How We Work Together</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{TEAM_DATA.howWeWork}</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="160" className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-white p-5 sm:p-7 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300 sm:col-span-2 lg:col-span-1">
            <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-4 shadow-md shadow-[#6D28D9]/20">
              <FiLayers className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B0F19]">Work With Us</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{TEAM_DATA.workWithUs}</p>
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10 bg-[#F8F7FF]">
        <div className="site-container">
          <SectionHeading eyebrow="Capabilities" heading="Core Disciplines" />
          <div className="mt-7 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TEAM_DATA.disciplines.map((d, idx) => (
              <div key={d.title} data-aos="fade-up" data-aos-delay={idx * 70} className="group rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center transition-colors">
                      <FiCheckCircle className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">0{idx + 1}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{d.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d.description}</p>
                </div>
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
