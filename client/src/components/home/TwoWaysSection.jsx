import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiPackage } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function TwoWaysSection() {
  return (
    <section className="py-8 sm:py-14 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <SectionHeading heading={HOME_DATA.twoWays.heading} />

        <div className="mt-6 sm:mt-9 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {HOME_DATA.twoWays.cards.map((card, idx) => {
            const Icon = idx === 0 ? FiCode : FiPackage;
            return (
              <div
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="group relative rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#7C3AED]/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-13 h-13 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center shadow-md shadow-[#6D28D9]/25">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#7C3AED]/10 text-[#6D28D9]">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B0F19]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{card.content}</p>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-100">
                  <Link
                    to={card.path}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#6D28D9] group-hover:gap-3 transition-all"
                  >
                    {card.buttonLabel}
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
