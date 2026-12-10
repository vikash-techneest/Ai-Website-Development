import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiPackage } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

const CARD_IMAGES = ['/images/service-development.jpg', '/images/twoways-products.jpg'];

export function TwoWaysSection() {
  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF]">
      <div className="site-container">
        <SectionHeading heading={HOME_DATA.twoWays.heading} />

        <div className="mt-5 sm:mt-7 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {HOME_DATA.twoWays.cards.map((card, idx) => {
            const Icon = idx === 0 ? FiCode : FiPackage;
            return (
              <div
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group relative rounded-3xl bg-white overflow-hidden border border-slate-200/80 shadow-sm hover:-translate-y-1.5 hover:shadow-[0_20px_42px_-16px_rgba(109,40,217,0.24)] hover:border-[#7C3AED]/45 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 sm:h-60 lg:h-64 overflow-hidden bg-[#FAF8FF]">
                    <img
                      src={CARD_IMAGES[idx]}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/65 via-[#0B0F19]/15 to-transparent" />
                    <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 backdrop-blur-sm text-[#6D28D9] shadow-sm">
                      {card.tag}
                    </span>
                    <div className="absolute bottom-3.5 left-4 w-11 h-11 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center shadow-lg ring-2 ring-white/25">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 lg:p-7">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {card.content}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 lg:px-7 py-4 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/80 flex items-center justify-between">
                  <Link
                    to={card.path}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#6D28D9] group-hover:gap-3 transition-all"
                  >
                    {card.buttonLabel}
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
