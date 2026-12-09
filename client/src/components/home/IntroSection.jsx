import { FiCheckCircle } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';

export function IntroSection() {
  return (
    <section className="py-5 sm:py-8 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-[#F4F2FF] border border-slate-200/80 p-3.5 sm:p-5 lg:p-7 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="md:col-span-5" data-aos="fade-up" data-aos-delay="50">
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200/70 bg-white p-1.5 shadow-sm">
              <img
                src="/images/home-intro.jpg"
                alt="Codivox engineering and product team collaborating"
                className="w-full aspect-video object-cover rounded-lg sm:rounded-xl"
              />
            </div>
          </div>

          <div className="md:col-span-7" data-aos="fade-up" data-aos-delay="70">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#EFEAFF] text-[#6D28D9] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-codivox-gradient" />
              About Codivox
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B0F19] tracking-tight leading-tight">
              {HOME_DATA.intro.heading}
            </h2>
            <p className="mt-2 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
              {HOME_DATA.intro.content}
            </p>
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-semibold text-[#0B0F19]">
              <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 border border-slate-200/80 shadow-xs">
                <FiCheckCircle className="w-4 h-4 text-[#6D28D9] shrink-0" />
                <span>Custom Digital Platforms</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 border border-slate-200/80 shadow-xs">
                <FiCheckCircle className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <span>Ready-Made Software</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
