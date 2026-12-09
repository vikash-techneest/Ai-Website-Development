import { FiCheckCircle } from 'react-icons/fi';
import { ABOUT_DATA } from '../../data/companyData';
import { SectionHeading } from '../SectionHeading';

export function AboutValuesSection() {
  return (
    <section className="py-6 sm:py-9 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <SectionHeading eyebrow="Principles" heading="Our Values" />
        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {ABOUT_DATA.values.map((val, idx) => (
            <div
              key={val.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
              className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#FAF8FF]/60 to-white p-4 sm:p-5 hover:-translate-y-0.5 hover:border-[#7C3AED]/40 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <FiCheckCircle className="w-4 h-4" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0B0F19]">{val.title}</h3>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
