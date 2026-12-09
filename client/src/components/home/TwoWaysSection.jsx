import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiPackage } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

const CARD_IMAGES = ['/images/service-development.jpg', '/images/twoways-products.jpg'];

export function TwoWaysSection() {
  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <SectionHeading heading={HOME_DATA.twoWays.heading} />

        <div className="mt-4 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
          {HOME_DATA.twoWays.cards.map((card, idx) => {
            const Icon = idx === 0 ? FiCode : FiPackage;
            return (
              <div
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group relative rounded-2xl bg-white overflow-hidden border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-[0_14px_32px_-12px_rgba(109,40,217,0.2)] hover:border-[#7C3AED]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 sm:h-42 overflow-hidden bg-[#FAF8FF]">
                    <img
                      src={CARD_IMAGES[idx]}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent" />
                    <span className="absolute top-2.5 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 backdrop-blur-sm text-[#6D28D9] shadow-sm">
                      {card.tag}
                    </span>
                    <div className="absolute bottom-2.5 left-3.5 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-lg">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-5">
                    <h3 className="text-base sm:text-xl font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.content}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 sm:px-5 pb-3.5 sm:pb-4 pt-2.5 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70">
                  <Link
                    to={card.path}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#6D28D9] group-hover:gap-3 transition-all"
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
