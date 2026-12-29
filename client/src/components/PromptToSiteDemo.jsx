import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuCheck,
  LuCode,
  LuExternalLink,
  LuMonitor,
  LuPlay,
  LuRocket,
  LuSmartphone,
  LuSparkles,
  LuWandSparkles,
} from 'react-icons/lu';
import { PROMPT_DEMO_PRESETS } from '../data/courseData';

const BUILD_STAGES = [
  { id: 0, label: 'ChatGPT Plan', color: 'from-[#00D4FF] to-[#0057FF]' },
  { id: 1, label: 'Antigravity UI', color: 'from-[#0057FF] to-[#6A00F4]' },
  { id: 2, label: 'Vercel Live', color: 'from-[#FF007A] to-[#FFB800]' },
];

const CODE_SNIPPETS = {
  nexora: `<NexoraPrecisionStore theme="light-studio">
  <TopBar offer="Free shipping above ₹999" />
  <HeroCarousel slide="Technology That Moves You Forward" />
  <TrendingGrid compareBar wishlist cart />
</NexoraPrecisionStore>`,
  agency: `<NovaCraftLanding>
  <Hero gradient="sunset" cta="Book Discovery" />
  <ServiceBento packages={3} />
  <InquiryForm instantDeploy="vercel" />
</NovaCraftLanding>`,
  portfolio: `<CreatorPortfolio owner="Aarav Verma">
  <AnimatedBio role="AI Web Builder" />
  <LiveProjects count={3} interactive />
  <BookingCTA label="Schedule Call" />
</CreatorPortfolio>`,
};

export default function PromptToSiteDemo({ onEnrollClick, priceLabel = '₹999' }) {
  const [selectedId, setSelectedId] = useState(PROMPT_DEMO_PRESETS[0].id);
  const [buildPulse, setBuildPulse] = useState(0);
  const [viewMode, setViewMode] = useState('desktop'); // 'desktop' | 'phone' | 'code'
  const [buildStage, setBuildStage] = useState(2);
  const [typedChars, setTypedChars] = useState(0);
  const [customTitle, setCustomTitle] = useState('');
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  const activePreset =
    PROMPT_DEMO_PRESETS.find((item) => item.id === selectedId) ||
    PROMPT_DEMO_PRESETS[0];

  // Replay typing + 3-stage build animation whenever preset or replay pulse changes
  useEffect(() => {
    setTypedChars(0);
    setBuildStage(0);
    setActiveCardIdx(0);

    const fullLength = activePreset.prompt.length;
    const typeInterval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= fullLength) {
          clearInterval(typeInterval);
          return prev;
        }
        return prev + 3;
      });
    }, 18);

    const stage1 = setTimeout(() => setBuildStage(1), 420);
    const stage2 = setTimeout(() => setBuildStage(2), 920);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(stage1);
      clearTimeout(stage2);
    };
  }, [selectedId, buildPulse, activePreset.prompt.length]);

  const handleSelectPreset = (id) => {
    setSelectedId(id);
    setCustomTitle('');
    setBuildPulse((prev) => prev + 1);
  };

  const displayTitle = customTitle.trim() || activePreset.previewTitle;
  const typedPrompt = activePreset.prompt.slice(0, typedChars);
  const isTyping = typedChars < activePreset.prompt.length;

  return (
    <section className="relative overflow-hidden bg-white pt-3 pb-6 sm:pt-4 sm:pb-8 lg:pt-5 lg:pb-9">
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#6A00F4]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6A00F4] sm:px-3.5 sm:text-xs">
            <LuWandSparkles className="h-3.5 w-3.5" />
            Interactive AI Workflow Demo
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-2.5 sm:text-4xl">
            Watch Plain English Turn Into a{' '}
            <span className="text-gradient-brand">Live Website</span>
          </h2>
          <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
            Pick an idea, customize the brand name, and toggle Desktop, Phone,
            or Code output in real time.
          </p>
        </motion.div>

        {/* Preset Switcher Tabs */}
        <div className="mt-4 flex justify-center sm:mt-6">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] p-1 shadow-xs sm:gap-1.5 sm:p-1.5">
            {PROMPT_DEMO_PRESETS.map((preset) => {
              const isSelected = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  className={`relative cursor-pointer rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#0B1026]/70 hover:text-[#0B1026]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="promptDemoActiveTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0057FF] to-[#6A00F4] shadow-md shadow-[#0057FF]/25"
                    />
                  )}
                  <span className="relative z-10">{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 grid gap-4 rounded-3xl border border-[#0B1026]/10 bg-[#F8FAFF] p-3.5 shadow-xl shadow-[#0057FF]/6 sm:mt-6 sm:gap-6 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-7 lg:p-7"
        >
          {/* LEFT: Live Typing Prompt + Brand Input + 3-Stage Build Tracker */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0057FF]/10 px-3 py-1 text-[11px] font-bold text-[#0057FF]">
                <LuSparkles className="h-3.5 w-3.5" />
                {activePreset.badge}
              </span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setBuildPulse((prev) => prev + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0B1026]/10 bg-white px-2.5 py-1 text-[11px] font-bold text-[#0B1026]/80 shadow-2xs transition-colors hover:border-[#0057FF]/40 hover:text-[#0057FF]"
              >
                <LuPlay className="h-3 w-3 text-[#0057FF]" />
                <span>Replay AI Build</span>
              </motion.button>
            </div>

            {/* Live Typing Prompt Box */}
            <div className="mt-3 rounded-2xl border border-[#0B1026]/10 bg-white p-3.5 shadow-sm sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0057FF]">
                  Your Prompt (Plain English)
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isTyping
                        ? 'animate-ping bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                  />
                  {isTyping ? 'Typing...' : 'Generated'}
                </span>
              </div>

              <p className="mt-2 min-h-[60px] text-xs font-medium leading-relaxed text-[#0B1026] sm:min-h-[72px] sm:text-sm lg:text-base">
                &ldquo;{typedPrompt}
                {isTyping && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#0057FF] align-middle" />
                )}
                &rdquo;
              </p>

              {/* Live Brand Name Customizer */}
              <div className="mt-3 flex items-center gap-2 border-t border-[#0B1026]/8 pt-2.5">
                <label
                  htmlFor="demo-brand-input"
                  className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#0B1026]/55"
                >
                  Brand:
                </label>
                <input
                  id="demo-brand-input"
                  type="text"
                  maxLength={26}
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder={`Try custom name (e.g. ${activePreset.previewTitle})`}
                  className="min-w-0 flex-1 rounded-lg border border-[#0B1026]/10 bg-[#F8FAFF] px-2.5 py-1 text-xs font-semibold text-[#0B1026] placeholder:font-normal placeholder:text-[#0B1026]/40 focus:border-[#0057FF] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* 3-Stage Animated AI Pipeline Tracker */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {BUILD_STAGES.map((stage) => {
                const done = buildStage >= stage.id;
                const current = buildStage === stage.id;
                return (
                  <div
                    key={stage.label}
                    className={`relative overflow-hidden rounded-xl border px-2.5 py-2 transition-all duration-300 ${
                      done
                        ? 'border-[#0057FF]/30 bg-white shadow-xs'
                        : 'border-[#0B1026]/8 bg-white/60 opacity-60'
                    }`}
                  >
                    <div
                      className={`h-1 w-full rounded-full bg-gradient-to-r ${
                        done ? stage.color : 'from-slate-200 to-slate-200'
                      }`}
                    />
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                          done
                            ? 'bg-[#0057FF] text-white'
                            : 'bg-[#0B1026]/10 text-[#0B1026]/50'
                        }`}
                      >
                        {done ? (
                          <LuCheck className="h-2.5 w-2.5 stroke-[3]" />
                        ) : (
                          stage.id + 1
                        )}
                      </span>
                      <span
                        className={`truncate text-[10px] font-bold sm:text-[11px] ${
                          current ? 'text-[#0057FF]' : 'text-[#0B1026]/80'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              <motion.button
                type="button"
                onClick={onEnrollClick}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                className="btn-3d-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white sm:w-auto sm:text-sm"
              >
                <LuRocket className="h-4 w-4" />
                <span>Build Projects Like This • {priceLabel}</span>
              </motion.button>
            </div>
          </div>

          {/* RIGHT: Interactive Multi-Mode Output Browser (Desktop / Phone / Code) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#0B1026]/15 bg-[#0B1026] text-white shadow-2xl">
              {/* Browser Header with View Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0E142E] px-3 py-2.5 sm:px-4">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF007A]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFB800]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF]" />
                </div>

                <div className="min-w-0 flex-1 truncate rounded-lg bg-white/8 px-2.5 py-1 text-center font-mono text-[10px] text-[#00D4FF] sm:max-w-[230px] sm:text-[11px]">
                  {activePreset.liveUrl}
                </div>

                {/* Desktop / Phone / Code Mode Switch */}
                <div className="inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-white/12 bg-white/5 p-0.5">
                  {[
                    { id: 'desktop', icon: LuMonitor, label: 'Web' },
                    { id: 'phone', icon: LuSmartphone, label: 'Phone' },
                    { id: 'code', icon: LuCode, label: 'Code' },
                  ].map((mode) => {
                    const ModeIcon = mode.icon;
                    const active = viewMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setViewMode(mode.id)}
                        className={`relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold transition-colors ${
                          active
                            ? 'text-[#0B1026]'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="demoPreviewModePill"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-md bg-[#00D4FF]"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1">
                          <ModeIcon className="h-3 w-3" />
                          <span className="hidden sm:inline">{mode.label}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Preview Stage */}
              <div className="p-3.5 sm:p-5">
                <AnimatePresence mode="wait">
                  {viewMode === 'code' ? (
                    <motion.div
                      key={`code-${activePreset.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-x-auto rounded-2xl border border-white/12 bg-[#070B19] p-4 font-mono text-[11px] leading-relaxed text-[#93C5FD] sm:p-5 sm:text-xs"
                    >
                      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-white/50">
                        <span>Generated by Google Antigravity</span>
                        <span className="text-[#00D4FF]">React + Tailwind</span>
                      </div>
                      <pre className="whitespace-pre-wrap text-[#E2E8F0]">
                        {CODE_SNIPPETS[activePreset.id]}
                      </pre>
                    </motion.div>
                  ) : (
                    <motion.div
                      layout
                      key={`preview-${activePreset.id}-${buildPulse}`}
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.985 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={`mx-auto transition-all duration-300 ${
                        viewMode === 'phone'
                          ? 'max-w-[295px] rounded-[26px] border-2 border-white/20 bg-[#111836] p-3 shadow-2xl'
                          : 'w-full'
                      }`}
                    >
                      {viewMode === 'phone' && (
                        <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-white/20" />
                      )}

                      {/* Simulated Hero Banner */}
                      <div
                        className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${activePreset.accent} ${
                          viewMode === 'phone' ? 'p-3.5' : 'p-4 sm:p-5'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white/95">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                              Live Generated Site
                            </span>
                            <h3
                              className={`mt-2 truncate font-display font-extrabold text-white ${
                                viewMode === 'phone'
                                  ? 'text-base'
                                  : 'text-lg sm:text-2xl'
                              }`}
                            >
                              {displayTitle}
                            </h3>
                            <p className="mt-0.5 truncate text-[11px] text-white/85 sm:text-sm">
                              {activePreset.previewSubtitle}
                            </p>
                          </div>
                          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white sm:flex">
                            <LuExternalLink className="h-4 w-4" />
                          </span>
                        </div>
                      </div>

                      {/* Interactive Feature / Product Cards */}
                      <div
                        className={`mt-3 grid gap-2 ${
                          viewMode === 'phone'
                            ? 'grid-cols-1'
                            : 'grid-cols-2 sm:mt-4 sm:grid-cols-3 sm:gap-3'
                        }`}
                      >
                        {activePreset.cards.map((card, idx) => {
                          const isCardActive = activeCardIdx === idx;
                          return (
                            <motion.button
                              type="button"
                              key={card.title}
                              onClick={() => setActiveCardIdx(idx)}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: 0.08 + idx * 0.07,
                                duration: 0.25,
                              }}
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors sm:p-3 ${
                                isCardActive
                                  ? 'border-[#00D4FF]/60 bg-white/12 shadow-md shadow-[#00D4FF]/10'
                                  : 'border-white/10 bg-white/5 hover:border-white/25'
                              } ${
                                viewMode !== 'phone' && idx === 2
                                  ? 'col-span-2 sm:col-span-1'
                                  : ''
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span
                                  className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${card.color}`}
                                >
                                  {card.tag}
                                </span>
                                {isCardActive && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                                )}
                              </div>
                              <p className="mt-2 truncate font-display text-xs font-bold text-white sm:text-sm">
                                {card.title}
                              </p>
                              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/15" />
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Bottom Status Footer inside Preview */}
                      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-white/70">
                        <span className="truncate">
                          Selected: <strong className="text-white">{activePreset.cards[activeCardIdx]?.title}</strong>
                        </span>
                        <span className="shrink-0 font-mono text-[#00D4FF]">
                          {buildStage === 2 ? 'Deployed ✓' : 'Building...'}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
