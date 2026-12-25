import React from 'react';
import {
  LuBookOpen,
  LuBrain,
  LuCircleCheck,
  LuClipboardList,
  LuGitBranch,
  LuLayers,
  LuPalette,
  LuCirclePlay,
  LuRocket,
  LuServer,
} from 'react-icons/lu';
import { CURRICULUM_SUMMARY, LEARNING_MODULES } from '../data/courseData';

const MODULE_ICONS = {
  brain: LuBrain,
  clipboard: LuClipboardList,
  palette: LuPalette,
  server: LuServer,
  git: LuGitBranch,
  rocket: LuRocket,
};

export default function CurriculumSection() {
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
              {CURRICULUM_SUMMARY.totalModules} structured modules with{' '}
              {CURRICULUM_SUMMARY.totalLectures} focused lectures taking you
              from development fundamentals and AI planning to backend
              integrations, Git, and live server hosting.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#0057FF]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#0057FF] shadow-xs sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm">
            <span>{CURRICULUM_SUMMARY.totalModules} Modules</span>
            <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
            <span className="text-[#0B1026]">
              {CURRICULUM_SUMMARY.totalLectures} Lectures
            </span>
          </div>
        </div>

        <div className="mt-5 grid gap-2.5 sm:mt-7 sm:gap-3.5 md:grid-cols-2">
          {LEARNING_MODULES.map((mod, index) => {
            const Icon = MODULE_ICONS[mod.iconKey] || LuLayers;

            return (
              <div
                key={mod.number}
                data-aos="fade-up"
                data-aos-delay={(index % 2) * 70}
                className="group flex items-center gap-3 rounded-xl border border-[#0B1026]/8 bg-white p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0057FF]/35 hover:shadow-lg hover:shadow-[#0057FF]/8 sm:gap-4 sm:rounded-2xl sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00D4FF]/15 via-[#0057FF]/15 to-[#6A00F4]/15 text-[#0057FF] transition-colors group-hover:bg-gradient-cool group-hover:text-white sm:h-12 sm:w-12 sm:rounded-xl">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#FF007A] sm:text-xs">
                        MODULE {mod.number}
                      </span>
                      <span className="rounded-md border border-[#0B1026]/8 bg-[#F8FAFF] px-1.5 py-0.5 text-[10px] font-semibold text-[#0B1026]/65 sm:px-2 sm:text-[11px]">
                        {mod.stage}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-[#0057FF]/15 bg-[#0057FF]/8 px-2 py-0.5 text-[10px] font-bold text-[#0057FF] sm:px-2.5 sm:text-xs">
                      <LuCirclePlay className="h-3 w-3 shrink-0" />
                      <span>
                        {mod.lectures}{' '}
                        {mod.lectures === 1 ? 'Lecture' : 'Lectures'}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-sm font-bold leading-snug text-[#0B1026] sm:mt-1.5 sm:text-base lg:text-lg">
                    {mod.title}
                  </h3>
                </div>
              </div>
            );
          })}

          {/* Total Curriculum Summary Card (balances the 2-column grid cleanly) */}
          <div
            data-aos="fade-up"
            data-aos-delay="70"
            className="relative flex items-center gap-3 overflow-hidden rounded-xl bg-[#0B1026] p-3.5 text-white shadow-lg sm:gap-4 sm:rounded-2xl sm:p-4"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#00D4FF]/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-8 left-8 h-24 w-24 rounded-full bg-[#FF007A]/20 blur-2xl" />

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#0057FF] text-white shadow-md sm:h-12 sm:w-12 sm:rounded-xl">
              <LuBookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>

            <div className="relative min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00D4FF] sm:text-xs">
                  Total Curriculum
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#FFB800] sm:px-2.5 sm:text-xs">
                  <LuCircleCheck className="h-3 w-3 shrink-0" />
                  <span>Hands-On</span>
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mt-1.5">
                <h3 className="font-display text-sm font-extrabold text-white sm:text-base lg:text-lg">
                  {CURRICULUM_SUMMARY.totalModules} Modules •{' '}
                  {CURRICULUM_SUMMARY.totalLectures} Lectures
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
