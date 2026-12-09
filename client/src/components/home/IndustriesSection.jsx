import { Link } from 'react-router-dom';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getIndustryIcon } from '../../data/iconMap';
import { INDUSTRY_IMAGES } from '../../data/mediaMap';

export function IndustriesSection() {
  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <SectionHeading
          eyebrow="Industries"
          heading={HOME_DATA.industriesSection.heading}
          description={HOME_DATA.industriesSection.content}
        />

        <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
          {HOME_DATA.industriesSection.items.map((industry, idx) => {
            const Icon = getIndustryIcon(industry);
            const imgSrc = INDUSTRY_IMAGES[industry] || '/images/portfolio-showcase.jpg';
            return (
              <Link
                key={industry}
                to="/industries"
                data-aos="zoom-in-up"
                data-aos-delay={(idx % 4) * 45}
                className="group rounded-2xl bg-white overflow-hidden border border-slate-200/80 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_12px_28px_-12px_rgba(109,40,217,0.2)] transition-all duration-300 flex flex-col"
              >
                <div className="relative h-22 sm:h-26 overflow-hidden bg-[#FAF8FF]">
                  <img
                    src={imgSrc}
                    alt={industry}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/95 backdrop-blur-sm text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shadow-sm transition-colors">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <div className="p-2.5 sm:p-3.5 text-left">
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors leading-snug">
                    {industry}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
