import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { INDUSTRIES_DATA } from '../data/resourcesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { getIndustryIcon } from '../data/iconMap';
import { INDUSTRY_IMAGES } from '../data/mediaMap';

export function IndustriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="INDUSTRIES WE SERVE"
        heading="Technology for the Businesses Shaping Tomorrow."
        description="Different industries face different challenges. Codivox helps organisations create digital products and workflows shaped around their customers, teams and operations."
        breadcrumbs={[{ label: 'Industries' }]}
        image="/images/hero-industries.jpg"
        imageAlt="Industries served by Codivox"
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {INDUSTRIES_DATA.map((ind, idx) => {
              const Icon = getIndustryIcon(ind.title);
              const imgSrc = INDUSTRY_IMAGES[ind.title] || '/images/portfolio-showcase.jpg';
              return (
                <div
                  key={ind.title}
                  data-aos="zoom-in-up"
                  data-aos-delay={(idx % 4) * 60}
                  className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_36px_-14px_rgba(109,40,217,0.22)] transition-all duration-300"
                >
                  <div>
                    <div className="relative h-44 sm:h-48 overflow-hidden bg-[#FAF8FF]">
                      <img
                        src={imgSrc}
                        alt={ind.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/55 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3.5 w-10 h-10 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-md ring-2 ring-white/20">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h2 className="text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{ind.title}</h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{ind.description}</p>
                    </div>
                  </div>
                  <div className="px-4 sm:px-5 py-3.5 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70">
                    <Link
                      to={ind.relatedPath}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                    >
                      Explore Solution <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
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
