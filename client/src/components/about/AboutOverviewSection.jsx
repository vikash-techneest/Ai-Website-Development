import { ABOUT_DATA } from '../../data/companyData';

export function AboutOverviewSection() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div
          data-aos="fade-up"
          className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-8 border border-slate-200/70"
        >
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Who We Are</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.whoWeAre}</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-8 border border-slate-200/70"
        >
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">What We Do</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{ABOUT_DATA.whatWeDo}</p>
        </div>
      </div>
    </section>
  );
}
