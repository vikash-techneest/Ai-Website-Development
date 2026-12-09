import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getSolutionIcon } from '../../data/iconMap';
import { SOLUTION_IMAGES } from '../../data/mediaMap';

export function SolutionsSection() {
  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <SectionHeading
          eyebrow="Solutions"
          heading={HOME_DATA.solutionsSection.heading}
          description={HOME_DATA.solutionsSection.content}
        />

        <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {HOME_DATA.solutionsSection.cards.map((sol, idx) => {
            const Icon = getSolutionIcon(sol.slug);
            const imgSrc = SOLUTION_IMAGES[sol.slug] || '/images/solution-software.jpg';
            return (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 55}
                className={`group relative rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-[#FAF8FF]/60 overflow-hidden hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_14px_32px_-12px_rgba(109,40,217,0.2)] transition-all duration-300 flex flex-col justify-between ${
                  idx === 8 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="relative h-32 sm:h-36 overflow-hidden bg-[#F8F7FF]">
                    <img
                      src={imgSrc}
                      alt={sol.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/40 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shadow-md transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-3.5 sm:p-4 lg:p-5">
                    <h3 className="text-base sm:text-lg font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {sol.description}
                    </p>
                  </div>
                </div>
                <div className="px-3.5 sm:px-4 lg:px-5 pb-3.5 sm:pb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9]">
                    Explore Solution
                    <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
