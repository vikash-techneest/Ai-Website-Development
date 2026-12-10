import { useParams, Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { SERVICES_DATA } from '../data/servicesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { getServiceIcon } from '../data/iconMap';
import { SERVICE_IMAGES } from '../data/mediaMap';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES_DATA[slug];

  if (!service) {
    return <NotFoundPage />;
  }

  const ServiceIcon = getServiceIcon(slug);

  return (
    <div>
      <PageHero
        eyebrow={service.eyebrow}
        heading={service.heading}
        description={service.description}
        breadcrumbs={[{ label: 'Services' }, { label: service.eyebrow }]}
        primaryBtn={{ label: service.finalCta.ctaLabel, path: '/start-a-project' }}
        secondaryBtn={{ label: 'Contact Team', path: '/contact' }}
        image={SERVICE_IMAGES[slug] || '/images/service-development.jpg'}
        imageAlt={service.eyebrow}
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#FAF8FF]/70 via-white to-white p-5 sm:p-6 hover:-translate-y-1.5 hover:bg-white hover:border-[#7C3AED]/45 hover:shadow-[0_18px_36px_-14px_rgba(109,40,217,0.22)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-md shadow-[#6D28D9]/20">
                      {idx === 0 ? <ServiceIcon className="w-5 h-5" /> : <FiCheckCircle className="w-5 h-5" />}
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">0{idx + 1}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{cap.title}</h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>{service.eyebrow}</span>
                  <span className="h-1.5 w-8 rounded-full bg-[#EFEAFF] group-hover:bg-codivox-gradient transition-colors" />
                </div>
              </div>
            ))}
          </div>

          <div
            data-aos="fade-up"
            className="mt-10 rounded-3xl bg-[#0B0F19] text-white p-6 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-bold">
                Ready to scope your {service.eyebrow.toLowerCase()} requirements?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Tell us about your project timeline, target audience and technical goals.
              </p>
            </div>
            <Link
              to="/start-a-project"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition-all"
            >
              {service.finalCta.ctaLabel}
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA
        heading={service.finalCta.heading}
        description={service.finalCta.description}
        primaryLabel={service.finalCta.ctaLabel}
        primaryPath="/start-a-project"
      />
    </div>
  );
}
