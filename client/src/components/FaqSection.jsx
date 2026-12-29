import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuCircleCheck,
  LuCircleHelp,
  LuMinus,
  LuPlus,
  LuRocket,
  LuSearch,
  LuShieldCheck,
  LuSparkles,
  LuX,
} from 'react-icons/lu';
import {
  FadeIn,
  MOTION_EASE,
  MagneticButton,
  ScrollReveal,
  TextReveal,
} from './animations';
import { COURSE_FAQS } from '../data/courseData';

const FAQ_TAGS = [
  'Beginner Info',
  'Tools Stack',
  'NEXORA Project',
  'Career & ROI',
  'Enrollment',
];

export default function FaqSection({ onEnrollClick, priceLabel = '₹999' }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSE_FAQS.map((item, idx) => ({
      ...item,
      num: `0${idx + 1}`,
      tag: FAQ_TAGS[idx] || 'Course Info',
      originalIdx: idx,
    })).filter(
      (item) =>
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white py-6 sm:py-8 lg:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#00D4FF]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-[#6A00F4]/8 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* LEFT: Modern Header + Dark Glass Action Card */}
          <div className="lg:col-span-5">
            <FadeIn direction="down" duration={0.45}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0057FF]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0057FF] sm:px-3.5 sm:text-xs">
                <LuCircleHelp className="h-3.5 w-3.5" />
                Common Questions
              </span>
            </FadeIn>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-2.5 sm:text-4xl">
              <TextReveal
                text="Got Questions? We've Got Clear Answers"
                stagger={0.06}
                highlightWords={['Clear', 'Answers']}
                highlightClassName="text-gradient-cool"
              />
            </h2>
            <FadeIn direction="up" delay={0.1}>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0B1026]/70 sm:mt-2 sm:text-base">
                Everything you need to know before joining AI Website Development
                with TechNeest Academy.
              </p>
            </FadeIn>

            {/* Dark Navy Bento CTA Card */}
            <ScrollReveal variant="scaleIn" delay={0.12}>
              <div className="relative mt-4 overflow-hidden rounded-2xl bg-[#0B1026] p-5 text-white shadow-2xl shadow-[#0057FF]/14 sm:mt-5 sm:rounded-3xl sm:p-6">
                <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#00D4FF]/20 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-[#FF007A]/20 blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                      <LuSparkles className="h-3 w-3" />
                      Ready to Start?
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Batch Open
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-extrabold text-white sm:text-xl">
                    Launch Your First AI Website
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
                    Join now for {priceLabel} and build the complete NEXORA
                    storefront step by step.
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {[
                      'Zero Coding Needed',
                      'NEXORA Precision Tech',
                      'Live on Vercel',
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/6 px-2.5 py-1 text-[10.5px] font-semibold text-white/85"
                      >
                        <LuCircleCheck className="h-3 w-3 text-[#00D4FF]" />
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4">
                    <MagneticButton
                      onClick={onEnrollClick}
                      shine
                      className="btn-3d-primary group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white sm:text-sm"
                    >
                      <LuRocket className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">
                        Enroll Now • {priceLabel}
                      </span>
                      <LuArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-[5px]" />
                    </MagneticButton>
                  </div>

                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10.5px] text-white/55">
                    <LuShieldCheck className="h-3.5 w-3.5 text-[#00D4FF]" />
                    <span>Instant Email OTP Verification • Secure Checkout</span>
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT: Search Bar + Numbered Modern FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="relative mb-3 sm:mb-4">
              <LuSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0B1026]/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. coding, tools, NEXORA, OTP)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-2xl border border-[#0B1026]/10 bg-[#F8FAFF] py-2.5 pr-10 pl-10 text-xs font-medium text-[#0B1026] placeholder:text-[#0B1026]/45 focus:border-[#0057FF] focus:bg-white focus:outline-none sm:py-3 sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0B1026]/8 text-[#0B1026]/60 hover:bg-[#0B1026]/15 hover:text-[#0B1026]"
                >
                  <LuX className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#0B1026]/15 bg-[#F8FAFF] py-8 text-center">
                  <p className="text-xs font-semibold text-[#0B1026]/65 sm:text-sm">
                    No matching questions found for &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-2 cursor-pointer text-xs font-bold text-[#0057FF] hover:underline"
                  >
                    Show all questions
                  </button>
                </div>
              ) : (
                filteredFaqs.map((faq, idx) => {
                  const isOpen = openIndex === faq.originalIdx;
                  const panelId = `faq-panel-${faq.num}`;
                  return (
                    <motion.div
                      key={faq.question}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.36, delay: idx * 0.04, ease: MOTION_EASE }}
                      className={`relative overflow-hidden rounded-2xl border transition-all duration-200 ${
                        isOpen
                          ? 'border-[#0057FF]/40 bg-[#F8FAFF] shadow-lg shadow-[#0057FF]/8 ring-1 ring-[#0057FF]/12'
                          : 'border-[#0B1026]/10 bg-white hover:border-[#0057FF]/28 hover:shadow-sm'
                      }`}
                    >
                      {isOpen && (
                        <motion.span
                          layoutId="faqActiveBar"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setOpenIndex(isOpen ? -1 : faq.originalIdx)
                        }
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-left sm:gap-4 sm:px-5 sm:py-4"
                      >
                        <div className="flex min-w-0 items-start gap-2.5 sm:items-center sm:gap-3.5">
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-extrabold transition-colors sm:mt-0 sm:h-8 sm:w-8 sm:rounded-xl sm:text-xs ${
                              isOpen
                                ? 'bg-gradient-cool text-white shadow-sm'
                                : 'bg-[#F8FAFF] text-[#0057FF] ring-1 ring-[#0B1026]/8'
                            }`}
                          >
                            {faq.num}
                          </span>
                          <div className="min-w-0">
                            <span className="mb-0.5 inline-block rounded-md bg-[#0057FF]/8 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#0057FF] sm:text-[10px]">
                              {faq.tag}
                            </span>
                            <h3 className="font-display text-[13.5px] font-bold leading-snug text-[#0B1026] sm:text-base">
                              {faq.question}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors sm:h-8 sm:w-8 ${
                            isOpen
                              ? 'bg-[#0057FF] text-white shadow-sm'
                              : 'bg-[#0B1026]/6 text-[#0B1026]/70'
                          }`}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isOpen ? (
                              <motion.span
                                key="minus"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.16 }}
                              >
                                <LuMinus className="h-4 w-4" />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="plus"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.16 }}
                              >
                                <LuPlus className="h-4 w-4" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.24,
                              ease: MOTION_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-[#0B1026]/8 bg-white/80 px-4 py-3 text-xs leading-relaxed text-[#0B1026]/75 sm:px-5 sm:py-3.5 sm:text-sm">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
