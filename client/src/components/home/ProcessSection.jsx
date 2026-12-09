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
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <SectionHeading eyebrow="Our Process" heading={HOME_DATA.process.heading} />

        <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {HOME_DATA.process.steps.map((item, idx) => {
            const StepIcon = STEP_ICONS[idx] || FiCode;
            return (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="group relative rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#FAF8FF] via-white to-white p-3.5 sm:p-5 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_12px_28px_-12px_rgba(109,40,217,0.2)] transition-all duration-300 overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-extrabold bg-codivox-gradient text-white shadow-sm">
                    {item.step}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center transition-colors">
                    <StepIcon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="mt-3 text-base sm:text-lg font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
