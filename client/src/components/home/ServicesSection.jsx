import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getServiceIcon } from '../../data/iconMap';
import { SERVICE_IMAGES } from '../../data/mediaMap';

export function ServicesSection() {
  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          heading={HOME_DATA.servicesSection.heading}
          description={HOME_DATA.servicesSection.content}
        />

        <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {HOME_DATA.servicesSection.items.map((service, idx) => {
            const Icon = getServiceIcon(service.slug);
            const imgSrc = SERVICE_IMAGES[service.slug] || '/images/service-development.jpg';
            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 55}
                className={`group flex items-center gap-3 sm:gap-3.5 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-[#FAF8FF]/80 via-white to-white p-2.5 sm:p-3 hover:-translate-y-0.5 hover:bg-white hover:border-[#7C3AED]/45 hover:shadow-[0_12px_28px_-12px_rgba(109,40,217,0.2)] transition-all duration-300 ${
                  idx === 8 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative w-20 h-18 sm:w-24 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-white border border-slate-200/70">
                  <img
                    src={imgSrc}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-1 right-1 w-6 h-6 rounded-lg bg-white/95 backdrop-blur-sm text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shadow-sm transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0 pr-1">
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9]">
                    Explore Service <FiArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
