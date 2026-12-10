import {
  FiCheckSquare,
  FiCode,
  FiCompass,
  FiLifeBuoy,
  FiMap,
  FiPenTool,
} from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

const STEP_ICONS = [FiCompass, FiMap, FiPenTool, FiCode, FiCheckSquare, FiLifeBuoy];

export function ProcessSection() {
  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="site-container">
        <SectionHeading eyebrow="Our Process" heading={HOME_DATA.process.heading} />

        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {HOME_DATA.process.steps.map((item, idx) => {
            const StepIcon = STEP_ICONS[idx] || FiCode;
            return (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="group relative rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#FAF8FF] via-white to-white p-5 sm:p-6 hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_36px_-14px_rgba(109,40,217,0.22)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-extrabold bg-codivox-gradient text-white shadow-sm">
                      Step {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center transition-colors">
                      <StepIcon className="w-4.5 h-4.5" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-base sm:text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                  <span>Phase {item.step}</span>
                  <span className="h-1.5 w-10 rounded-full bg-[#EFEAFF] overflow-hidden">
                    <span className="block h-full w-1/2 group-hover:w-full bg-codivox-gradient transition-all duration-300" />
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
