import { useParams, Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import { CASE_STUDIES_LIST } from '../data/resourcesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const cs = CASE_STUDIES_LIST.find((item) => item.slug === slug);

  if (!cs) {
    return <NotFoundPage />;
  }

  return (
    <div>
      <PageHero
        eyebrow={`${cs.industry} • ${cs.solutionCategory}`}
        heading={cs.title}
        description={cs.summary}
        breadcrumbs={[{ label: 'Case Studies', path: '/case-studies' }, { label: cs.title }]}
        image="/images/work-commerce-portal.jpg"
        imageAlt={cs.title}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-4xl px-3 sm:px-5 lg:px-6 space-y-7 sm:space-y-9">
          <div data-aos="fade-up">
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Project Overview</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{cs.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div data-aos="fade-up" className="rounded-2xl bg-[#F8F7FF] p-5 sm:p-6 border border-slate-200/70">
              <h3 className="text-lg font-bold text-[#0B0F19]">Business Challenge</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{cs.challenge}</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="100" className="rounded-2xl bg-[#F8F7FF] p-5 sm:p-6 border border-slate-200/70">
              <h3 className="text-lg font-bold text-[#0B0F19]">Objectives</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {cs.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <FiCheckCircle className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-aos="fade-up">
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Our Approach</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{cs.approach}</p>
          </div>

          <div data-aos="fade-up">
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Solution Delivered</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{cs.solutionDelivered}</p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {cs.keyFeatures.map((feat) => (
                <div key={feat} className="rounded-xl border border-slate-200 p-4 text-sm font-medium text-[#0B0F19]">
                  {feat}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="font-bold text-[#0B0F19]">Technology Used</h3>
              <p className="mt-2 text-sm text-slate-600">{cs.technologyUsed}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="font-bold text-[#0B0F19]">Results</h3>
              <p className="mt-2 text-sm text-slate-600">{cs.results}</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#0B0F19] mb-3">Related Services</h3>
            <div className="flex flex-wrap gap-2">
              {cs.relatedServices.map((srv) => (
                <Link key={srv} to="/services/web-development" className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F8F7FF] text-[#6D28D9] border border-[#7C3AED]/20">
                  {srv}
                </Link>
              ))}
            </div>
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
