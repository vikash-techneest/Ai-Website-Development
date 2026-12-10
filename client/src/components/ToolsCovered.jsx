import React from 'react';
import { RiOpenaiFill, RiSparkling2Fill } from 'react-icons/ri';
import { SiGithub, SiVercel } from 'react-icons/si';
import { LuArrowRight, LuCircleCheck, LuWrench } from 'react-icons/lu';
import { TOOLS_COVERED } from '../data/courseData';

const TOOL_ICONS = {
  openai: RiOpenaiFill,
  antigravity: RiSparkling2Fill,
  github: SiGithub,
  vercel: SiVercel,
};

export default function ToolsCovered() {
  return (
    <section id="tools" className="relative overflow-hidden bg-white py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        {/* Header */}
        <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#00D4FF]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0057FF] sm:px-3.5 sm:text-xs">
            <LuWrench className="h-3.5 w-3.5" />
            Tools Covered in the Course
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
            Master the Modern{' '}
            <span className="text-gradient-brand">AI Web Stack</span>
          </h2>
          <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
            Four industry-standard tools working seamlessly together—from
            brainstorming prompts to one-click live deployment.
          </p>
        </div>

        {/* Connected Pipeline Strip (Desktop/Tablet) */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-5 hidden items-center justify-center gap-2 sm:flex"
        >
          {TOOLS_COVERED.map((tool, index) => {
            const Icon = TOOL_ICONS[tool.iconKey] || RiSparkling2Fill;
            return (
              <React.Fragment key={tool.name}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1026]/10 bg-[#F8FAFF] px-3.5 py-1.5 text-xs font-bold text-[#0B1026] shadow-2xs">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${tool.iconBg} text-white`}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span>{tool.name}</span>
                </div>
                {index < TOOLS_COVERED.length - 1 && (
                  <LuArrowRight className="h-4 w-4 text-[#0057FF]/50" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 2x2 Grid on Mobile, 4-Column Row on Desktop */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-4">
          {TOOLS_COVERED.map((tool, index) => {
            const Icon = TOOL_ICONS[tool.iconKey] || RiSparkling2Fill;
            return (
              <div
                key={tool.name}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl sm:rounded-3xl sm:p-6 ${tool.glowClass}`}
              >
                {/* Top gradient accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${tool.gradientBar}`}
                />

                <div>
                  {/* Top Row: Step & Role */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold sm:px-3 sm:py-1 sm:text-xs ${tool.badgeClass}`}
                    >
                      {tool.role}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#0B1026]/35 sm:text-xs">
                      {tool.step}
                    </span>
                  </div>

                  {/* 3D Vibrant Icon Tile */}
                  <div
                    className={`mt-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tool.iconBg} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 sm:mt-5 sm:h-14 sm:w-14 sm:rounded-2xl`}
                  >
                    <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                  </div>

                  {/* Tool Title & Description */}
                  <h3 className="mt-3 font-display text-base font-extrabold text-[#0B1026] sm:mt-4 sm:text-xl">
                    {tool.name}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[#0B1026]/70 sm:mt-2 sm:text-sm">
                    {tool.description}
                  </p>
                </div>

                {/* Practical Capability Pills */}
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#0B1026]/8 pt-2.5 sm:mt-4 sm:pt-3.5">
                  {tool.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0B1026]/75 ring-1 ring-[#0B1026]/8 sm:px-2.5 sm:py-1 sm:text-[11px]"
                    >
                      <LuCircleCheck className="h-3 w-3 shrink-0 text-[#0057FF]" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
