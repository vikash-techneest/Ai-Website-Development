import { FiBox, FiCloud, FiCode, FiLayers, FiSmartphone, FiTerminal } from 'react-icons/fi';
import { Interactive3DCard } from '../Interactive3DCard';

export function HeroDeviceVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] py-2 sm:py-3 px-1 sm:px-3">
      <Interactive3DCard restingRotateX={4} restingRotateY={-8} maxTilt={9}>
        {/* Back depth wave & volumetric shadow plane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-3xl [transform:translateZ(-28px)]"
        >
          <svg
            viewBox="0 0 600 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-contain opacity-95"
          >
            <defs>
              <linearGradient id="heroWave1" x1="40" y1="360" x2="580" y2="80" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#6366F1" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="heroWave2" x1="250" y1="390" x2="590" y2="230" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#6366F1" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#9333EA" stopOpacity="0.92" />
              </linearGradient>
            </defs>
            <path
              d="M20 330C120 200 220 270 340 160C430 78 510 55 590 120L590 320C500 355 410 385 280 350C170 320 90 365 20 330Z"
              fill="url(#heroWave1)"
            />
            <path
              d="M270 380C380 390 450 315 510 265C545 235 578 245 595 270C598 330 560 390 440 402C360 410 305 398 270 380Z"
              fill="url(#heroWave2)"
            />
          </svg>
          <div className="mx-12 mt-[-18px] h-8 rounded-full bg-[#6D28D9]/25 blur-2xl" />
        </div>

        {/* Floating 3D Parallax Cubes */}
        <div
          className="flex animate-float-slow absolute -top-2 left-1 sm:top-0 sm:left-4 z-30 w-9 h-9 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#A855F7] to-[#7C3AED] text-white items-center justify-center shadow-xl shadow-[#7C3AED]/35 border border-white/40 border-b-4 border-b-[#4C1D95]/50 -rotate-6 [transform:translateZ(52px)]"
        >
          <FiCode className="w-4 h-4 sm:w-6 sm:h-6" />
        </div>

        <div
          className="flex animate-float-delayed absolute -top-3 right-8 sm:right-16 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#2563EB] text-white items-center justify-center shadow-xl shadow-[#2563EB]/35 border border-white/40 border-b-4 border-b-[#1E3A8A]/50 rotate-6 [transform:translateZ(48px)]"
        >
          <FiCloud className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>

        <div
          className="hidden sm:flex animate-float-slow absolute top-24 -right-2 z-30 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white items-center justify-center shadow-xl shadow-[#6366F1]/35 border border-white/40 border-b-4 border-b-[#3730A3]/50 rotate-3 [transform:translateZ(56px)]"
        >
          <FiSmartphone className="w-5 h-5" />
        </div>

        <div
          className="hidden sm:flex animate-float-delayed absolute bottom-14 left-0 z-30 w-11 h-11 rounded-2xl bg-gradient-to-br from-[#818CF8] to-[#3B82F6] text-white items-center justify-center shadow-xl shadow-[#3B82F6]/35 border border-white/40 border-b-4 border-b-[#1D4ED8]/50 -rotate-6 [transform:translateZ(44px)]"
        >
          <FiBox className="w-5 h-5" />
        </div>

        {/* Main 3D Layered Laptop Frame */}
        <div className="relative z-10 mr-5 sm:mr-10 sm:ml-4 [transform:translateZ(12px)]">
          {/* 3D Depth Thickness Bevel */}
          <div className="rounded-xl sm:rounded-2xl bg-[#0B0F19] p-1.5 sm:p-2.5 shadow-[0_24px_55px_-14px_rgba(91,33,182,0.45)] border border-slate-700/80 border-b-4 border-b-slate-900 ring-1 ring-white/10">
            <div className="flex items-center justify-between px-2.5 sm:px-3 py-1.5 border-b border-slate-800/90">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500/85" />
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400/85" />
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400/85" />
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
                <FiTerminal className="w-3 h-3 text-cyan-400" />
                codivox-platform.tsx
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-[#7C3AED]/25 text-purple-200 border border-purple-400/20 font-medium">
                <FiLayers className="w-2.5 h-2.5 text-cyan-300" />
                3D Stack
              </span>
            </div>

            <div className="relative overflow-hidden grid grid-cols-12 gap-2 sm:gap-3 p-2.5 sm:p-3.5 bg-gradient-to-br from-[#0F172A] via-[#0B0F19] to-[#1E1B4B] rounded-b-lg sm:rounded-b-xl min-h-[158px] sm:min-h-[232px]">
              {/* Diagonal Glass Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-10 w-44 h-72 rotate-[24deg] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"
              />

              <div className="col-span-4 hidden sm:flex flex-col gap-1.5 border-r border-white/10 pr-2.5 text-[11px] text-slate-400">
                <div className="px-2.5 py-1.5 rounded-lg bg-white/10 text-white font-medium border border-white/10">
                  Architecture
                </div>
                <div className="px-2.5 py-1.5 rounded-lg">Solutions API</div>
                <div className="px-2.5 py-1.5 rounded-lg">Mobile Suite</div>
                <div className="px-2.5 py-1.5 rounded-lg">Automation</div>
                <div className="mt-auto rounded-xl bg-gradient-to-r from-[#7C3AED]/25 to-[#0EA5E9]/25 p-2 border border-white/10">
                  <p className="text-[10px] text-cyan-300 font-semibold">Codivox Stack</p>
                  <p className="text-[10px] text-slate-300 mt-0.5">Web • Mobile • Cloud</p>
                </div>
              </div>

              <div className="col-span-12 sm:col-span-8 font-mono text-[10px] sm:text-[11px] leading-relaxed text-slate-300 space-y-1 pr-[96px] sm:pr-[124px] lg:pr-[110px]">
                <p className="truncate">
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-300">codivoxSolution</span> ={' '}
                  <span className="text-amber-300">build</span>({'{'}
                </p>
                <p className="pl-3 sm:pl-4 truncate">
                  <span className="text-slate-400">strategy:</span>{' '}
                  <span className="text-emerald-300">&apos;Business-First&apos;</span>,
                </p>
                <p className="pl-3 sm:pl-4 truncate">
                  <span className="text-slate-400">apps:</span> [
                  <span className="text-emerald-300">&apos;Web&apos;</span>,{' '}
                  <span className="text-emerald-300">&apos;Mobile&apos;</span>,{' '}
                  <span className="text-emerald-300">&apos;Admin&apos;</span>],
                </p>
                <p className="pl-3 sm:pl-4 truncate">
                  <span className="text-slate-400">automation:</span>{' '}
                  <span className="text-cyan-300">true</span>,
                </p>
                <p className="pl-3 sm:pl-4 truncate">
                  <span className="text-slate-400">scale:</span>{' '}
                  <span className="text-emerald-300">&apos;Enterprise-Ready&apos;</span>,
                </p>
                <p>{'});'}</p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 font-sans">
                  <div className="rounded-lg sm:rounded-xl bg-white/5 border border-white/10 p-2">
                    <p className="text-[9px] sm:text-[10px] text-slate-400">Custom Engineering</p>
                    <p className="text-[11px] font-semibold text-white mt-0.5">
                      Tailored Workflows
                    </p>
                  </div>
                  <div className="hidden sm:block rounded-lg sm:rounded-xl bg-white/5 border border-white/10 p-2">
                    <p className="text-[9px] sm:text-[10px] text-slate-400">Software Products</p>
                    <p className="text-[11px] font-semibold text-cyan-300 mt-0.5">
                      Ready for Business
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Sculpted Laptop Base Deck */}
          <div className="mx-3 sm:mx-5 h-2.5 sm:h-3.5 rounded-b-2xl bg-gradient-to-b from-slate-600 via-slate-700 to-slate-900 shadow-lg flex items-center justify-center border-x border-b border-slate-500/40">
            <span className="w-12 sm:w-20 h-1 rounded-full bg-slate-900/60" />
          </div>
        </div>

        {/* Elevated Foreground 3D Mobile Mockup */}
        <div className="absolute right-0 -bottom-1 sm:right-2 sm:bottom-0 z-20 w-[106px] sm:w-[168px] rounded-[18px] sm:rounded-[26px] bg-[#0B0F19] p-1.5 sm:p-2 shadow-[-12px_20px_35px_rgba(11,15,25,0.55)] border-2 border-slate-600/80 ring-1 ring-white/15 [transform:translateZ(42px)]">
          <div className="rounded-[13px] sm:rounded-[20px] bg-gradient-to-b from-[#17153B] via-[#0B0F19] to-[#050811] px-2.5 py-3 sm:px-3.5 sm:py-5 text-center text-white flex flex-col items-center justify-center min-h-[120px] sm:min-h-[188px]">
            <div className="w-6 sm:w-8 h-1 rounded-full bg-slate-700 mb-2.5 sm:mb-4" />
            <img
              src="/images/codivox-logo-dark.png"
              alt="Codivox Mobile"
              className="w-20 sm:w-28 h-auto object-contain"
            />
            <p className="mt-2 sm:mt-2.5 text-[8px] sm:text-[10px] tracking-wider uppercase text-cyan-300 font-semibold leading-tight">
              We Build. We Scale.
            </p>
          </div>
        </div>
      </Interactive3DCard>
    </div>
  );
}
