import { Link } from 'react-router-dom';
import { FaCirclePlay } from 'react-icons/fa6';
import {
  FiArrowRight,
  FiCode,
  FiGrid,
  FiStar,
  FiUsers,
} from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { HeroBackground } from '../HeroBackground';
import { HeroDeviceVisual } from './HeroDeviceVisual';

const STAT_ICONS = {
  code: FiCode,
  users: FiUsers,
  star: FiStar,
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8FF] via-white to-[#F5F2FF] py-4 sm:py-6 lg:py-7 lg:min-h-[calc(100vh-84px)] lg:max-h-[760px] flex items-center border-b border-slate-100/80">
      <HeroBackground />

      <div className="relative mx-auto w-full max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-5">
          <div className="lg:col-span-6 text-left">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-[#EFEAFF] text-[#0B0F19] border border-[#7C3AED]/15 shadow-xs">
              <FiGrid className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
              {HOME_DATA.hero.eyebrow}
            </span>

            <h1 className="mt-2.5 sm:mt-4 text-[24px] min-[360px]:text-[28px] min-[400px]:text-[31px] sm:text-[44px] lg:text-[46px] xl:text-[52px] font-extrabold tracking-tight text-[#0B0F19] leading-[1.08]">
              {HOME_DATA.hero.headingLine1}
              <br />
              {HOME_DATA.hero.headingLine2}
              <br />
              <span className="min-[360px]:whitespace-nowrap">
                {HOME_DATA.hero.headingPrefix}{' '}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#5B21B6] to-[#7C3AED] bg-clip-text text-transparent">
                  {HOME_DATA.hero.headingHighlight}
                </span>
              </span>
            </h1>

            <p className="mt-2.5 sm:mt-3.5 text-[13px] sm:text-base text-slate-600 leading-relaxed max-w-[490px]">
              {HOME_DATA.hero.description}
            </p>

            <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 max-w-md sm:max-w-none">
              <Link
                to={HOME_DATA.hero.primaryBtn.path}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-3.5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-[15px] font-semibold text-white shadow-lg shadow-[#6D28D9]/30 hover:opacity-95 hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                {HOME_DATA.hero.primaryBtn.label}
                <FiArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                to={HOME_DATA.hero.secondaryBtn.path}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-slate-300/90 bg-white px-3.5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-[15px] font-semibold text-[#0B0F19] hover:border-[#7C3AED]/50 hover:bg-[#FAF8FF] transition-all shadow-xs whitespace-nowrap"
              >
                <FaCirclePlay className="w-4 h-4 text-[#6D28D9] shrink-0" />
                {HOME_DATA.hero.secondaryBtn.label}
              </Link>
            </div>

            <div className="mt-4 sm:mt-7 grid grid-cols-3 gap-2 sm:gap-5 max-w-[500px]">
              {HOME_DATA.hero.stats.map((stat) => {
                const StatIcon = STAT_ICONS[stat.icon] || FiCode;
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-2.5 rounded-xl bg-white/90 sm:bg-white/75 backdrop-blur-xs border border-slate-200/70 p-2 sm:p-2.5 shadow-xs"
                  >
                    <StatIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#6D28D9] shrink-0 sm:mt-0.5" />
                    <div>
                      <div className="font-display text-sm sm:text-xl font-extrabold text-[#0B0F19] leading-none">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-[11px] text-slate-600 font-medium leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroDeviceVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
