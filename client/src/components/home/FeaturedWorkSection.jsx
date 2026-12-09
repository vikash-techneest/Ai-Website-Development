import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { PORTFOLIO_PROJECTS } from '../../data/resourcesData';
import { SectionHeading } from '../SectionHeading';

export function FeaturedWorkSection() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <SectionHeading
            eyebrow="Featured Work"
            heading={HOME_DATA.featuredWork.heading}
            description={HOME_DATA.featuredWork.content}
            align="left"
          />
          <Link
            to="/portfolio"
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#F8F7FF] transition-all self-start md:self-auto"
          >
            {HOME_DATA.featuredWork.buttonLabel}
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <div
              key={project.slug}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-gradient-to-br from-[#F8F7FF] via-[#EEF2FF] to-[#E0F2FE] flex flex-col items-center justify-center p-6 border-b border-slate-100">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white text-[#6D28D9] shadow-sm">
                    {project.category}
                  </span>
                  <p className="mt-3 text-xs text-slate-500 text-center">
                    {project.status}
                  </p>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0B0F19]">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:gap-2.5 transition-all"
                >
                  View Case Study <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
