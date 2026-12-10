import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getIndustryIcon } from '../../data/iconMap';
import { INDUSTRY_IMAGES } from '../../data/mediaMap';

export function IndustriesSection() {
  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF]">
      <div className="site-container">
        <SectionHeading
          eyebrow="Industries"
          heading={HOME_DATA.industriesSection.heading}
          description={HOME_DATA.industriesSection.content}
        />

        <div className="mt-5 sm:mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {HOME_DATA.industriesSection.items.map((industry, idx) => {
            const Icon = getIndustryIcon(industry);
            const imgSrc = INDUSTRY_IMAGES[industry] || '/images/portfolio-showcase.jpg';
            return (
              <Link
                key={industry}
                to="/industries"
                data-aos="zoom-in-up"
                data-aos-delay={(idx % 4) * 45}
                className="group rounded-2xl sm:rounded-3xl bg-white overflow-hidden border border-slate-200/80 hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_36px_-14px_rgba(109,40,217,0.22)] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-36 sm:h-44 overflow-hidden bg-[#FAF8FF]">
                  <img
                    src={imgSrc}
                    alt={industry}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/65 via-[#0B0F19]/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/95 backdrop-blur-sm text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shadow-md transition-colors">
                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                </div>
                <div className="p-3.5 sm:p-4 lg:p-5 flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm lg:text-base font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors leading-snug">
                    {industry}
                  </h3>
                  <FiArrowRight className="w-3.5 h-3.5 shrink-0 text-[#6D28D9] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
