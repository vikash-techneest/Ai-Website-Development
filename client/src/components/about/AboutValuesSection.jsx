import { FiCheckCircle } from 'react-icons/fi';
import { ABOUT_DATA } from '../../data/companyData';
import { SectionHeading } from '../SectionHeading';

export function AboutValuesSection() {
  return (
    <section className="py-6 sm:py-9 bg-white">
      <div className="site-container">
        <SectionHeading eyebrow="Principles" heading="Our Values" />
        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ABOUT_DATA.values.map((val, idx) => (
            <div
              key={val.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
              className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#FAF8FF]/70 via-white to-white p-5 sm:p-6 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2.5 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <FiCheckCircle className="w-4.5 h-4.5" />
                </div>
                <span className="text-xs font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                {val.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
