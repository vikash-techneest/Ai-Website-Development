import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { PORTFOLIO_PROJECTS } from '../../data/resourcesData';
import { PORTFOLIO_IMAGES } from '../../data/mediaMap';
import { SectionHeading } from '../SectionHeading';

export function FeaturedWorkSection() {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-5">
          <SectionHeading
            eyebrow="Featured Work"
            heading={HOME_DATA.featuredWork.heading}
            description={HOME_DATA.featuredWork.content}
            align="left"
          />
          <Link
            to="/portfolio"
            data-aos="fade-up"
            className="shrink-0 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-200 bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#F8F7FF] transition-all self-start md:self-auto"
          >
            {HOME_DATA.featuredWork.buttonLabel}
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.slug}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className={`group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] hover:border-[#7C3AED]/45 transition-all duration-300 flex flex-col justify-between ${
                idx === featuredProjects.length - 1 && featuredProjects.length % 2 === 1
                  ? 'sm:col-span-2 md:col-span-1'
                  : ''
              }`}
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#FAF8FF] border-b border-slate-100">
                  <img
                    src={PORTFOLIO_IMAGES[project.slug] || '/images/portfolio-showcase.jpg'}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/55 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 backdrop-blur-sm text-[#6D28D9] shadow-sm">
                    {project.category}
                  </span>
                  <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white bg-[#0B0F19]/80 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                    {project.status}
                  </span>
                </div>
                <div className="p-4 sm:p-5 lg:p-6">
                  <h3 className="text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
              <div className="px-4 sm:px-5 lg:px-6 py-3.5 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70">
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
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
