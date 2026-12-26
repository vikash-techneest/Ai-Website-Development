import React, { useEffect, useState } from 'react';
import {
  LuArrowRight,
  LuCircleCheck,
  LuGlobe,
  LuHeart,
  LuIndianRupee,
  LuMail,
  LuPhone,
  LuRocket,
  LuShieldCheck,
  LuSparkles,
  LuUser,
  LuX,
} from 'react-icons/lu';
import { RiOpenaiFill, RiSparkling2Fill } from 'react-icons/ri';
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

export function PricingSection({ onEnrollClick, priceLabel = COURSE_INFO.price }) {
  return (
    <section id="pricing" className="bg-mesh-light py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <div data-aos="fade-up" className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFB800]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
            <LuIndianRupee className="h-3.5 w-3.5" />
            Course Pricing
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-3 sm:text-4xl">
            Simple, Accessible Pricing for Everyone
          </h2>
          <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
            Start building and deploying real AI-powered websites with{' '}
            <strong className="text-[#0B1026]">{COURSE_INFO.provider}</strong>.
          </p>
        </div>

        {/* Full-width responsive Pricing Showcase on Desktop, compact stack on Mobile */}
        <div
          data-aos="zoom-in-up"
          data-aos-delay="100"
          className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-6"
        >
          {/* Left Dark Price Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0B1026] p-6 text-white shadow-2xl shadow-[#0057FF]/15 sm:p-8 lg:col-span-5">
            {/* Top gradient ribbon & subtle glows */}
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A]" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#00D4FF]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#FF007A]/20 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#00D4FF]">
                  <LuSparkles className="h-3.5 w-3.5" />
                  <span>Complete Course Access</span>
                </div>
                <span className="rounded-full bg-[#FFB800]/20 px-3 py-1 text-[11px] font-bold text-[#FFB800]">
                  One-Time Fee
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                  {priceLabel}
                </span>
                <span className="text-sm font-semibold text-white/60">
                  / full course
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Covers ChatGPT, Google Antigravity, GitHub, Vercel &amp; the
                complete <strong className="text-white">NEXORA</strong>{' '}
                Electronic Store E-commerce project.
              </p>

              {/* Quick value stats */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 border-y border-white/10 py-4 text-center">
                <div>
                  <p className="font-display text-lg font-extrabold text-[#00D4FF]">
                    {CURRICULUM_SUMMARY.totalModules}
                  </p>
                  <p className="text-[11px] text-white/65">
                    Modules ({CURRICULUM_SUMMARY.totalLectures} Lectures)
                  </p>
                </div>
                <div className="border-x border-white/10">
                  <p className="font-display text-lg font-extrabold text-[#FFB800]">
                    4
                  </p>
                  <p className="text-[11px] text-white/65">AI &amp; Dev Tools</p>
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-[#FF007A]">
                    1
                  </p>
                  <p className="text-[11px] text-white/65">Live Project</p>
                </div>
              </div>
            </div>

            <div className="relative mt-6">
              <button
                type="button"
                onClick={onEnrollClick}
                className="btn-3d-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold text-white"
              >
                <LuRocket className="h-5 w-5" />
                <span>Enroll Now for {priceLabel}</span>
                <LuArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-xs text-white/55">
                No prior coding knowledge required • {COURSE_INFO.provider}
              </p>
            </div>
          </div>

          {/* Right Included Features Bento Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#0057FF]/15 bg-white p-6 shadow-xl shadow-[#0057FF]/8 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0057FF]">
                    Course Benefits &amp; Inclusions
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-[#0B1026] sm:text-2xl">
                    Everything Included in This Fee
                  </h3>
                </div>

                <div className="hidden items-center gap-2 rounded-xl border border-[#0B1026]/10 bg-[#F8FAFF] px-3 py-1.5 sm:inline-flex">
                  <img
                    src={techneestLogo}
                    alt="TechNeest Academy"
                    className="h-6 w-6 rounded-md object-contain"
                  />
                  <span className="text-xs font-bold text-[#0B1026]">
                    {COURSE_INFO.provider}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {COURSE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#0B1026]/8 bg-[#F8FAFF] px-4 py-3 text-sm transition-colors hover:border-[#0057FF]/30 hover:bg-white"
                  >
                    <LuCircleCheck className="h-5 w-5 shrink-0 text-[#0057FF]" />
                    <span className="font-semibold text-[#0B1026]/85">
                      {item}
                    </span>
                  </div>
                ))}

                <div className="flex items-center gap-3 rounded-2xl border border-[#FF007A]/25 bg-[#FF007A]/5 px-4 py-3 text-sm sm:col-span-2">
                  <LuCircleCheck className="h-5 w-5 shrink-0 text-[#FF007A]" />
                  <span className="font-bold text-[#0B1026]">
                    Complete NEXORA Electronic Store E-Commerce Project (Listings,
                    Details, Search, Filters &amp; Cart)
                  </span>
                </div>
              </div>
            </div>

            {/* Included Stack Footer Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0B1026]/8 bg-[#F8FAFF] px-4 py-3.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B1026]/60">
                Tools Covered:
              </span>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
                {FOOTER_TOOLS.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <span
                      key={tool.name}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#0B1026] shadow-2xs ring-1 ring-[#0B1026]/8"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#0057FF]" />
                      <span>{tool.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINKS = [
  { label: 'About Course', href: '#about' },
  { label: 'Target Audience', href: '#audience' },
  { label: 'Tools Covered', href: '#tools' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'NEXORA Project', href: '#project' },
  { label: 'Pricing (₹999)', href: '#pricing' },
];

const FOOTER_TOOLS = [
  { name: 'ChatGPT', role: 'Planning & Prompts', icon: RiOpenaiFill },
  { name: 'Google Antigravity', role: 'AI Website Build', icon: RiSparkling2Fill },
  { name: 'GitHub', role: 'Code Management', icon: SiGithub },
  { name: 'Vercel', role: 'Live Deployment', icon: SiVercel },
];

export function Footer({ onEnrollClick, priceLabel = COURSE_INFO.price }) {
  return (
    <footer className="relative overflow-hidden bg-[#0B1026] text-white">
      {/* Top gradient accent border */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#00D4FF] via-[#0057FF] via-50% to-[#FF007A]" />

      {/* Decorative background ambient glows */}
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#00D4FF]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#FF007A]/12 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 pt-6 pb-5 sm:px-5 sm:pt-8 sm:pb-7 lg:px-6 lg:pt-10">
        {/* Modern Ready-to-Start Banner */}
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-r from-[#121B42] via-[#171B4B] to-[#231445] p-4 shadow-2xl sm:rounded-3xl sm:p-6"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#00D4FF]/20 blur-2xl sm:h-44 sm:w-44" />
          <div className="relative flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00D4FF] sm:px-3 sm:py-1 sm:text-xs">
                <LuSparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                {COURSE_INFO.provider}
              </span>
              <h3 className="mt-2 font-display text-lg font-extrabold tracking-tight text-white sm:mt-2.5 sm:text-2xl lg:text-3xl">
                {COURSE_INFO.tagline}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70 sm:mt-1.5 sm:text-sm lg:text-base">
                Join {COURSE_INFO.name} and launch your live{' '}
                <strong className="text-white">NEXORA</strong> e-commerce
                website—no coding background required.
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-row sm:gap-3">
              <button
                type="button"
                onClick={onEnrollClick}
                className="btn-3d-primary inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white sm:w-auto sm:gap-2 sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm lg:text-base"
              >
                <LuRocket className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                <span>Enroll • {priceLabel}</span>
              </button>
              <a
                href="#curriculum"
                className="btn-3d-dark inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white sm:w-auto sm:gap-2 sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm lg:text-base"
              >
                <span>Syllabus</span>
                <LuArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Grid — 2 columns on mobile for Links & Tools */}
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-8 sm:gap-7 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md sm:h-12 sm:w-12 sm:rounded-2xl sm:p-1.5">
                <img
                  src={techneestLogo}
                  alt="TechNeest Academy Logo"
                  className="h-full w-full object-contain"
                />
              </div>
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
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-3">
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-white/90 sm:text-sm">
              Course Sections
            </h5>
            <ul className="mt-2.5 space-y-1.5 sm:mt-3.5 sm:space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-xs text-white/65 transition-colors hover:text-[#00D4FF] sm:gap-2 sm:text-sm"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#0057FF]" />
                    <span className="truncate">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Covered */}
          <div className="col-span-1 lg:col-span-3">
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-white/90 sm:text-sm">
              AI &amp; Dev Stack
            </h5>
            <ul className="mt-2.5 space-y-2 sm:mt-3.5 sm:space-y-3">
              {FOOTER_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.name} className="flex items-center gap-2 sm:gap-3">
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
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Snapshot Card — horizontal compact strip on mobile, card on desktop */}
          <div className="col-span-2 lg:col-span-2">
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
              <button
                type="button"
                onClick={onEnrollClick}
                className="btn-3d-warm shrink-0 cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold text-white lg:mt-4 lg:w-full"
              >
                Join Course
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-white/55 sm:mt-8 sm:flex-row sm:items-center sm:gap-3 sm:pt-5 sm:text-xs">
          <p>
            © {new Date().getFullYear()} {COURSE_INFO.provider}. All rights reserved.
          </p>

          <span className="inline-flex items-center gap-2 pr-10 text-white/65 sm:pr-18">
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

  if (!isOpen) return null;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1026]/65 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A]" />

        <button
          type="button"
          onClick={handleClose}
          disabled={loading || step === 'redirecting'}
          aria-label="Close enrollment modal"
          className="btn-3d-white absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#0B1026]/80 hover:text-[#0B1026] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LuX className="h-5 w-5" />
        </button>

        {step === 'redirecting' ? (
          <div className="py-8 text-center">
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
          </div>
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}
