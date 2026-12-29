import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuCheck,
  LuExternalLink,
  LuGamepad2,
  LuHeadphones,
  LuHeart,
  LuLaptop,
  LuLayers,
  LuLayoutGrid,
  LuMonitor,
  LuScale,
  LuSearch,
  LuShoppingCart,
  LuSmartphone,
  LuSparkles,
  LuStar,
  LuTablet,
  LuTrash2,
  LuWatch,
  LuX,
} from 'react-icons/lu';
import {
  FadeIn,
  MOTION_EASE,
  MagneticButton,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
  isLowPowerDevice,
  prefersReducedMotion,
} from './animations';
import { NEXORA_DEMO_PRODUCTS, NEXORA_FEATURES } from '../data/courseData';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_ICONS = {
  sparkles: LuSparkles,
  grid: LuLayoutGrid,
  layers: LuLayers,
  search: LuSearch,
  heart: LuHeart,
  cart: LuShoppingCart,
};

const PRODUCT_ICONS = {
  headphones: LuHeadphones,
  laptop: LuLaptop,
  watch: LuWatch,
  smartphone: LuSmartphone,
};

const STORE_NAV_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'trending', label: 'Trending' },
  { id: 'Smartphones', label: 'Smartphones' },
  { id: 'Laptops', label: 'Laptops' },
  { id: 'deals', label: 'Deals', isDeal: true },
];

const HERO_SLIDES = [
  {
    eyebrow: 'NEXORA 2026 COLLECTION',
    title: 'Technology That Moves You Forward',
    sub: 'Discover the latest devices built for work, entertainment, and everyday life.',
    cta: 'Explore Collection',
  },
  {
    eyebrow: 'NEXT-GEN 5G FLAGSHIPS',
    title: 'Upgrade Your Everyday',
    sub: 'Pro-grade cameras, titanium frames, and all-day battery performance.',
    cta: 'Shop Smartphones',
  },
  {
    eyebrow: 'HI-RES AUDIO & WEARABLES',
    title: 'Sound Better. Live Smarter.',
    sub: 'Precision acoustics and titanium smartwatches engineered for daily flow.',
    cta: 'Explore Gadgets',
  },
];

const CURATED_CATEGORIES = [
  { name: 'Smartphones', icon: LuSmartphone },
  { name: 'Laptops', icon: LuLaptop },
  { name: 'Tablets', icon: LuTablet },
  { name: 'Headphones', icon: LuHeadphones },
  { name: 'Smart Watches', icon: LuWatch },
  { name: 'Gaming', icon: LuGamepad2 },
];

export default function NexoraProjectSection() {
  const sectionRef = useRef(null);
  const mockupRef = useRef(null);

  const [storeTab, setStoreTab] = useState('home'); // 'home' | 'trending' | 'Smartphones' | 'Laptops' | 'deals'
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartIds, setCartIds] = useState([1]);
  const [wishlistIds, setWishlistIds] = useState([1, 3]);
  const [compareIds, setCompareIds] = useState([1, 2]);
  const [cartOpen, setCartOpen] = useState(false);
  const [previewDevice, setPreviewDevice] = useState('desktop'); // 'desktop' | 'mobile'

  useEffect(() => {
    // Removed continuous scroll-scrub scale/rotateX on the complex store mockup for crisp 60fps scroll
    return undefined;
  }, []);

  useEffect(() => {
    if (storeTab !== 'home') return undefined;
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [storeTab]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEXORA_DEMO_PRODUCTS.filter((p) => {
      const matchTab =
        storeTab === 'home' ||
        storeTab === 'trending' ||
        (storeTab === 'deals'
          ? parseInt(p.discount.replace(/\D/g, ''), 10) >= 15
          : p.category === storeTab);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [storeTab, searchQuery]);

  const cartProducts = useMemo(
    () => NEXORA_DEMO_PRODUCTS.filter((p) => cartIds.includes(p.id)),
    [cartIds]
  );

  const cartTotal = useMemo(
    () => cartProducts.reduce((sum, item) => sum + item.price, 0),
    [cartProducts]
  );

  const compareProducts = useMemo(
    () => NEXORA_DEMO_PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const toggleCart = (id) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleWishlist = (id) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const activeSlide = HERO_SLIDES[heroSlideIdx];

  return (
    <section
      id="project"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-[#0B1026]/8 bg-gradient-to-b from-white via-[#F8FAFF] to-white py-6 text-[#0B1026] sm:py-8 lg:py-9"
    >
      {/* Static Soft Light Ambient Glows matching NEXORA White/Blue Theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#00D4FF]/12 blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* LEFT: Balanced Light Narrative + Blueprint (Matches Right Height Cleanly) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <div>
              <FadeIn direction="down" duration={0.45}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2563EB] sm:px-3.5 sm:text-xs">
                  <LuSparkles className="h-3.5 w-3.5" />
                  Practical Project
                </span>
              </FadeIn>

              <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
                <TextReveal
                  text="Build NEXORA — Precision Electronics & Modern Tech Store"
                  stagger={0.055}
                  highlightWords={['NEXORA']}
                  highlightClassName="bg-gradient-to-r from-[#2563EB] via-[#0057FF] to-[#00D4FF] bg-clip-text text-transparent"
                />
              </h2>

              <FadeIn direction="up" delay={0.1}>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0B1026]/72 sm:mt-3 sm:text-base lg:text-[17px]">
                  You won&apos;t just watch theory—you will build and deploy the
                  complete{' '}
                  <strong className="text-[#0B1026]">
                    NEXORA — Precision Tech
                  </strong>{' '}
                  e-commerce storefront with curated departments, deals, compare
                  bar, wishlist, and cart using AI tools.
                </p>
              </FadeIn>

              <StaggerContainer
                stagger={0.06}
                className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-2.5"
              >
                {NEXORA_FEATURES.map((feat) => {
                  const Icon = FEATURE_ICONS[feat.iconKey] || LuCheck;
                  return (
                    <StaggerItem key={feat.label} y={12}>
                      <motion.div
                        whileHover={{
                          y: -2,
                          borderColor: 'rgba(37, 99, 235, 0.45)',
                        }}
                        className="flex items-center gap-2 rounded-xl border border-[#0B1026]/10 bg-white px-2.5 py-2 text-xs font-semibold text-[#0B1026]/90 shadow-2xs sm:gap-3 sm:px-3 sm:py-2.5 sm:text-sm"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0057FF] text-white shadow-xs sm:h-8 sm:w-8">
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </span>
                        <span className="truncate">{feat.label}</span>
                      </motion.div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>

            {/* Clean Light Blueprint Card matching NEXORA Precision Tech */}
            <div className="rounded-2xl border border-[#0B1026]/10 bg-white p-3.5 shadow-sm sm:p-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#0B1026]/8 pb-2.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB] sm:text-[11px]">
                  Storefront Build Blueprint
                </span>
                <span className="rounded-full bg-[#2563EB]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#2563EB]">
                  NEXORA Architecture
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {[
                  {
                    step: '01',
                    title: 'Hero Carousel & 8 Curated Departments',
                    sub: 'Promo slides + Smartphones, Laptops, Tablets, Audio & Gaming',
                    action: () => setStoreTab('home'),
                  },
                  {
                    step: '02',
                    title: 'Smart Search, Deals Filter & Compare Bar',
                    sub: 'Instant device filtering & 3-product spec comparison bar',
                    action: () => setStoreTab('deals'),
                  },
                  {
                    step: '03',
                    title: 'Wishlist Hearts, Cart Drawer & Live URL',
                    sub: 'Interactive cart pricing updates & Vercel deployment',
                    action: () => setCartOpen(true),
                  },
                ].map((layer) => (
                  <button
                    key={layer.step}
                    type="button"
                    onClick={layer.action}
                    className="group flex w-full cursor-pointer items-start gap-2.5 rounded-xl border border-[#0B1026]/8 bg-[#F8FAFF] p-2.5 text-left transition-colors hover:border-[#2563EB]/35 hover:bg-blue-50/40"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/12 font-mono text-[10px] font-extrabold text-[#2563EB]">
                      {layer.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#0B1026] group-hover:text-[#2563EB]">
                        {layer.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#0B1026]/65">
                        {layer.sub}
                      </p>
                    </div>
                    <LuArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0B1026]/30 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#0B1026]/8 pt-2.5">
                <span className="text-[10.5px] font-semibold text-[#0B1026]/55">
                  Try live preview:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      label: 'Home Slides',
                      active: storeTab === 'home',
                      onClick: () => setStoreTab('home'),
                    },
                    {
                      label: 'Hot Deals',
                      active: storeTab === 'deals',
                      onClick: () => setStoreTab('deals'),
                    },
                    {
                      label: 'Mobile View',
                      active: previewDevice === 'mobile',
                      onClick: () =>
                        setPreviewDevice((prev) =>
                          prev === 'mobile' ? 'desktop' : 'mobile'
                        ),
                    },
                  ].map((pill) => (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={pill.onClick}
                      className={`cursor-pointer rounded-lg border px-2 py-1 text-[10px] font-bold transition-colors ${
                        pill.active
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border-[#0B1026]/12 bg-[#F8FAFF] text-[#0B1026]/75 hover:border-[#2563EB]/40 hover:text-[#2563EB]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0B1026]/10 bg-white px-3.5 py-3 shadow-2xs">
              <MagneticButton
                as="a"
                href="https://nexora-omega-jade.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                shine
                className="btn-3d-primary group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white sm:text-sm"
              >
                <LuExternalLink className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Open Live NEXORA Site</span>
                <LuArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:translate-x-[5px]" />
              </MagneticButton>

              <p className="text-[11px] font-medium text-[#0B1026]/60 sm:text-xs">
                Test filters, compare, wishlist &amp; cart!
              </p>
            </div>
          </div>

          {/* RIGHT: Clean White/Blue NEXORA Storefront Preview (Matching nexora-omega-jade.vercel.app) */}
          <div
            className="flex min-w-0 flex-col lg:col-span-7"
            style={{ perspective: 1200 }}
          >
            <div ref={mockupRef} className="h-full">
              <SpotlightCard
                spotlightColor="rgba(37, 99, 235, 0.08)"
                className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#0B1026]/12 bg-[#F8FAFC] shadow-2xl shadow-[#0057FF]/12 sm:rounded-3xl"
              >
                {/* Browser Chrome */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3">
                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF007A] sm:h-3 sm:w-3" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFB800] sm:h-3 sm:w-3" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] sm:h-3 sm:w-3" />
                  </div>

                  <a
                    href="https://nexora-omega-jade.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-center font-mono text-[10px] text-slate-600 hover:border-[#2563EB]/40 hover:text-[#2563EB] sm:max-w-[260px] sm:px-3 sm:text-[11px]"
                  >
                    https://nexora-omega-jade.vercel.app/
                  </a>

                  <div className="flex shrink-0 items-center gap-2">
                    <div className="hidden items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-100 p-0.5 sm:inline-flex">
                      {[
                        { id: 'desktop', icon: LuMonitor, label: 'Web' },
                        { id: 'mobile', icon: LuSmartphone, label: 'Mobile' },
                      ].map((mode) => {
                        const ModeIcon = mode.icon;
                        const active = previewDevice === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setPreviewDevice(mode.id)}
                            aria-label={`Preview NEXORA in ${mode.label} mode`}
                            className={`relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold transition-colors ${
                              active
                                ? 'text-white'
                                : 'text-slate-600 hover:text-[#0B1026]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="nexoraDeviceSwitch"
                                transition={{
                                  type: 'spring',
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-md bg-[#2563EB]"
                              />
                            )}
                            <span className="relative z-10 flex items-center gap-1">
                              <ModeIcon className="h-3 w-3" />
                              <span>{mode.label}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <motion.button
                      type="button"
                      onClick={() => setCartOpen((prev) => !prev)}
                      whileTap={{ scale: 0.94 }}
                      aria-label="Toggle preview cart"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <LuShoppingCart className="h-3.5 w-3.5" />
                      <motion.span
                        key={cartIds.length}
                        initial={{ scale: 1.35 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                      >
                        {cartIds.length}
                      </motion.span>
                    </motion.button>
                  </div>
                </div>

                {/* Inner Device Wrapper */}
                <motion.div
                  layout
                  transition={{ duration: 0.3, ease: MOTION_EASE }}
                  className={`relative z-10 mx-auto ${
                    previewDevice === 'mobile'
                      ? 'my-4 max-w-[340px] overflow-hidden rounded-[26px] border-2 border-slate-300 bg-[#F8FAFC] shadow-2xl'
                      : 'flex w-full flex-1 flex-col justify-between'
                  }`}
                >
                  <div>
                    {previewDevice === 'mobile' && (
                      <div className="bg-slate-900 py-2">
                        <div className="mx-auto h-1.5 w-14 rounded-full bg-white/25" />
                      </div>
                    )}

                    {/* Top Announcement Strip (Official NEXORA Dark Slate Bar) */}
                    <div className="flex items-center justify-between gap-2 bg-[#0B1026] px-3 py-1.5 text-[10px] text-white/85 sm:px-4">
                      <span className="hidden items-center gap-1.5 font-medium sm:inline-flex">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                        Official Electronics Store
                      </span>
                      <span className="mx-auto truncate font-medium sm:mx-0">
                        Free shipping on orders above ₹999
                      </span>
                      <span className="hidden text-[9.5px] font-semibold text-[#38BDF8] sm:inline">
                        Track Order
                      </span>
                    </div>

                    {/* Interactive Mini Cart Drawer */}
                    <AnimatePresence>
                      {cartOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: MOTION_EASE }}
                          className="overflow-hidden border-b border-slate-200 bg-white"
                        >
                          <div className="p-3.5 sm:px-5 sm:py-4">
                            <div className="flex items-center justify-between">
                              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                                NEXORA Cart ({cartProducts.length} items)
                              </span>
                              <button
                                type="button"
                                onClick={() => setCartOpen(false)}
                                className="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Close cart preview"
                              >
                                <LuX className="h-4 w-4" />
                              </button>
                            </div>

                            {cartProducts.length === 0 ? (
                              <p className="mt-2 text-xs text-slate-500">
                                Your cart is empty. Click &ldquo;Add to Cart&rdquo; on any
                                product below!
                              </p>
                            ) : (
                              <div className="mt-2.5 space-y-2">
                                {cartProducts.map((item) => (
                                  <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                                  >
                                    <span className="truncate font-semibold text-[#0B1026]">
                                      {item.name}
                                    </span>
                                    <div className="flex shrink-0 items-center gap-3">
                                      <span className="font-mono font-bold text-[#2563EB]">
                                        ₹{item.price.toLocaleString('en-IN')}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => toggleCart(item.id)}
                                        className="cursor-pointer text-slate-400 hover:text-[#EF4444]"
                                        aria-label={`Remove ${item.name}`}
                                      >
                                        <LuTrash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                                <div className="flex items-center justify-between pt-1 text-xs font-bold">
                                  <span className="text-slate-600">
                                    Estimated Total
                                  </span>
                                  <span className="font-display text-sm text-[#0B1026]">
                                    ₹{cartTotal.toLocaleString('en-IN')}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* White Storefront Header & Search/Tabs */}
                    <div className="border-b border-slate-200 bg-white p-3 sm:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] font-display text-xs font-extrabold text-white">
                            N
                          </div>
                          <div className="leading-none">
                            <span className="block font-display text-sm font-extrabold tracking-wider text-[#0B1026] sm:text-base">
                              NEXORA
                            </span>
                            <span className="block text-[8px] font-bold uppercase tracking-widest text-[#2563EB]">
                              Precision Tech
                            </span>
                          </div>
                        </div>

                        <div className="order-3 w-full sm:order-2 sm:max-w-[230px] sm:flex-1">
                          <div className="relative">
                            <LuSearch className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => {
                                setSearchQuery(e.target.value);
                                if (storeTab === 'home' && e.target.value.trim()) {
                                  setStoreTab('trending');
                                }
                              }}
                              placeholder="Search iPhone, Galaxy, MacBook..."
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-[#0B1026] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="order-2 flex items-center gap-1.5 sm:order-3">
                          <span className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-700 sm:inline-flex">
                            <LuScale className="h-3 w-3 text-[#2563EB]" />
                            <span>{compareIds.length}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-700">
                            <LuHeart className="h-3 w-3 text-[#EF4444]" />
                            <span>{wishlistIds.length}</span>
                          </span>
                        </div>
                      </div>

                      {/* Store Sub-Nav Tabs */}
                      <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5">
                        {STORE_NAV_TABS.map((tab) => {
                          const isActive = storeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setStoreTab(tab.id)}
                              className={`relative shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs ${
                                isActive
                                  ? 'text-white'
                                  : tab.isDeal
                                    ? 'bg-red-50 text-[#EF4444] hover:bg-red-100'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="nexoraCategoryPill"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 380,
                                    damping: 30,
                                  }}
                                  className={`absolute inset-0 rounded-lg sm:rounded-xl ${
                                    tab.isDeal ? 'bg-[#EF4444]' : 'bg-[#2563EB]'
                                  }`}
                                />
                              )}
                              <span className="relative z-10">{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Storefront Body */}
                    <div className="p-3 sm:p-4">
                      {storeTab === 'home' && !searchQuery.trim() && (
                        <div className="mb-4 space-y-3">
                          {/* Clean Light Hero Carousel Card */}
                          <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-blue-50/70 to-indigo-50/80 p-4 shadow-xs">
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={heroSlideIdx}
                                initial={{ opacity: 0, x: 12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -12 }}
                                transition={{ duration: 0.26, ease: MOTION_EASE }}
                                className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
                              >
                                <div className="max-w-xs">
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#2563EB]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                                    {activeSlide.eyebrow}
                                  </span>
                                  <h4 className="mt-1.5 font-display text-base font-extrabold leading-tight text-[#0B1026] sm:text-lg">
                                    {activeSlide.title}
                                  </h4>
                                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                                    {activeSlide.sub}
                                  </p>
                                  <div className="mt-2.5 flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setStoreTab('trending')}
                                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-[10.5px] font-bold text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
                                    >
                                      <span>{activeSlide.cta}</span>
                                      <LuArrowRight className="h-3 w-3" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setStoreTab('deals')}
                                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[10.5px] font-bold text-[#0B1026] hover:border-[#2563EB]/40"
                                    >
                                      View Deals
                                    </button>
                                  </div>
                                </div>

                                <div className="hidden shrink-0 items-end gap-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xs sm:flex">
                                  <div className="flex h-12 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                                    <LuSmartphone className="h-5 w-5" />
                                  </div>
                                  <div className="flex h-16 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0057FF] text-white shadow-sm">
                                    <LuLaptop className="h-8 w-8" />
                                  </div>
                                  <div className="flex h-11 w-10 items-center justify-center rounded-lg bg-red-50 text-[#EF4444]">
                                    <LuHeadphones className="h-5 w-5" />
                                  </div>
                                </div>
                              </motion.div>
                            </AnimatePresence>

                            <div className="mt-2.5 flex justify-center gap-1.5">
                              {HERO_SLIDES.map((s, idx) => (
                                <button
                                  key={s.eyebrow}
                                  type="button"
                                  onClick={() => setHeroSlideIdx(idx)}
                                  aria-label={`Slide ${idx + 1}`}
                                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                                    idx === heroSlideIdx
                                      ? 'w-5 bg-[#2563EB]'
                                      : 'w-1.5 bg-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          {/* Curated Departments Strip */}
                          <div
                            className={`grid gap-1.5 ${
                              previewDevice === 'mobile'
                                ? 'grid-cols-3'
                                : 'grid-cols-3 sm:grid-cols-6'
                            }`}
                          >
                            {CURATED_CATEGORIES.map((cat) => {
                              const CatIcon = cat.icon;
                              return (
                                <button
                                  key={cat.name}
                                  type="button"
                                  onClick={() =>
                                    setStoreTab(
                                      cat.name === 'Smartphones' ||
                                        cat.name === 'Laptops'
                                        ? cat.name
                                        : 'trending'
                                    )
                                  }
                                  className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-2 text-center shadow-2xs transition-colors hover:border-[#2563EB]/45 hover:bg-blue-50/40"
                                >
                                  <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                                    <CatIcon className="h-3.5 w-3.5" />
                                  </div>
                                  <p className="mt-1 truncate text-[10px] font-bold text-[#0B1026]">
                                    {cat.name}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Trending Right Now Header */}
                      <div className="mb-2.5 flex items-center justify-between">
                        <div>
                          <span className="block text-[9px] font-bold uppercase tracking-wider text-[#2563EB]">
                            Most Wanted Hardware
                          </span>
                          <h5 className="font-display text-sm font-extrabold text-[#0B1026]">
                            {storeTab === 'deals'
                              ? 'Hot Deals & Discounts'
                              : storeTab === 'Smartphones' || storeTab === 'Laptops'
                                ? storeTab
                                : 'Trending Right Now'}
                          </h5>
                        </div>
                        <span className="font-mono text-[10px] text-slate-500">
                          {filteredProducts.length} items
                        </span>
                      </div>

                      {/* Product Cards Grid */}
                      <div
                        className={`grid gap-2.5 ${
                          previewDevice === 'mobile'
                            ? 'grid-cols-1'
                            : 'grid-cols-2 sm:grid-cols-3'
                        }`}
                      >
                        <AnimatePresence mode="popLayout">
                          {filteredProducts.length === 0 ? (
                            <motion.div
                              key="empty"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white py-6 text-center text-xs text-slate-500"
                            >
                              No NEXORA products match your filter.
                            </motion.div>
                          ) : (
                            filteredProducts
                              .slice(0, storeTab === 'home' ? 3 : 6)
                              .map((product) => {
                                const ProductIcon =
                                  PRODUCT_ICONS[product.iconKey] || LuSmartphone;
                                const inCart = cartIds.includes(product.id);
                                const wishlisted = wishlistIds.includes(product.id);
                                const compared = compareIds.includes(product.id);

                                return (
                                  <motion.div
                                    layout
                                    key={product.id}
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.92 }}
                                    transition={{ duration: 0.22 }}
                                    whileHover={{ y: -3 }}
                                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs transition-all hover:border-[#2563EB]/45 hover:shadow-md sm:rounded-2xl sm:p-3"
                                  >
                                    <div>
                                      <div className="relative flex h-20 items-center justify-center rounded-xl bg-slate-50">
                                        <div className="absolute top-1.5 left-1.5 flex flex-col gap-1">
                                          <span className="inline-block w-fit rounded-full bg-[#EF4444] px-1.5 py-0.5 text-[8.5px] font-bold text-white">
                                            {product.discount}
                                          </span>
                                          <span className="inline-block rounded-full bg-blue-50 px-1.5 py-0.5 text-[8.5px] font-bold text-[#2563EB]">
                                            {product.badge}
                                          </span>
                                        </div>

                                        <div className="absolute top-1.5 right-1.5 flex flex-col gap-1">
                                          <button
                                            type="button"
                                            onClick={() => toggleWishlist(product.id)}
                                            aria-label={`Wishlist ${product.name}`}
                                            className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                                              wishlisted
                                                ? 'border-red-200 bg-red-50 text-[#EF4444]'
                                                : 'border-slate-200 bg-white text-slate-400 hover:text-[#EF4444]'
                                            }`}
                                          >
                                            <LuHeart
                                              className={`h-3 w-3 ${
                                                wishlisted ? 'fill-[#EF4444]' : ''
                                              }`}
                                            />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => toggleCompare(product.id)}
                                            aria-label={`Compare ${product.name}`}
                                            className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                                              compared
                                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                                : 'border-slate-200 bg-white text-slate-400 hover:text-[#2563EB]'
                                            }`}
                                          >
                                            <LuScale className="h-3 w-3" />
                                          </button>
                                        </div>

                                        <ProductIcon className="h-8 w-8 text-[#2563EB]" />
                                      </div>

                                      <span className="mt-2 block text-[9px] font-bold uppercase tracking-wider text-[#2563EB]">
                                        {product.brand}
                                      </span>
                                      <h6 className="truncate font-display text-xs font-bold text-[#0B1026]">
                                        {product.name}
                                      </h6>
                                      <div className="mt-0.5 flex items-center gap-1 text-[10px]">
                                        <LuStar className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                                        <span className="font-bold text-[#0B1026]">
                                          {product.rating}
                                        </span>
                                        <span className="text-slate-400">
                                          ({product.reviews})
                                        </span>
                                      </div>
                                    </div>

                                    <div className="mt-2">
                                      <div className="flex items-baseline gap-1.5">
                                        <span className="font-display text-xs font-extrabold text-[#0B1026] sm:text-sm">
                                          ₹{product.price.toLocaleString('en-IN')}
                                        </span>
                                        <span className="text-[10px] text-slate-400 line-through">
                                          ₹{product.mrp.toLocaleString('en-IN')}
                                        </span>
                                      </div>

                                      <motion.button
                                        type="button"
                                        whileTap={{ scale: 0.94 }}
                                        onClick={() => toggleCart(product.id)}
                                        className={`mt-2 flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg py-1.5 text-[10.5px] font-bold transition-colors ${
                                          inCart
                                            ? 'bg-[#2563EB] text-white'
                                            : 'bg-[#0B1026] text-white hover:bg-[#2563EB]'
                                        }`}
                                      >
                                        {inCart ? (
                                          <>
                                            <LuCheck className="h-3 w-3 stroke-[3]" />
                                            <span>Added to Cart</span>
                                          </>
                                        ) : (
                                          <>
                                            <LuShoppingCart className="h-3 w-3" />
                                            <span>Add to Cart</span>
                                          </>
                                        )}
                                      </motion.button>
                                    </div>
                                  </motion.div>
                                );
                              })
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Persistent Compare Bar Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-3 py-2 text-[10px] sm:px-4">
                    <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden text-slate-700">
                      <LuScale className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span className="shrink-0 font-bold text-[#0B1026]">
                        Compare ({compareProducts.length}/3):
                      </span>
                      <span className="truncate text-slate-500">
                        {compareProducts.map((p) => p.name).join(' • ') || 'None'}
                      </span>
                    </div>

                    <a
                      href="https://nexora-omega-jade.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 rounded-md bg-[#2563EB] px-2.5 py-1 font-mono text-[10px] font-bold text-white hover:bg-[#1D4ED8]"
                    >
                      Compare Now ↗
                    </a>
                  </div>
                </motion.div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
