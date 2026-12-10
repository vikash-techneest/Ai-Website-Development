import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SERVICES_DATA } from '../../data/servicesData';
import { SectionHeading } from '../SectionHeading';
import { getServiceIcon } from '../../data/iconMap';
import { SERVICE_IMAGES } from '../../data/mediaMap';

export function ServicesSection() {
  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow="Services"
          heading={HOME_DATA.servicesSection.heading}
          description={HOME_DATA.servicesSection.content}
        />

        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {HOME_DATA.servicesSection.items.map((service, idx) => {
            const Icon = getServiceIcon(service.slug);
            const imgSrc = SERVICE_IMAGES[service.slug] || '/images/service-development.jpg';
            const serviceMeta = SERVICES_DATA[service.slug];
            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 55}
                className={`group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] transition-all duration-300 ${
                  idx === 8 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-[#FAF8FF]">
                    <img
                      src={imgSrc}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/60 via-[#0B0F19]/10 to-transparent" />
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/90 text-[#0B0F19] backdrop-blur-sm">
                      0{idx + 1}
                    </span>
                    <div className="absolute bottom-3 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shadow-md transition-colors">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 lg:p-6">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    {serviceMeta?.description && (
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {serviceMeta.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-4 sm:px-5 lg:px-6 py-3.5 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#6D28D9]">
                    Explore Service <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
