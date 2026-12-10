import { Link } from 'react-router-dom';
import { FiArrowRight, FiFileText } from 'react-icons/fi';
import { CASE_STUDIES_LIST } from '../data/resourcesData';
import { CASE_STUDY_IMAGES } from '../data/mediaMap';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

export function CaseStudiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="CASE STUDIES"
        heading="From Business Challenge to Digital Solution."
        description="Read how a clear understanding of business needs, thoughtful design and software engineering can turn complex requirements into useful digital experiences."
        breadcrumbs={[{ label: 'Resources' }, { label: 'Case Studies' }]}
        image="/images/hero-case-studies.jpg"
        imageAlt="Codivox case study digital platforms"
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          {CASE_STUDIES_LIST.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CASE_STUDIES_LIST.map((cs, idx) => (
                <div
                  key={cs.slug}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] transition-all duration-300"
                >
                  <div>
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-[#FAF8FF]">
                      <img
                        src={CASE_STUDY_IMAGES[cs.slug] || '/images/cs-food-ordering.jpg'}
                        alt={cs.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/55 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#6D28D9] shadow-sm">
                        {cs.industry} • {cs.solutionCategory}
                      </span>
                      <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white bg-[#0B0F19]/80 px-2.5 py-0.5 rounded-full">
                        {cs.status}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{cs.title}</h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{cs.summary}</p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70">
                    <Link
                      to={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                    >
                      Read Case Study <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#F8F7FF] p-10 text-center max-w-xl mx-auto">
              <FiFileText className="w-8 h-8 text-[#6D28D9] mx-auto mb-3" />
              <p className="text-slate-700 font-medium">
                We are preparing more project stories. Contact us to discuss the type of solution
                you are looking for.
              </p>
            </div>
          )}

          <div data-aos="fade-up" className="mt-10 rounded-2xl bg-[#F8F7FF] p-5 sm:p-6 text-center text-sm text-slate-600">
            We are preparing more project stories.{' '}
            <Link to="/contact" className="font-semibold text-[#6D28D9] hover:underline">
              Contact us
            </Link>{' '}
            to discuss the type of solution you are looking for.
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Case Studies?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Discuss Your Project"
        primaryPath="/start-a-project"
      />
    </div>
  );
}
