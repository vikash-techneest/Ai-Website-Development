import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';
import { getSolutionIcon } from '../../data/iconMap';

export function SolutionsSection() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <SectionHeading
          eyebrow="Solutions"
          heading={HOME_DATA.solutionsSection.heading}
          description={HOME_DATA.solutionsSection.content}
        />

        <div className="mt-7 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {HOME_DATA.solutionsSection.cards.map((sol, idx) => {
            const Icon = getSolutionIcon(sol.slug);
            return (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                className="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 hover:border-[#7C3AED]/40 hover:shadow-lg hover:shadow-[#7C3AED]/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#F8F7FF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {sol.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D28D9]">
                  Explore Solution
                  <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
