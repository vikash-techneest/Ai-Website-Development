import { Link } from 'react-router-dom';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getIndustryIcon } from '../../data/iconMap';

export function IndustriesSection() {
  return (
    <section className="py-8 sm:py-14 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <SectionHeading
          eyebrow="Industries"
          heading={HOME_DATA.industriesSection.heading}
          description={HOME_DATA.industriesSection.content}
        />

        <div className="mt-7 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
          {HOME_DATA.industriesSection.items.map((industry, idx) => {
            const Icon = getIndustryIcon(industry);
            return (
              <Link
                key={industry}
                to="/industries"
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 60}
                className="group rounded-2xl bg-white p-4 sm:p-6 border border-slate-200/80 hover:border-[#7C3AED]/40 hover:shadow-md transition-all text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#7C3AED]/10 text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 text-sm sm:text-base font-bold text-[#0B0F19]">
                  {industry}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
