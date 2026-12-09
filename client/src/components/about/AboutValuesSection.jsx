import { FiCheckCircle } from 'react-icons/fi';
import { ABOUT_DATA } from '../../data/companyData';
import { SectionHeading } from '../SectionHeading';

export function AboutValuesSection() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <SectionHeading eyebrow="Principles" heading="Our Values" />
        <div className="mt-7 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ABOUT_DATA.values.map((val, idx) => (
            <div
              key={val.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="rounded-2xl border border-slate-200 p-6 hover:border-[#7C3AED]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="w-5 h-5 text-[#6D28D9]" />
                <h3 className="text-lg font-bold text-[#0B0F19]">{val.title}</h3>
              </div>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
