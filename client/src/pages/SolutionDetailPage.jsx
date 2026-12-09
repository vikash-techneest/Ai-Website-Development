import { useParams, Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { SOLUTIONS_DATA } from '../data/solutionsData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { getSolutionIcon } from '../data/iconMap';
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
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {solution.sections.map((sec, idx) => (
              <div
                key={sec.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                className="rounded-2xl border border-slate-200/80 bg-[#F8F7FF]/50 p-4 sm:p-6 hover:bg-white hover:border-[#7C3AED]/40 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-md shadow-[#6D28D9]/20">
                    {idx === 0 ? <HeroIcon className="w-5 h-5" /> : <FiCheckCircle className="w-5 h-5" />}
                  </div>
                  <span className="text-xs font-bold text-slate-400">0{idx + 1}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B0F19]">{sec.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {sec.description}
                </p>
              </div>
            ))}
          </div>

          <div
            data-aos="fade-up"
            className="mt-12 rounded-3xl bg-[#F8F7FF] border border-slate-200/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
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
