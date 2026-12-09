import { Link } from 'react-router-dom';
import { FiArrowRight, FiFileText } from 'react-icons/fi';
import { CASE_STUDIES_LIST } from '../data/resourcesData';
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
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          {CASE_STUDIES_LIST.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CASE_STUDIES_LIST.map((cs, idx) => (
                <div
                  key={cs.slug}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="h-44 bg-gradient-to-br from-[#0B0F19] via-[#1E1B4B] to-[#0F172A] p-6 flex flex-col justify-between text-white">
                      <span className="self-start px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-cyan-300">
                        {cs.industry} • {cs.solutionCategory}
                      </span>
                      <span className="text-xs text-slate-300">{cs.status}</span>
                    </div>
                    <div className="p-6">
                      <h2 className="text-xl font-bold text-[#0B0F19]">{cs.title}</h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{cs.summary}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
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

          <div className="mt-12 rounded-2xl bg-[#F8F7FF] p-6 text-center text-sm text-slate-600">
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
