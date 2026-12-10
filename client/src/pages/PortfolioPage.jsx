import AOS from 'aos';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiFolder } from 'react-icons/fi';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/resourcesData';
import { PORTFOLIO_IMAGES } from '../data/mediaMap';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    AOS.refreshHard();
  }, [selectedCategory, activeProject]);

  const handleOpenProject = (project) => {
    setActiveProject(project);
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHero
        eyebrow="PORTFOLIO"
        heading="Our Work. Built Around Real Business Needs."
        description="Explore selected digital projects, products and experiences created by Codivox."
        breadcrumbs={[{ label: 'Resources' }, { label: 'Portfolio' }]}
        image="/images/hero-portfolio.jpg"
        imageAlt="Codivox multi-device portfolio showcase"
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          <div className="w-full overflow-x-auto no-scrollbar" data-aos="fade-up">
            <div className="flex w-max min-w-full flex-nowrap items-center justify-center gap-2 py-0.5">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveProject(null);
                  }}
                  className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-codivox-gradient text-white shadow-md shadow-[#6D28D9]/20'
                      : 'bg-[#F8F7FF] text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.slug}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 80}
                  className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] transition-all duration-300"
                >
                  <div>
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-[#FAF8FF] border-b border-slate-100">
                      <img
                        src={PORTFOLIO_IMAGES[project.slug] || '/images/portfolio-showcase.jpg'}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#6D28D9] shadow-sm">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        {project.status}
                      </span>
                      <h2 className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{project.title}</h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{project.shortDescription}</p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      className="text-sm font-bold text-[#6D28D9] hover:underline cursor-pointer"
                    >
                      Project Details
                    </button>
                    <Link
                      to="/case-studies"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#6D28D9]"
                    >
                      View Case Study <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl bg-[#F8F7FF] border border-dashed border-[#7C3AED]/30 p-10 text-center max-w-xl mx-auto">
              <FiFolder className="w-8 h-8 text-[#6D28D9] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#0B0F19]">
                Approved Projects Coming Soon in {selectedCategory}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Only approved projects, screenshots and client details are published publicly.
              </p>
            </div>
          )}

          {activeProject && (
            <div ref={detailsRef} className="mt-8 rounded-3xl bg-[#F8F7FF] border border-[#7C3AED]/25 p-5 sm:p-9 scroll-mt-24">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                    {activeProject.category}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0B0F19] mt-1">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="text-sm font-semibold text-slate-600 hover:text-[#0B0F19] cursor-pointer"
                >
                  Close Details
                </button>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-slate-700">
                <div>
                  <h4 className="font-bold text-[#0B0F19]">Project Overview</h4>
                  <p className="mt-1 leading-relaxed">{activeProject.overview}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B0F19]">Client / Business Context</h4>
                  <p className="mt-1 leading-relaxed">{activeProject.clientContext}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B0F19]">Challenge</h4>
                  <p className="mt-1 leading-relaxed">{activeProject.challenge}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B0F19]">Work Delivered &amp; Outcome</h4>
                  <p className="mt-1 leading-relaxed">
                    {activeProject.workDelivered} — {activeProject.outcome}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Portfolio?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Start a Similar Project"
        primaryPath="/start-a-project"
      />
    </div>
  );
}
