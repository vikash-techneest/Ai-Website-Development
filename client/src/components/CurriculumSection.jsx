import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import {
  LuBot,
  LuBrain,
  LuBug,
  LuChevronDown,
  LuChevronUp,
  LuClipboardList,
  LuGitBranch,
  LuLayers,
  LuLayoutTemplate,
  LuMessageSquare,
  LuPalette,
  LuRocket,
  LuSlidersHorizontal,
} from 'react-icons/lu';
import { LEARNING_MODULES } from '../data/courseData';

const MODULE_ICONS = {
  brain: LuBrain,
  clipboard: LuClipboardList,
  prompt: LuMessageSquare,
  agent: LuBot,
  layout: LuLayoutTemplate,
  palette: LuPalette,
  sliders: LuSlidersHorizontal,
  bug: LuBug,
  git: LuGitBranch,
  rocket: LuRocket,
};

export default function CurriculumSection() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    AOS.refresh();
  }, [showAllMobile]);

  return (
    <section id="curriculum" className="bg-[#F8FAFF] py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#6A00F4]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6A00F4] sm:px-3.5 sm:text-xs">
              <LuLayers className="h-3.5 w-3.5" />
              What Students Will Learn
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
              Step-by-Step Practical Curriculum
            </h2>
            <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
              10 focused modules taking you from AI fundamentals and prompting
              all the way to testing, GitHub, and live deployment on Vercel.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#0057FF]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#0057FF] shadow-xs sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm">
            <span>10 Practical Modules</span>
            <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
            <span className="text-[#0B1026]">Hands-On</span>
          </div>
        </div>

        <div className="mt-5 grid gap-2.5 sm:mt-7 sm:gap-3.5 md:grid-cols-2">
          {LEARNING_MODULES.map((mod, index) => {
            const Icon = MODULE_ICONS[mod.iconKey] || LuLayers;
            const hideOnMobile = !showAllMobile && index >= 5;

            return (
              <div
                key={mod.number}
                data-aos="fade-up"
                data-aos-delay={(index % 2) * 70}
                className={`group items-center gap-3 rounded-xl border border-[#0B1026]/8 bg-white p-3 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0057FF]/35 hover:shadow-lg hover:shadow-[#0057FF]/8 sm:gap-4 sm:rounded-2xl sm:p-4 ${
                  hideOnMobile ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00D4FF]/15 via-[#0057FF]/15 to-[#6A00F4]/15 text-[#0057FF] transition-colors group-hover:bg-gradient-cool group-hover:text-white sm:h-11 sm:w-11 sm:rounded-xl">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#FF007A] sm:text-xs">
                      MODULE {mod.number}
                    </span>
                    <span className="rounded-md border border-[#0B1026]/8 bg-[#F8FAFF] px-1.5 py-0.5 text-[10px] font-semibold text-[#0B1026]/65 sm:px-2 sm:text-[11px]">
                      {mod.stage}
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-display text-sm font-bold leading-snug text-[#0B1026] sm:mt-1 sm:text-base lg:text-lg">
                    {mod.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Expand / Collapse Button */}
        <div className="mt-4 flex justify-center sm:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="btn-3d-white inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#0057FF]"
          >
            {showAllMobile ? (
              <>
                <span>Show Fewer Modules</span>
                <LuChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                <span>View All 10 Modules (+5 More)</span>
                <LuChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
