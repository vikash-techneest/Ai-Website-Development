import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function ProcessSection() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <SectionHeading eyebrow="Our Process" heading={HOME_DATA.process.heading} />

        <div className="mt-7 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {HOME_DATA.process.steps.map((item, idx) => (
            <div
              key={item.step}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 hover:border-[#7C3AED]/40 transition-colors"
            >
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-extrabold bg-codivox-gradient text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B0F19]">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
