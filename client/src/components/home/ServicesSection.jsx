import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getServiceIcon } from '../../data/iconMap';

export function ServicesSection() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <SectionHeading
          eyebrow="Services"
          heading={HOME_DATA.servicesSection.heading}
          description={HOME_DATA.servicesSection.content}
        />

        <div className="mt-7 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {HOME_DATA.servicesSection.items.map((service, idx) => {
            const Icon = getServiceIcon(service.slug);
            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-[#F8F7FF]/60 p-4 sm:p-5 hover:bg-white hover:border-[#7C3AED]/40 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white text-[#6D28D9] shadow-sm border border-slate-100 flex items-center justify-center group-hover:bg-codivox-gradient group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                    {service.title}
                  </h3>
                </div>
                <FiArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#6D28D9] group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
