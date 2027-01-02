import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuBookOpen,
  LuIndianRupee,
  LuLayers,
  LuMenu,
  LuRocket,
  LuShoppingCart,
  LuSparkles,
  LuUsers,
  LuVideo,
  LuWrench,
  LuX,
} from 'react-icons/lu';
import { MOTION_EASE, MagneticButton, ScrollProgress } from './animations';
import techneestLogo from '../assets/techneest-logo.jpg';

const NAV_LINKS = [
  { label: 'About', sub: 'Course overview', href: '#about', id: 'about', icon: LuBookOpen, accent: 'from-[#00D4FF] to-[#0057FF]' },
  { label: 'Audience', sub: 'Who can join', href: '#audience', id: 'audience', icon: LuUsers, accent: 'from-[#FF007A] to-[#FF6B00]' },
  { label: 'Tools', sub: '4 AI & dev tools', href: '#tools', id: 'tools', icon: LuWrench, accent: 'from-[#0057FF] to-[#6A00F4]' },
  { label: 'Curriculum', sub: '5 modules • 10 lec', href: '#curriculum', id: 'curriculum', icon: LuLayers, accent: 'from-[#6A00F4] to-[#FF007A]' },
  { label: 'NEXORA', sub: 'Precision Tech store', href: '#project', id: 'project', icon: LuShoppingCart, accent: 'from-[#00D4FF] to-[#6A00F4]' },
  { label: 'Stories', sub: 'Video testimonials', href: '#testimonials', id: 'testimonials', icon: LuVideo, accent: 'from-[#FF007A] to-[#6A00F4]' },
  { label: 'Pricing', sub: 'Course fee', href: '#pricing', id: 'pricing', icon: LuIndianRupee, accent: 'from-[#FFB800] to-[#FF6B00]' },
];

const drawerContainer = {
  hidden: { x: '104%', opacity: 0.6 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.03,
      delayChildren: 0.04,
    },
  },
  exit: {
    x: '104%',
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

const bentoTileVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Navbar({ onEnrollClick, priceLabel = '₹999' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafPending = false;

    const updateNavState = () => {
      rafPending = false;
      const y = window.scrollY || 0;
      const nextScrolled = y > 16;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const offset = 150;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = link.id;
          }
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: MOTION_EASE }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#0B1026]/10 bg-white/95 shadow-md shadow-[#0057FF]/6 backdrop-blur-md'
            : 'border-[#0B1026]/8 bg-white/92 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between px-3 py-3 sm:px-5 lg:px-6">
          {/* Brand */}
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057FF]"
          >
            <motion.div
              whileHover={{ scale: 1.08, rotate: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-[#0B1026]/10 bg-white p-1 shadow-sm"
            >
              <img
                src={techneestLogo}
                alt="TechNeest Academy Logo"
                className="h-full w-full object-contain"
              />
            </motion.div>
            <div className="leading-tight">
              <span className="block font-display text-base font-bold tracking-tight text-[#0B1026] sm:text-lg">
                TechNeest Academy
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0057FF]">
                <span>AI Website Development</span>
                <span className="hidden items-center gap-1 rounded-full bg-[#00D4FF]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#0057FF] sm:inline-flex">
                  <LuSparkles className="h-2.5 w-2.5" />
                  Live
                </span>
              </span>
            </div>
          </a>

          {/* Desktop Nav with Sequential Fade-In + Hover Underline + Active Pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 rounded-full border border-[#0B1026]/8 bg-[#F8FAFF]/90 p-1 lg:flex"
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeId === link.id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.1 + idx * 0.045,
                    ease: MOTION_EASE,
                  }}
                  className={`group relative rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#0057FF]'
                      : 'text-[#0B1026]/75 hover:text-[#0057FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white shadow-xs ring-1 ring-[#0057FF]/15"
                    />
                  )}
                  <span className="link-underline relative z-10">
                    {link.id === 'project' ? 'NEXORA Project' : link.label}
                  </span>
                </motion.a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <MagneticButton
              onClick={onEnrollClick}
              shine
              className="btn-3d-primary group hidden cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white sm:inline-flex"
            >
              <span className="relative z-10">Enroll • {priceLabel}</span>
              <LuArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-[5px]" />
            </MagneticButton>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="btn-3d-white inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#0B1026] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <LuX className="h-5 w-5 text-[#FF007A]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <LuMenu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Scroll Progress Indicator */}
        <ScrollProgress />
      </motion.header>

      {/* Dark Slide-Over Bento Mobile Drawer (Pinned Header + Scrollable Body + Pinned CTA) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-[#0B1026]/65 lg:hidden"
            />

            <motion.aside
              variants={drawerContainer}
              initial="hidden"
              animate="visible"
              exit="exit"
              data-lenis-prevent
              aria-label="Mobile navigation drawer"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 95% 4%, rgba(0, 212, 255, 0.16), transparent 42%), radial-gradient(circle at 8% 96%, rgba(255, 0, 122, 0.14), transparent 42%)',
              }}
              className="fixed top-2 right-2 bottom-2 z-[60] flex max-h-[calc(100dvh-16px)] w-[min(88vw,345px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B1026] text-white shadow-2xl shadow-black/60 lg:hidden"
            >
              {/* Pinned Top Header */}
              <div className="relative shrink-0 border-b border-white/10 px-4 pt-3.5 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
                      <img
                        src={techneestLogo}
                        alt="TechNeest Academy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-white">
                        TechNeest Academy
                      </p>
                      <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#00D4FF]">
                        Quick Navigation
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88, rotate: 90 }}
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation drawer"
                    className="btn-3d-dark inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white/85 hover:text-white"
                  >
                    <LuX className="h-4.5 w-4.5" />
                  </motion.button>
                </div>
              </div>

              {/* Scrollable Middle Bento Navigation */}
              <div className="relative min-h-0 flex-1 overflow-y-auto px-4 py-3">
                <div className="grid grid-cols-2 gap-2">
                  {NAV_LINKS.map((link, idx) => {
                    const Icon = link.icon;
                    const isActive = activeId === link.id;
                    const spanFull =
                      NAV_LINKS.length % 2 === 1 && idx === NAV_LINKS.length - 1;
                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        variants={bentoTileVariants}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setMobileOpen(false)}
                        className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-2.5 transition-colors ${
                          spanFull ? 'col-span-2' : ''
                        } ${
                          isActive
                            ? 'border-[#00D4FF]/60 bg-white/14 shadow-lg shadow-[#00D4FF]/15'
                            : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`flex h-7.5 w-7.5 items-center justify-center rounded-xl bg-gradient-to-br ${link.accent} text-white shadow-md`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-sm shadow-[#00D4FF]" />
                          )}
                        </div>

                        <div className="mt-2">
                          <p className="font-display text-xs font-bold text-white">
                            {link.label}
                          </p>
                          <p className="mt-0.5 truncate text-[10px] text-white/55">
                            {link.sub}
                          </p>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>

                <motion.div
                  variants={bentoTileVariants}
                  className="mt-2.5 flex flex-wrap gap-1.5"
                >
                  {['Zero Coding Needed', '4 AI Tools', 'NEXORA Store'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold text-white/75"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </motion.div>
              </div>

              {/* Pinned Bottom Enroll CTA */}
              <motion.div
                variants={bentoTileVariants}
                className="relative shrink-0 px-4 pt-1 pb-3.5"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#131C44] via-[#17194A] to-[#261242] p-3.5">
                  <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1" />
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                        Beginner-Friendly Course
                      </p>
                      <p className="mt-0.5 truncate font-display text-sm font-extrabold text-white">
                        AI Website Development
                      </p>
                    </div>
                    <span className="shrink-0 rounded-xl bg-[#FFB800]/20 px-2.5 py-1 font-display text-xs font-extrabold text-[#FFB800]">
                      {priceLabel}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setMobileOpen(false);
                      onEnrollClick();
                    }}
                    className="btn-3d-primary mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
                  >
                    <LuRocket className="h-4 w-4" />
                    <span>Enroll Now • {priceLabel}</span>
                    <LuArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
