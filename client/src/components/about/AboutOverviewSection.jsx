import { ABOUT_DATA } from '../../data/companyData';

export function AboutOverviewSection() {
  return (
    <section className="py-6 sm:py-9 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-gradient-to-br from-[#FAF8FF] to-white p-4 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
        >
          <h2 className="text-xl font-extrabold text-[#0B0F19]">Who We Are</h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.whoWeAre}</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="rounded-2xl bg-gradient-to-br from-[#FAF8FF] to-white p-4 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
        >
          <h2 className="text-xl font-extrabold text-[#0B0F19]">What We Do</h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.whatWeDo}</p>
        </div>
      </div>
    </section>
  );
}
