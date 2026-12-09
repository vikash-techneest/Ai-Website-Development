import { FiCheckCircle, FiShield } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function WhyCodivoxSection() {
  return (
    <section className="py-8 sm:py-14 bg-[#F8F7FF]">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <SectionHeading
              eyebrow="Why Codivox"
              heading={HOME_DATA.whyCodivox.heading}
              align="left"
            />
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
              <FiShield className="w-5 h-5 text-[#6D28D9] shrink-0" />
              <span>Focused on clarity, dependable delivery and long-term partnership.</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HOME_DATA.whyCodivox.points.map((pt, idx) => (
              <div
                key={pt.title}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <FiCheckCircle className="w-5 h-5 text-[#6D28D9] shrink-0" />
                  <h3 className="font-bold text-[#0B0F19]">{pt.title}</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600 pl-7">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
