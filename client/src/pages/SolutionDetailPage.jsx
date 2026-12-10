import { useParams, Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { SOLUTIONS_DATA } from '../data/solutionsData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { getSolutionIcon } from '../data/iconMap';
import { SOLUTION_IMAGES } from '../data/mediaMap';
import { NotFoundPage } from './NotFoundPage';

export function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = SOLUTIONS_DATA[slug];

  if (!solution) {
    return <NotFoundPage />;
  }

  const HeroIcon = getSolutionIcon(slug);

  return (
    <div>
      <PageHero
        eyebrow={solution.eyebrow}
        heading={solution.heading}
        description={solution.description}
        breadcrumbs={[{ label: 'Solutions' }, { label: solution.eyebrow }]}
        primaryBtn={{ label: solution.finalCta.ctaLabel, path: solution.finalCta.ctaPath }}
        secondaryBtn={{ label: 'Explore Services', path: '/services/web-development' }}
        image={SOLUTION_IMAGES[slug] || '/images/solution-software.jpg'}
        imageAlt={solution.eyebrow}
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {solution.sections.map((sec, idx) => (
              <div
                key={sec.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#FAF8FF]/70 via-white to-white p-5 sm:p-6 hover:-translate-y-1.5 hover:bg-white hover:border-[#7C3AED]/45 hover:shadow-[0_18px_36px_-14px_rgba(109,40,217,0.22)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-md shadow-[#6D28D9]/20">
                      {idx === 0 ? <HeroIcon className="w-5 h-5" /> : <FiCheckCircle className="w-5 h-5" />}
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">0{idx + 1}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{sec.title}</h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {sec.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>{solution.eyebrow}</span>
                  <span className="h-1.5 w-8 rounded-full bg-[#EFEAFF] group-hover:bg-codivox-gradient transition-colors" />
                </div>
              </div>
            ))}
          </div>

          <div
            data-aos="fade-up"
            className="mt-10 rounded-3xl bg-[#F8F7FF] border border-slate-200/70 p-5 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-lg font-bold text-[#0B0F19]">
                Looking for a custom scope or third-party integration?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Share your operating model and service area so our team can plan the right architecture.
              </p>
            </div>
            <Link
              to="/start-a-project"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/20 hover:opacity-95 transition-all"
            >
              Start a Project
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA
        heading={solution.finalCta.heading}
        description={solution.finalCta.description}
        primaryLabel={solution.finalCta.ctaLabel}
        primaryPath={solution.finalCta.ctaPath}
      />
    </div>
  );
}
