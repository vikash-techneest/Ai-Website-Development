import { FiCheckCircle, FiShield } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function WhyCodivoxSection() {
  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <div className="lg:col-span-5 space-y-3.5" data-aos="fade-up">
            <SectionHeading
              eyebrow="Why Codivox"
              heading={HOME_DATA.whyCodivox.heading}
              align="left"
            />
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm">
              <img
                src="/images/home-why-codivox.jpg"
                alt="Codivox business-first software architecture"
                className="w-full aspect-video object-cover rounded-xl"
              />
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 font-medium">
              <FiShield className="w-4 h-4 sm:w-5 sm:h-5 text-[#6D28D9] shrink-0" />
              <span>Focused on clarity, dependable delivery and long-term partnership.</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {HOME_DATA.whyCodivox.points.map((pt, idx) => (
              <div
                key={pt.title}
                data-aos="fade-up"
                data-aos-delay={idx * 55}
                className={`group relative overflow-hidden rounded-2xl bg-white p-4 sm:p-5 lg:p-6 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_14px_30px_-12px_rgba(109,40,217,0.2)] transition-all ${
                  idx === 4 ? 'sm:col-span-2 bg-gradient-to-r from-white via-white to-[#FAF8FF]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <FiCheckCircle className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                      {pt.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
