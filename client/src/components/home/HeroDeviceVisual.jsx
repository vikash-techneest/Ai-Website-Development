import { FiBox, FiCloud, FiCode, FiSmartphone, FiTerminal } from 'react-icons/fi';

export function HeroDeviceVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pt-2 pb-5 sm:py-6 pr-3 sm:pr-0">
      {/* Flowing Purple-to-Cyan Wave Backdrop */}
      <svg
        viewBox="0 0 600 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full object-contain opacity-95"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroWave1" x1="40" y1="360" x2="580" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="heroWave2" x1="250" y1="390" x2="590" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#6366F1" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0.9" />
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

      {/* Floating Gradient Icon Badges */}
      <div className="flex animate-float-slow absolute -top-1 left-1 sm:top-1 sm:left-6 z-20 w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#A855F7] to-[#7C3AED] text-white items-center justify-center shadow-lg sm:shadow-xl shadow-[#7C3AED]/30 border border-white/40 -rotate-6">
        <FiCode className="w-4 h-4 sm:w-6 sm:h-6" />
      </div>

      <div className="flex animate-float-delayed absolute -top-2 right-10 sm:right-20 z-20 w-9 h-9 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#60A5FA] to-[#2563EB] text-white items-center justify-center shadow-lg sm:shadow-xl shadow-[#2563EB]/30 border border-white/40 rotate-6">
        <FiCloud className="w-4 h-4 sm:w-6 sm:h-6" />
      </div>

      <div className="hidden sm:flex animate-float-slow absolute top-28 right-0 z-20 w-13 h-13 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white items-center justify-center shadow-xl shadow-[#6366F1]/30 border border-white/40 rotate-3">
        <FiSmartphone className="w-6 h-6" />
      </div>

      <div className="hidden sm:flex animate-float-delayed absolute bottom-16 left-2 z-20 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#818CF8] to-[#3B82F6] text-white items-center justify-center shadow-xl shadow-[#3B82F6]/30 border border-white/40 -rotate-6">
        <FiBox className="w-5 h-5" />
      </div>

      {/* Main Laptop Mockup */}
      <div className="relative z-10 mr-4 sm:mx-6 rounded-xl sm:rounded-2xl bg-[#0B0F19] p-2 sm:p-3 shadow-2xl border border-slate-800">
        <div className="flex items-center justify-between px-2.5 sm:px-3 py-1.5 sm:py-2 border-b border-slate-800/80">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <FiTerminal className="w-3 h-3 text-cyan-400" />
            codivox-platform.tsx
          </span>
          <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded bg-[#7C3AED]/25 text-purple-300 font-medium">
            Production
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 sm:gap-3 p-2.5 sm:p-4 bg-gradient-to-br from-[#0F172A] via-[#0B0F19] to-[#1E1B4B] rounded-b-lg sm:rounded-b-xl min-h-[168px] sm:min-h-[255px]">
          <div className="col-span-4 hidden sm:flex flex-col gap-2 border-r border-white/10 pr-3 text-[11px] text-slate-400">
            <div className="px-2.5 py-1.5 rounded-lg bg-white/10 text-white font-medium">
              Architecture
            </div>
            <div className="px-2.5 py-1.5 rounded-lg hover:bg-white/5">Solutions API</div>
            <div className="px-2.5 py-1.5 rounded-lg hover:bg-white/5">Mobile Suite</div>
            <div className="px-2.5 py-1.5 rounded-lg hover:bg-white/5">Automation</div>
            <div className="mt-auto rounded-xl bg-gradient-to-r from-[#7C3AED]/20 to-[#0EA5E9]/20 p-2.5 border border-white/10">
              <p className="text-[10px] text-cyan-300 font-semibold">Codivox Stack</p>
              <p className="text-[10px] text-slate-300 mt-0.5">Web • Mobile • Cloud</p>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-8 font-mono text-[10px] sm:text-xs leading-relaxed text-slate-300 space-y-1 sm:space-y-1.5 pr-12 sm:pr-0">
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

            <div className="pt-2 sm:pt-3 grid grid-cols-2 gap-1.5 sm:gap-2 font-sans">
              <div className="rounded-lg sm:rounded-xl bg-white/5 border border-white/10 p-2 sm:p-2.5">
                <p className="text-[9px] sm:text-[10px] text-slate-400">Custom Engineering</p>
                <p className="text-[11px] sm:text-xs font-semibold text-white mt-0.5">
                  Tailored Workflows
                </p>
              </div>
              <div className="rounded-lg sm:rounded-xl bg-white/5 border border-white/10 p-2 sm:p-2.5">
                <p className="text-[9px] sm:text-[10px] text-slate-400">Software Products</p>
                <p className="text-[11px] sm:text-xs font-semibold text-cyan-300 mt-0.5">
                  Ready for Business
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Smartphone Mockup (Overlaps cleanly on BOTH mobile & desktop) */}
      <div className="absolute right-0 -bottom-1 sm:right-2 sm:bottom-1 z-20 w-[108px] sm:w-[176px] rounded-[18px] sm:rounded-[26px] bg-[#0B0F19] p-1.5 sm:p-2 shadow-2xl border-2 border-slate-700">
        <div className="rounded-[13px] sm:rounded-[20px] bg-gradient-to-b from-[#17153B] via-[#0B0F19] to-[#050811] px-2.5 py-3.5 sm:px-4 sm:py-6 text-center text-white flex flex-col items-center justify-center min-h-[126px] sm:min-h-[200px]">
          <div className="w-6 sm:w-8 h-1 rounded-full bg-slate-700 mb-3 sm:mb-5" />
          <img
            src="/images/codivox-logo-dark.png"
            alt="Codivox Mobile"
            className="w-20 sm:w-32 h-auto object-contain"
          />
          <p className="mt-2 sm:mt-3 text-[8px] sm:text-[10px] tracking-wider uppercase text-cyan-300 font-semibold leading-tight">
            We Build. We Scale.
          </p>
        </div>
      </div>
    </div>
  );
}
