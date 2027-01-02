import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  LuArrowRight,
  LuCircleCheck,
  LuGlobe,
  LuIndianRupee,
  LuLayers,
  LuMail,
  LuPhone,
  LuRocket,
  LuShieldCheck,
  LuSparkles,
  LuUser,
  LuX,
  LuZap,
} from 'react-icons/lu';
import { RiOpenaiFill, RiSparkling2Fill } from 'react-icons/ri';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { SiGithub, SiVercel } from 'react-icons/si';
import {
  COURSE_HIGHLIGHTS,
  COURSE_INFO,
  CURRICULUM_SUMMARY,
} from '../data/courseData';
import {
  API_BASE_URL,
  TARGET_COURSE_ID,
  isSafeCheckoutRedirect,
} from '../config/checkoutConfig';
import techneestLogo from '../assets/techneest-logo.jpg';
import AnimatedTagline from './AnimatedTagline';
import {
  MagneticButton,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from './animations';

const FOOTER_TOOLS = [
  { name: 'ChatGPT', role: 'Planning & Prompts', icon: RiOpenaiFill },
  { name: 'Google Antigravity', role: 'AI Website Build', icon: RiSparkling2Fill },
  { name: 'GitHub', role: 'Code Management', icon: SiGithub },
  { name: 'Vercel', role: 'Live Deployment', icon: SiVercel },
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: FaInstagram,
    hoverClass:
      'hover:border-transparent hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:shadow-lg hover:shadow-[#DD2A7B]/40',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: FaYoutube,
    hoverClass:
      'hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-lg hover:shadow-[#FF0000]/35',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: FaLinkedinIn,
    hoverClass:
      'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-lg hover:shadow-[#0A66C2]/35',
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/',
    icon: FaXTwitter,
    hoverClass:
      'hover:border-white/70 hover:bg-black hover:text-white hover:shadow-lg hover:shadow-white/20',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: FaFacebookF,
    hoverClass:
      'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-lg hover:shadow-[#1877F2]/35',
  },
];

const PRICING_OUTCOMES = [
  {
    step: '01',
    title: 'Prompt & Plan Like a Pro',
    desc: 'Structure website ideas, user flows, and feature prompts cleanly with ChatGPT.',
    badge: 'ChatGPT',
    accent: 'from-[#00D4FF] to-[#0057FF]',
  },
  {
    step: '02',
    title: 'Build Real UI Without Coding',
    desc: 'Use Google Antigravity to generate responsive layouts, filters, search, and cart UI.',
    badge: 'Antigravity',
    accent: 'from-[#0057FF] to-[#6A00F4]',
  },
  {
    step: '03',
    title: 'Version & Deploy Live',
    desc: 'Save code on GitHub and publish your NEXORA Electronic Store live on Vercel.',
    badge: 'GitHub + Vercel',
    accent: 'from-[#FF007A] to-[#FFB800]',
  },
];

export function PricingSection({ onEnrollClick, priceLabel = COURSE_INFO.price }) {
  const [activeTab, setActiveTab] = useState('included');

  return (
    <section id="pricing" className="relative overflow-hidden bg-mesh-light py-6 sm:py-8 lg:py-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#FFB800]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-[#0057FF]/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFB800]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF6B00] sm:text-xs">
            <LuIndianRupee className="h-3.5 w-3.5" />
            Course Pricing
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-2.5 sm:text-4xl">
            <TextReveal
              text="Simple, Accessible Pricing for Everyone"
              stagger={0.06}
              highlightWords={['Everyone']}
              highlightClassName="text-gradient-brand"
              className="justify-center"
            />
          </h2>
          <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
            Start building and deploying real AI-powered websites with{' '}
            <strong className="text-[#0B1026]">{COURSE_INFO.provider}</strong>.
          </p>
        </motion.div>

        {/* Full-width responsive Pricing Showcase */}
        <div className="mt-5 grid gap-4 sm:mt-6 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* LEFT: Dark Flagship Price Card */}
          {/* LEFT: Dark Flagship Price Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0B1026] p-5 text-white shadow-2xl shadow-[#0057FF]/15 sm:p-7 lg:col-span-5"
          >
            {/* Top animated gradient ribbon & ambient glows */}
            <div className="bg-shimmer-border absolute inset-x-0 top-0 h-2" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#00D4FF]/18 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#FF007A]/18 blur-2xl" />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-[#00D4FF] sm:text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>Complete Course Access</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB800]/20 px-2.5 py-1 text-[10.5px] font-bold text-[#FFB800] sm:text-[11px]">
                  <LuZap className="h-3 w-3" />
                  One-Time Fee
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2.5">
                <span className="bg-gradient-to-r from-white via-white to-[#00D4FF] bg-clip-text font-display text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
                  {priceLabel}
                </span>
                <div className="leading-tight">
                  <span className="block text-xs font-semibold text-white/75 sm:text-sm">
                    / full course
                  </span>
                  <span className="block text-[10px] font-medium text-[#00D4FF]">
                    No recurring charges
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm lg:text-base">
                Covers ChatGPT, Google Antigravity, GitHub, Vercel &amp; the
                complete <strong className="text-white">NEXORA</strong>{' '}
                Electronic Store E-commerce project.
              </p>

              {/* Quick value stats */}
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                <div>
                  <p className="font-display text-base font-extrabold text-[#00D4FF] sm:text-lg">
                    {CURRICULUM_SUMMARY.totalModules}
                  </p>
                  <p className="text-[10px] text-white/65 sm:text-[11px]">
                    Modules ({CURRICULUM_SUMMARY.totalLectures} Lec)
                  </p>
                </div>
                <div className="border-x border-white/10">
                  <p className="font-display text-base font-extrabold text-[#FFB800] sm:text-lg">
                    4
                  </p>
                  <p className="text-[10px] text-white/65 sm:text-[11px]">
                    AI &amp; Dev Tools
                  </p>
                </div>
                <div>
                  <p className="font-display text-base font-extrabold text-[#FF007A] sm:text-lg">
                    1
                  </p>
                  <p className="text-[10px] text-white/65 sm:text-[11px]">
                    Live Project
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 sm:mt-6">
              <MagneticButton
                onClick={onEnrollClick}
                shine
                className="btn-3d-primary group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:py-4 sm:text-base"
              >
                <LuRocket className="relative z-10 h-4.5 w-4.5 sm:h-5 sm:w-5" />
                <span className="relative z-10">
                  Enroll Now for {priceLabel}
                </span>
                <LuArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-[5px]" />
              </MagneticButton>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1">
                  <LuShieldCheck className="h-3.5 w-3.5 text-[#00D4FF]" />
                  OTP Verified Checkout
                </span>
                <span>•</span>
                <span>Beginner-Friendly</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Inclusions & Value Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#0057FF]/15 bg-white p-4 shadow-xl shadow-[#0057FF]/8 sm:p-7 lg:col-span-7"
          >
            <div>
              {/* Header + Interactive Tab Switcher */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0057FF] sm:text-xs">
                    <LuLayers className="h-3.5 w-3.5" />
                    Course Benefits &amp; Value
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-extrabold text-[#0B1026] sm:text-2xl">
                    Everything Included in {priceLabel}
                  </h3>
                </div>

                {/* Segmented Toggle */}
                <div className="grid grid-cols-2 rounded-xl border border-[#0B1026]/10 bg-[#F8FAFF] p-1 sm:inline-flex">
                  {[
                    { id: 'included', label: "What's Included" },
                    { id: 'outcomes', label: 'Your Roadmap' },
                  ].map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative cursor-pointer rounded-lg px-3 py-1.5 text-[11px] font-bold transition-colors sm:text-xs ${
                          active
                            ? 'text-white'
                            : 'text-[#0B1026]/65 hover:text-[#0B1026]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pricingBenefitTab"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#0057FF] to-[#6A00F4] shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Tab Body */}
              <AnimatePresence mode="wait">
                {activeTab === 'included' ? (
                  <motion.div
                    key="included"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4"
                  >
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      {COURSE_HIGHLIGHTS.map((item) => (
                        <motion.div
                          key={item}
                          whileHover={{ y: -2 }}
                          className="flex items-start gap-2 rounded-xl border border-[#0B1026]/8 bg-[#F8FAFF] p-2.5 text-[11.5px] transition-colors hover:border-[#0057FF]/30 hover:bg-white sm:items-center sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
                        >
                          <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF] sm:mt-0 sm:h-5 sm:w-5" />
                          <span className="font-semibold leading-snug text-[#0B1026]/85">
                            {item}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Highlighted NEXORA Capstone Inclusion */}
                    <div className="mt-2.5 rounded-2xl border border-[#FF007A]/25 bg-gradient-to-r from-[#FF007A]/8 via-[#6A00F4]/6 to-[#00D4FF]/8 p-3.5 sm:mt-3 sm:p-4">
                      <div className="flex items-start gap-2.5 sm:items-center sm:gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF007A] to-[#6A00F4] text-white shadow-sm">
                          <LuSparkles className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-display text-xs font-extrabold text-[#0B1026] sm:text-sm">
                            Complete NEXORA — Precision Tech E-Commerce Project
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#0B1026]/70 sm:text-xs">
                            Includes Hero Carousel, 8 Categories, Product Compare,
                            Wishlist, Smart Search &amp; Live Cart on Vercel.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="outcomes"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 space-y-2.5"
                  >
                    {PRICING_OUTCOMES.map((step) => (
                      <div
                        key={step.step}
                        className="flex items-start gap-3 rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] p-3 sm:items-center sm:p-3.5"
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${step.accent} font-mono text-xs font-extrabold text-white shadow-sm sm:h-10 sm:w-10`}
                        >
                          {step.step}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <h4 className="font-display text-xs font-bold text-[#0B1026] sm:text-sm">
                              {step.title}
                            </h4>
                            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-[#0057FF] ring-1 ring-[#0B1026]/8">
                              {step.badge}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-[#0B1026]/70 sm:text-xs">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Included Stack Footer Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#0B1026]/8 bg-[#F8FAFF] px-3.5 py-3 sm:mt-5 sm:px-4">
              <div className="flex items-center gap-2">
                <img
                  src={techneestLogo}
                  alt="TechNeest Academy"
                  className="h-5 w-5 rounded object-contain"
                />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B1026]/65 sm:text-xs">
                  Tools Covered:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
                {FOOTER_TOOLS.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <motion.span
                      key={tool.name}
                      whileHover={{ y: -2 }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#0B1026] shadow-2xs ring-1 ring-[#0B1026]/8 sm:text-xs"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#0057FF]" />
                      <span>{tool.name}</span>
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onEnrollClick, priceLabel = COURSE_INFO.price }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const glowY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);

  const handleBannerPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleBannerMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const footerLinks = [
    { label: 'About Course', href: '#about' },
    { label: 'Target Audience', href: '#audience' },
    { label: 'Tools Covered', href: '#tools' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'NEXORA Project', href: '#project' },
    { label: 'Video Stories', href: '#testimonials' },
    { label: `Pricing (${priceLabel})`, href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0B1026] text-white">
      {/* Top gradient accent border */}
      <div className="bg-shimmer-border h-1.5 w-full" />

      {/* Decorative background ambient glows */}
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#00D4FF]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#FF007A]/12 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 pt-5 pb-6 sm:px-5 sm:pt-6 sm:pb-6 lg:px-6 lg:pt-7">
        {/* 3D Interactive Ready-to-Start Banner */}
        <div style={{ perspective: 1200 }}>
          <motion.div
            initial={{ opacity: 0, y: 22, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onPointerMove={handleBannerPointerMove}
            onMouseLeave={handleBannerMouseLeave}
            className="relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#141E4A] via-[#171B4B] to-[#28134E] p-4 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.28),0_8px_0_#050814,0_24px_48px_-10px_rgba(0,87,255,0.4)] sm:rounded-3xl sm:p-6 lg:p-7"
          >
            {/* Top Animated 3D Edge Shimmer */}
            <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />

            {/* Cursor-Reactive 3D Light Reflection */}
            <motion.div
              aria-hidden="true"
              style={{ left: glowX, top: glowY }}
              className="pointer-events-none absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D4FF]/16 blur-3xl"
            />

            {/* Floating Ambient Spheres (Static blur for zero idle GPU drain) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#00D4FF]/26 to-[#0057FF]/20 blur-2xl sm:h-48 sm:w-48"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 left-1/3 h-36 w-36 rounded-full bg-gradient-to-tr from-[#FF007A]/18 to-[#FFB800]/16 blur-2xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
              <div className="max-w-xl">
                <motion.span
                  whileHover={{ y: -1 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/35 bg-[#0B1026]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00D4FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_3px_0_#050814] sm:text-xs"
                >
                  <LuSparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>{COURSE_INFO.provider}</span>
                </motion.span>

                <div className="mt-2.5 text-base leading-snug sm:mt-3 sm:text-xl lg:text-2xl">
                  <AnimatedTagline
                    tagline={COURSE_INFO.tagline}
                    variant="dark"
                    layoutKey="footer"
                  />
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-sm lg:text-base">
                  Join {COURSE_INFO.name} and launch your live{' '}
                  <strong className="text-white">NEXORA</strong> e-commerce
                  website—no coding background required.
                </p>
              </div>

              {/* Right Dock: Stat Card + Action Buttons Aligned Cleanly Together */}
              <div className="flex w-full shrink-0 flex-col gap-2.5 lg:w-auto lg:min-w-[310px]">
                <div className="hidden items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B1026]/75 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] sm:flex">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#0057FF] text-white shadow-sm">
                      <LuGlobe className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                        4 AI Tools • Live URL
                      </p>
                      <p className="font-display text-xs font-extrabold text-white sm:text-sm">
                        NEXORA Precision Tech
                      </p>
                    </div>
                  </div>
                  <span className="rounded-lg bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    Included
                  </span>
                </div>

                {/* 3D Action Buttons (Matching Navbar Button Color) */}
                <div className="grid w-full grid-cols-2 gap-2.5">
                  <MagneticButton
                    onClick={onEnrollClick}
                    shine
                    className="btn-3d-primary group inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white sm:gap-2 sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <LuRocket className="relative z-10 h-4 w-4 shrink-0 sm:h-4.5 sm:w-4.5" />
                    <span className="relative z-10">Enroll • {priceLabel}</span>
                  </MagneticButton>

                  <MagneticButton
                    as="a"
                    href="#curriculum"
                    strength={0.14}
                    className="btn-3d-dark group inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white sm:gap-2 sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <span>Syllabus</span>
                    <LuArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-[5px] sm:h-4 sm:w-4" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Footer Grid — Staggered Reveal */}
        <StaggerContainer
          stagger={0.08}
          className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-8 sm:gap-7 lg:grid-cols-12"
        >
          {/* Brand Column */}
          <StaggerItem className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.06, rotate: -3 }}
                className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md sm:h-12 sm:w-12 sm:rounded-2xl sm:p-1.5"
              >
                <img
                  src={techneestLogo}
                  alt="TechNeest Academy Logo"
                  className="h-full w-full object-contain"
                />
              </motion.div>
              <div>
                <h4 className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
                  {COURSE_INFO.provider}
                </h4>
                <p className="text-[11px] font-semibold text-[#00D4FF] sm:text-xs">
                  {COURSE_INFO.name}
                </p>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-white/65 sm:mt-3.5 sm:text-sm">
              {COURSE_INFO.providerNote}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
              {['Beginner-Friendly', 'Project-Based', 'Live Deployment'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/80 sm:px-3 sm:py-1 sm:text-xs"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            {/* Social Media Icons */}
            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
              {SOCIAL_LINKS.map((social) => {
                const SocialIcon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TechNeest Academy on ${social.name}`}
                    title={social.name}
                    whileHover={{ y: -4, scale: 1.12 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/6 text-white/75 shadow-sm transition-[background-color,border-color,color,box-shadow] duration-200 will-change-transform ${social.hoverClass}`}
                  >
                    <SocialIcon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </StaggerItem>

          {/* Quick Links with Animated Underline */}
          <StaggerItem className="col-span-1 lg:col-span-3">
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-white/90 sm:text-sm">
              Course Sections
            </h5>
            <ul className="mt-2.5 space-y-1.5 sm:mt-3.5 sm:space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline inline-flex items-center gap-1.5 text-xs text-white/65 transition-colors hover:text-[#00D4FF] sm:gap-2 sm:text-sm"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#0057FF]" />
                    <span className="truncate">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Tools Covered */}
          <StaggerItem className="col-span-1 lg:col-span-3">
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-white/90 sm:text-sm">
              AI &amp; Dev Stack
            </h5>
            <ul className="mt-2.5 space-y-2 sm:mt-3.5 sm:space-y-3">
              {FOOTER_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <motion.li
                    key={tool.name}
                    whileHover={{ x: 3 }}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/8 text-[#00D4FF] sm:h-8 sm:w-8">
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <span className="block truncate text-xs font-semibold text-white/90 sm:text-sm">
                        {tool.name}
                      </span>
                      <span className="block truncate text-[10px] text-white/55 sm:text-[11px]">
                        {tool.role}
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </StaggerItem>

          {/* Snapshot Card */}
          <StaggerItem className="col-span-2 lg:col-span-2">
            <h5 className="hidden font-display text-sm font-bold uppercase tracking-wider text-white/90 lg:block">
              Batch Fee
            </h5>
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/5 px-4 py-3 sm:p-4 lg:mt-3.5 lg:block">
              <div>
                <p className="text-[11px] font-medium text-white/60 sm:text-xs">
                  One-Time Course Fee
                </p>
                <div className="mt-0.5 flex items-baseline gap-2 lg:mt-1 lg:block">
                  <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {priceLabel}
                  </p>
                  <p className="flex items-center gap-1 text-[11px] text-[#00D4FF] sm:text-xs lg:mt-2">
                    <LuGlobe className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                    <span>NEXORA Store Included</span>
                  </p>
                </div>
              </div>
              <motion.button
                type="button"
                onClick={onEnrollClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="btn-3d-primary shrink-0 cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold text-white lg:mt-4 lg:w-full"
              >
                Join Course
              </motion.button>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Bottom Copyright */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-white/55 sm:mt-8 sm:flex-row sm:items-center sm:gap-3 sm:pt-5 sm:text-xs">
          <p>
            © {new Date().getFullYear()} {COURSE_INFO.provider}. All rights reserved.
          </p>

          <span className="inline-flex items-center gap-2 pr-14 text-white/65 sm:pr-18">
            Transforming Ideas into Digital Experiences
          </span>
        </div>
      </div>
    </footer>
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanPhoneDigits(value) {
  let digits = String(value || '').replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

export function EnrollModal({
  isOpen,
  onClose,
  courseMeta = { priceLabel: COURSE_INFO.price, available: true, error: '' },
}) {
  const [step, setStep] = useState('details'); // 'details' | 'otp' | 'redirecting'
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [otp, setOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    background: 'Beginner / Non-IT',
  });

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const priceLabel = courseMeta?.priceLabel || COURSE_INFO.price;
  const courseUnavailable = courseMeta?.available === false;

  const validateDetails = () => {
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim().toLowerCase();
    const phoneDigits = cleanPhoneDigits(formData.phone);

    if (trimmedName.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return 'Please enter a valid email address.';
    }
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    return '';
  };

  const handleCheckoutRedirect = (redirectUrl) => {
    if (!isSafeCheckoutRedirect(redirectUrl)) {
      setErrorMsg('Received an invalid checkout redirect URL. Please try again.');
      setStep('details');
      return;
    }
    setStep('redirecting');
    setInfoMsg('Verified! Taking you to TechNeest Academy checkout...');
    window.location.assign(redirectUrl);
  };

  const sendOtpRequest = async () => {
    if (loading) return;
    setErrorMsg('');
    setInfoMsg('');

    if (courseUnavailable) {
      setErrorMsg(courseMeta.error || 'This course is currently unavailable.');
      return;
    }

    const validationError = validateDetails();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/landing/checkout`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: cleanPhoneDigits(formData.phone),
          background: formData.background,
          courseId: TARGET_COURSE_ID,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        if (data.retryAfterSeconds) {
          setResendCooldown(Number(data.retryAfterSeconds));
        }
        setErrorMsg(
          data.message || 'Unable to process checkout. Please try again.'
        );
        return;
      }

      if (data.verified && data.redirectUrl) {
        handleCheckoutRedirect(data.redirectUrl);
        return;
      }

      setStep('otp');
      setOtp('');
      setResendCooldown(30);
      setInfoMsg(
        data.message || `We sent a 6-digit verification code to ${formData.email.trim()}.`
      );
    } catch {
      setErrorMsg(
        'Network error while connecting to TechNeest Academy. Please check your connection and retry.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    await sendOtpRequest();
  };

  const handleVerifyOtpSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg('');

    const cleanedOtp = otp.replace(/\D/g, '');
    if (!/^\d{6}$/.test(cleanedOtp)) {
      setErrorMsg('Please enter the 6-digit OTP sent to your email.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/landing/checkout/verify-otp`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email.trim().toLowerCase(),
            otp: cleanedOtp,
            courseId: TARGET_COURSE_ID,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.redirectUrl) {
        setErrorMsg(data.message || 'Invalid or expired OTP. Please try again.');
        return;
      }

      handleCheckoutRedirect(data.redirectUrl);
    } catch {
      setErrorMsg(
        'Network error during verification. Your details are preserved—please retry.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading || step === 'redirecting') return;
    setErrorMsg('');
    setInfoMsg('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1026]/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />

            <button
              type="button"
              onClick={handleClose}
              disabled={loading || step === 'redirecting'}
              aria-label="Close enrollment modal"
              className="btn-3d-white absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#0B1026]/80 hover:text-[#0B1026] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuX className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              {step === 'redirecting' ? (
                <motion.div
                  key="redirecting"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-cool text-white shadow-lg">
                    <LuShieldCheck className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0B1026]">
                    Verified! Redirecting...
                  </h3>
                  <p className="mt-2 text-sm text-[#0B1026]/70">
                    {infoMsg || 'Opening TechNeest Academy payment gateway...'}
                  </p>
                  <div className="mx-auto mt-5 h-6 w-6 animate-spin rounded-full border-2 border-[#0057FF]/25 border-t-[#0057FF]" />
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: step === 'otp' ? 14 : -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: step === 'otp' ? -14 : 14 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-3 pr-8">
                    <img
                      src={techneestLogo}
                      alt="TechNeest Academy"
                      className="h-10 w-10 shrink-0 rounded-xl border border-[#0B1026]/10 object-contain p-0.5"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B1026] sm:text-xl">
                        {step === 'otp'
                          ? 'Verify Your Email OTP'
                          : `Enroll in ${COURSE_INFO.name}`}
                      </h3>
                      <p className="text-xs font-semibold text-[#0057FF]">
                        {COURSE_INFO.provider} • Course Fee: {priceLabel}
                      </p>
                    </div>
                  </div>

                  {(courseUnavailable || errorMsg) && (
                    <div
                      role="alert"
                      className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                    >
                      {errorMsg || courseMeta.error}
                    </div>
                  )}

                  {infoMsg && !errorMsg && (
                    <div className="mt-4 rounded-xl border border-[#0057FF]/20 bg-[#F0F6FF] px-3.5 py-2.5 text-xs font-semibold text-[#0057FF]">
                      {infoMsg}
                    </div>
                  )}

                  {step === 'details' ? (
                    <form onSubmit={handleDetailsSubmit} className="mt-5 space-y-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1026]/70">
                          Full Name
                        </label>
                        <div className="relative">
                          <LuUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B1026]/40" />
                          <input
                            required
                            type="text"
                            disabled={loading}
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Enter your full name"
                            className="w-full rounded-xl border border-[#0B1026]/15 bg-[#F8FAFF] py-2.5 pl-10 pr-3 text-sm text-[#0B1026] focus:border-[#0057FF] focus:bg-white focus:outline-none disabled:opacity-60"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1026]/70">
                          Email Address
                        </label>
                        <div className="relative">
                          <LuMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B1026]/40" />
                          <input
                            required
                            type="email"
                            disabled={loading}
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-[#0B1026]/15 bg-[#F8FAFF] py-2.5 pl-10 pr-3 text-sm text-[#0B1026] focus:border-[#0057FF] focus:bg-white focus:outline-none disabled:opacity-60"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1026]/70">
                          Phone / WhatsApp
                        </label>
                        <div className="relative">
                          <LuPhone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B1026]/40" />
                          <input
                            required
                            type="tel"
                            disabled={loading}
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="+91 98765 43210"
                            className="w-full rounded-xl border border-[#0B1026]/15 bg-[#F8FAFF] py-2.5 pl-10 pr-3 text-sm text-[#0B1026] focus:border-[#0057FF] focus:bg-white focus:outline-none disabled:opacity-60"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1026]/70">
                          Your Background
                        </label>
                        <select
                          disabled={loading}
                          value={formData.background}
                          onChange={(e) =>
                            setFormData({ ...formData, background: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#0B1026]/15 bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#0B1026] focus:border-[#0057FF] focus:bg-white focus:outline-none disabled:opacity-60"
                        >
                          <option>IT Student</option>
                          <option>Non-IT Student</option>
                          <option>College Student</option>
                          <option>Business Owner</option>
                          <option>Freelancer</option>
                          <option>Working Professional</option>
                          <option>Beginner / Non-IT</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        disabled={loading || courseUnavailable}
                        className="btn-3d-primary mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            <span>Sending Verification OTP...</span>
                          </>
                        ) : (
                          <>
                            <span>Proceed to Checkout ({priceLabel})</span>
                            <LuArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOtpSubmit} className="mt-5 space-y-4">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <label className="text-xs font-bold uppercase tracking-wider text-[#0B1026]/70">
                            6-Digit Email OTP
                          </label>
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => {
                              setStep('details');
                              setErrorMsg('');
                              setInfoMsg('');
                            }}
                            className="cursor-pointer text-xs font-bold text-[#0057FF] hover:underline disabled:opacity-50"
                          >
                            Edit details
                          </button>
                        </div>
                        <input
                          required
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          disabled={loading}
                          value={otp}
                          onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                          }
                          placeholder="Enter 6-digit OTP"
                          className="w-full rounded-xl border border-[#0B1026]/15 bg-[#F8FAFF] px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.4em] text-[#0B1026] focus:border-[#0057FF] focus:bg-white focus:outline-none disabled:opacity-60"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading || otp.length !== 6}
                        className="btn-3d-primary flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            <span>Verifying &amp; Opening Checkout...</span>
                          </>
                        ) : (
                          <>
                            <span>Verify OTP &amp; Pay ({priceLabel})</span>
                            <LuArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <span className="text-[#0B1026]/60">
                          Didn&apos;t receive the code?
                        </span>
                        <button
                          type="button"
                          disabled={loading || resendCooldown > 0}
                          onClick={sendOtpRequest}
                          className="cursor-pointer font-bold text-[#0057FF] hover:underline disabled:cursor-not-allowed disabled:text-[#0B1026]/40"
                        >
                          {resendCooldown > 0
                            ? `Resend OTP in ${resendCooldown}s`
                            : 'Resend OTP'}
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
