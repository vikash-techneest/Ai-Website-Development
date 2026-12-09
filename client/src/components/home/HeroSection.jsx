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
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8FF] via-white to-[#F7F5FF] pt-4 pb-8 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14">
      <HeroBackground />

      <div className="relative mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 lg:gap-4">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 text-left">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-[13px] font-semibold bg-[#EFEAFF] text-[#0B0F19]">
              <FiGrid className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
              {HOME_DATA.hero.eyebrow}
            </span>

            <h1 className="mt-3.5 sm:mt-5 text-[27px] min-[390px]:text-[30px] sm:text-[46px] lg:text-[48px] xl:text-[56px] font-extrabold tracking-tight text-[#0B0F19] leading-[1.1] sm:leading-[1.08]">
              {HOME_DATA.hero.headingLine1}
              <br />
              {HOME_DATA.hero.headingLine2}
              <br />
              <span className="whitespace-nowrap">
                {HOME_DATA.hero.headingPrefix}{' '}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#5B21B6] to-[#7C3AED] bg-clip-text text-transparent">
                  {HOME_DATA.hero.headingHighlight}
                </span>
              </span>
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-[17px] text-slate-600 leading-relaxed max-w-[490px]">
              {HOME_DATA.hero.description}
            </p>

            {/* Primary & Secondary Buttons: Clean 2-col row on mobile, inline on sm+ */}
            <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 max-w-md sm:max-w-none">
              <Link
                to={HOME_DATA.hero.primaryBtn.path}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-4 sm:px-7 py-3 sm:py-3.5 text-[13px] sm:text-[15px] font-semibold text-white shadow-lg shadow-[#6D28D9]/30 hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                {HOME_DATA.hero.primaryBtn.label}
                <FiArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                to={HOME_DATA.hero.secondaryBtn.path}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white px-4 sm:px-7 py-3 sm:py-3.5 text-[13px] sm:text-[15px] font-semibold text-[#0B0F19] hover:border-[#7C3AED]/50 hover:bg-[#FAF8FF] transition-all"
              >
                <FaCirclePlay className="w-4 h-4 text-[#6D28D9] shrink-0" />
                {HOME_DATA.hero.secondaryBtn.label}
              </Link>
            </div>

            {/* Bottom 3 Stats: Clean compact cards on mobile, open row on sm+ */}
            <div className="mt-5 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-7 max-w-[500px]">
              {HOME_DATA.hero.stats.map((stat) => {
                const StatIcon = STAT_ICONS[stat.icon] || FiCode;
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-2.5 rounded-xl bg-white/85 sm:bg-transparent border border-slate-200/70 sm:border-0 p-2.5 sm:p-0 shadow-xs sm:shadow-none"
                  >
                    <StatIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#6D28D9] shrink-0 sm:mt-1" />
                    <div>
                      <div className="font-display text-base sm:text-2xl font-extrabold text-[#0B0F19] leading-none">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-xs text-slate-600 font-medium leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            <HeroDeviceVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
