import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { INDUSTRIES_DATA } from '../data/resourcesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { getIndustryIcon } from '../data/iconMap';

export function IndustriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="INDUSTRIES WE SERVE"
        heading="Technology for the Businesses Shaping Tomorrow."
        description="Different industries face different challenges. Codivox helps organisations create digital products and workflows shaped around their customers, teams and operations."
        breadcrumbs={[{ label: 'Industries' }]}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {INDUSTRIES_DATA.map((ind, idx) => {
              const Icon = getIndustryIcon(ind.title);
              return (
                <div
                  key={ind.title}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 70}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8F7FF]/50 p-6 flex flex-col justify-between hover:bg-white hover:border-[#7C3AED]/40 hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center mb-4 shadow-md shadow-[#6D28D9]/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold text-[#0B0F19]">{ind.title}</h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                  <Link
                    to={ind.relatedPath}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                  >
                    Explore Solution <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Industries We Serve?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Discuss Your Industry"
        primaryPath="/start-a-project"
      />
    </div>
  );
}
