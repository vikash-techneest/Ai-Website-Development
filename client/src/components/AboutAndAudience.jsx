import React from 'react';
import {
  LuArrowRight,
  LuAward,
  LuBookOpen,
  LuBriefcase,
  LuCheck,
  LuCompass,
  LuGraduationCap,
  LuLaptop,
  LuLightbulb,
  LuShieldCheck,
  LuSparkles,
  LuStore,
  LuUsers,
} from 'react-icons/lu';
import {
  COURSE_HIGHLIGHTS,
  COURSE_INFO,
  TARGET_AUDIENCE,
} from '../data/courseData';

const AUDIENCE_ICONS = {
  laptop: LuLaptop,
  book: LuBookOpen,
  grad: LuGraduationCap,
  store: LuStore,
  sparkles: LuSparkles,
  briefcase: LuBriefcase,
  compass: LuCompass,
};

export default function AboutAndAudience({ priceLabel = '₹999' }) {
  return (
    <>
      {/* About & Highlights */}
      <section id="about" className="bg-white py-8 sm:py-12">
        <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            {/* About the Course */}
            <div data-aos="fade-up" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0057FF]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0057FF] sm:px-3.5 sm:text-xs">
                <LuLightbulb className="h-3.5 w-3.5" />
                About the Course
              </span>

              <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
                Build Real Websites with AI—Even with{' '}
                <span className="text-gradient-cool">Zero Coding Experience</span>
              </h2>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#0B1026]/75 sm:mt-5 sm:space-y-4 sm:text-base lg:text-lg">
                {COURSE_INFO.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-[#00D4FF]/30 bg-gradient-to-r from-[#00D4FF]/10 via-[#0057FF]/5 to-transparent p-4 sm:mt-6 sm:gap-4 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-cool text-white shadow-md sm:h-11 sm:w-11">
                  <LuShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1026] sm:text-base">
                    No Technical Background Needed
                  </h3>
                  <p className="mt-1 text-xs text-[#0B1026]/70 sm:text-sm">
                    {COURSE_INFO.providerNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Course Highlights Card */}
            <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl bg-[#0B1026] p-5 text-white shadow-2xl sm:rounded-3xl sm:p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br from-[#00D4FF]/30 to-[#6A00F4]/30 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-gradient-to-tr from-[#FFB800]/25 to-[#FF007A]/25 blur-2xl" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#00D4FF] sm:px-3.5 sm:text-xs">
                    <LuAward className="h-3.5 w-3.5" />
                    Course Highlights
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold sm:mt-4 sm:text-2xl">
                    Why Learners Choose This Course
                  </h3>

                  <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                    {COURSE_HIGHLIGHTS.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-colors hover:bg-white/10 sm:gap-3.5 sm:px-4 sm:py-3"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#00D4FF] to-[#0057FF] text-white sm:h-6 sm:w-6">
                          <LuCheck className="h-3 w-3 stroke-[3] sm:h-3.5 sm:w-3.5" />
                        </span>
                        <span className="text-xs font-medium text-white/90 sm:text-sm lg:text-base">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="audience" className="bg-[#F8FAFF] py-8 sm:py-12">
        <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
          <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF007A]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF007A] sm:px-3.5 sm:text-xs">
              <LuUsers className="h-3.5 w-3.5" />
              Target Audience
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
              Who Should Join This Course?
            </h2>
            <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
              Designed for everyone ready to turn ideas into live websites—no
              prior coding experience is required to get started.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-4 lg:grid-cols-4">
            {TARGET_AUDIENCE.map((audience, index) => {
              const Icon = AUDIENCE_ICONS[audience.iconKey] || LuSparkles;
              return (
                <div
                  key={audience.title}
                  data-aos="zoom-in-up"
                  data-aos-delay={(index % 4) * 70}
                  className="group relative overflow-hidden rounded-2xl border border-[#0B1026]/8 bg-white p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0057FF]/30 hover:shadow-xl hover:shadow-[#0057FF]/8 sm:p-5 lg:p-6"
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${audience.accent} text-white shadow-md transition-transform group-hover:scale-105 sm:h-12 sm:w-12`}
                  >
                    <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-[#0B1026] sm:mt-4 sm:text-lg">
                    {audience.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-[#0B1026]/65 sm:mt-2 sm:text-sm sm:leading-relaxed">
                    {audience.desc}
                  </p>
                </div>
              );
            })}

            {/* 8th Spotlight Card to complete the 2x4 mobile / 4x2 desktop grid gracefully */}
            <div
              data-aos="zoom-in-up"
              data-aos-delay="210"
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0057FF] via-[#6A00F4] to-[#FF007A] p-3.5 text-white shadow-lg sm:p-5 lg:p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs">
                  <LuShieldCheck className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span>Zero Prereqs</span>
                </span>
                <h3 className="mt-2.5 font-display text-sm font-bold leading-snug sm:mt-4 sm:text-xl">
                  No Coding Required
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-white/85 sm:mt-2 sm:text-sm sm:leading-relaxed">
                  Start with plain English ideas and learn step-by-step how to
                  guide AI tools like a pro.
                </p>
              </div>
              <a
                href="#pricing"
                className="btn-3d-warm mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-bold text-white sm:mt-5 sm:py-2.5 sm:text-xs"
              >
                <span>Start • {priceLabel}</span>
                <LuArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
