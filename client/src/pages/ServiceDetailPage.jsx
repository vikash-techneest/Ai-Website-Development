import { useParams, Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { SERVICES_DATA } from '../data/servicesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { getServiceIcon } from '../data/iconMap';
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
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                className="rounded-2xl border border-slate-200/80 bg-[#F8F7FF]/50 p-4 sm:p-6 hover:bg-white hover:border-[#7C3AED]/40 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-md shadow-[#6D28D9]/20">
                    {idx === 0 ? <ServiceIcon className="w-5 h-5" /> : <FiCheckCircle className="w-5 h-5" />}
                  </div>
                  <span className="text-xs font-bold text-slate-400">0{idx + 1}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B0F19]">{cap.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          <div
            data-aos="fade-up"
            className="mt-12 rounded-3xl bg-[#0B0F19] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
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
