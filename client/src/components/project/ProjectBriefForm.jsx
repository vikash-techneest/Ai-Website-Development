import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiBriefcase,
  FiCheck,
  FiCheckCircle,
  FiGlobe,
  FiLock,
  FiMail,
  FiPhone,
  FiRefreshCw,
  FiSend,
  FiUploadCloud,
  FiUser,
  FiX,
} from 'react-icons/fi';
import {
  BRIEF_STARTERS,
  BUDGET_OPTIONS,
  PLATFORM_TARGETS,
  PROJECT_CATEGORIES,
  TIMELINE_PRESETS,
} from './projectConfig';
import {
  TEN_DIGIT_PHONE_ATTRS,
  isValidTenDigitPhone,
  sanitizePhoneInput,
} from '../../utils/phoneValidation';

const INITIAL_FORM_DATA = {
  fullName: '',
  workEmail: '',
  phone: '',
  companyName: '',
  country: '',
  interestedIn: 'Custom Website',
  deliverables: [],
  budget: 'Not Sure',
  timeline: '1–3 Months',
  projectDescription: '',
  fileName: '',
  consent: false,
};

function SectionBadge({ number, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFEAFF] text-xs font-extrabold text-[#6D28D9] border border-[#7C3AED]/15">
        {number}
      </span>
      <div>
        <h3 className="text-sm sm:text-base font-bold text-[#0B0F19]">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

export function ProjectBriefForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'file') {
      setFormData((prev) => ({ ...prev, fileName: files?.[0]?.name || '' }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: name === 'phone' ? sanitizePhoneInput(value) : value,
      }));
    }
  };

  const toggleDeliverable = (target) => {
    setFormData((prev) => {
      const exists = prev.deliverables.includes(target);
      return {
        ...prev,
        deliverables: exists
          ? prev.deliverables.filter((item) => item !== target)
          : [...prev.deliverables, target],
      };
    });
  };

  const appendBriefStarter = (starter) => {
    setFormData((prev) => {
      const current = prev.projectDescription.trim();
      if (current.includes(starter)) return prev;
      return {
        ...prev,
        projectDescription: current ? `${current}\n• ${starter}` : `• ${starter}: `,
      };
    });
  };

  const clearAttachment = () => {
    setFormData((prev) => ({ ...prev, fileName: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidTenDigitPhone(formData.phone)) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        data-aos="zoom-in"
        className="lg:col-span-7 xl:col-span-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-[#F3EEFF] border border-[#7C3AED]/25 p-6 sm:p-10 text-center shadow-sm"
      >
        <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center shadow-lg shadow-[#6D28D9]/25">
          <FiCheckCircle className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
          Enquiry Received Successfully
        </span>

        <h2 className="mt-3 text-xl sm:text-3xl font-extrabold text-[#0B0F19]">
          Project Enquiry Submitted
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
          Thank you, <span className="font-semibold text-[#0B0F19]">{formData.fullName}</span>. Our
          solution specialists are reviewing your brief and will reach out at{' '}
          <span className="font-semibold text-[#6D28D9]">{formData.workEmail}</span>.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-2xl mx-auto">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Category
            </div>
            <div className="mt-1 text-sm font-bold text-[#0B0F19]">{formData.interestedIn}</div>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Estimated Scope
            </div>
            <div className="mt-1 text-sm font-bold text-[#0B0F19]">{formData.budget}</div>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Timeline
            </div>
            <div className="mt-1 text-sm font-bold text-[#0B0F19]">
              {formData.timeline || 'Flexible'}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:bg-[#FAF8FF] transition-all cursor-pointer"
          >
            <FiRefreshCw className="w-4 h-4" />
            Submit Another Brief
          </button>
          <Link
            to="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-codivox-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25 hover:opacity-95 transition-all"
          >
            Explore Our Work
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-aos="fade-up"
      className="lg:col-span-7 xl:col-span-8 rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-3.5 sm:p-7 lg:p-8 shadow-sm space-y-4 sm:space-y-6"
    >
      {/* Form header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 sm:pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg sm:text-2xl font-extrabold text-[#0B0F19]">
            Project Discovery Brief
          </h2>
          <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-500">
            Select what you are building and share your goals — takes less than 2 minutes.
          </p>
        </div>
        <span className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-[#F8F7FF] border border-[#7C3AED]/20 px-2.5 sm:px-3 py-1 text-[11px] font-semibold text-[#6D28D9]">
          <FiLock className="w-3 h-3" />
          100% Confidential
        </span>
      </div>

      {/* Step 01: Project Category & Deliverables */}
      <div className="space-y-3 sm:space-y-4">
        <SectionBadge
          number="01"
          title="What are we building together?"
          subtitle="Choose your primary category and any target platforms."
        />

        <div className="flex overflow-x-auto gap-2 pb-1 snap-x sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:gap-2.5 sm:overflow-visible sm:pb-0">
          {PROJECT_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const active = formData.interestedIn === category.label;
            return (
              <button
                key={category.label}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  setFormData((prev) => ({ ...prev, interestedIn: category.label }))
                }
                className={`group shrink-0 snap-start min-w-0 flex items-center gap-2 rounded-xl border px-3 py-2 sm:py-2.5 text-left text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'border-[#6D28D9] bg-gradient-to-r from-[#6D28D9]/10 via-[#4F46E5]/10 to-[#0EA5E9]/10 text-[#5B21B6] shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#7C3AED]/40 hover:bg-[#FAF8FF]'
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    active
                      ? 'bg-codivox-gradient text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-[#EFEAFF] group-hover:text-[#6D28D9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="whitespace-nowrap sm:truncate">{category.label}</span>
              </button>
            );
          })}
        </div>

        <div>
          <span className="block text-xs font-semibold text-slate-600 mb-1.5 sm:mb-2">
            Target Platforms (Optional)
          </span>
          <div className="flex overflow-x-auto gap-2 pb-0.5 sm:flex-wrap sm:overflow-visible">
            {PLATFORM_TARGETS.map((target) => {
              const selected = formData.deliverables.includes(target);
              return (
                <button
                  key={target}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleDeliverable(target)}
                  className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                      : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-[#7C3AED]/40 hover:text-[#6D28D9]'
                  }`}
                >
                  {selected && <FiCheck className="w-3 h-3" />}
                  {target}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 02: Budget & Timeline */}
      <div className="space-y-3 sm:space-y-4 pt-2 border-t border-slate-100">
        <SectionBadge
          number="02"
          title="Estimated Scope & Timeline"
          subtitle="Helps us recommend the right architecture and phased roadmap."
        />

        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5 sm:mb-2">
            Estimated Budget / Engagement Tier
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
            {BUDGET_OPTIONS.map((opt) => {
              const active = formData.budget === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFormData((prev) => ({ ...prev, budget: opt.value }))}
                  className={`rounded-xl border p-2 sm:p-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#6D28D9] bg-[#F8F7FF] ring-2 ring-[#7C3AED]/15'
                      : 'border-slate-200 bg-white hover:border-[#7C3AED]/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-xs sm:text-[13px] font-bold ${
                        active ? 'text-[#5B21B6]' : 'text-[#0B0F19]'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span
                      className={`h-3.5 w-3.5 shrink-0 rounded-full border flex items-center justify-center ${
                        active ? 'border-[#6D28D9] bg-[#6D28D9]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                  <p className="hidden sm:block mt-1 text-[11px] text-slate-500">{opt.hint}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3 items-end">
          <div className="md:col-span-7">
            <span className="block text-xs font-semibold text-slate-700 mb-1.5 sm:mb-2">
              Quick Timeline Selection
            </span>
            <div className="flex overflow-x-auto gap-2 pb-0.5 sm:grid sm:grid-cols-4 sm:overflow-visible">
              {TIMELINE_PRESETS.map((preset) => {
                const active = formData.timeline === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFormData((prev) => ({ ...prev, timeline: preset }))}
                    className={`shrink-0 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'border-[#6D28D9] bg-[#EFEAFF] text-[#5B21B6]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-[#7C3AED]/35'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="md:col-span-5">
            <label
              htmlFor="timeline"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Or Custom Target Date
            </label>
            <input
              id="timeline"
              type="text"
              name="timeline"
              value={formData.timeline}
              onChange={handleChange}
              placeholder="e.g. Launch by Q3 / 6 weeks"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Step 03: Contact Details */}
      <div className="space-y-4 pt-2 border-t border-slate-100">
        <SectionBadge
          number="03"
          title="Your Contact Details"
          subtitle="Where should we send our initial feedback and proposal?"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div>
            <label htmlFor="fullName" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <FiUser className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="fullName"
                required
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="workEmail" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
              Work Email *
            </label>
            <div className="relative">
              <FiMail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="workEmail"
                required
                type="email"
                name="workEmail"
                value={formData.workEmail}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
              Phone / WhatsApp
            </label>
            <div className="relative">
              <FiPhone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="phone"
                {...TEN_DIGIT_PHONE_ATTRS}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              />
            </div>
            {formData.phone.length > 0 && formData.phone.length < 10 && (
              <p className="mt-1 text-xs text-amber-600">
                Please enter a 10-digit number ({formData.phone.length}/10)
              </p>
            )}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
              Company / Startup Name
            </label>
            <div className="relative">
              <FiBriefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="companyName"
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Company or organisation"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="country" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
              Country / Region *
            </label>
            <div className="relative">
              <FiGlobe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="country"
                required
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="India / UAE / USA / Europe / Other"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 sm:py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Step 04: Project Description & File Upload */}
      <div className="space-y-3 sm:space-y-4 pt-2 border-t border-slate-100">
        <SectionBadge
          number="04"
          title="Project Goals & Reference Files"
          subtitle="Describe key features, user roles, or attach an existing RFP / deck."
        />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label htmlFor="projectDescription" className="text-xs sm:text-sm font-semibold text-slate-800">
              Project Description *
            </label>
            <span className="text-[11px] text-slate-400">
              {formData.projectDescription.length} chars
            </span>
          </div>

          <div className="flex overflow-x-auto gap-1.5 pb-1 mb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {BRIEF_STARTERS.map((starter) => (
              <button
                key={starter}
                type="button"
                onClick={() => appendBriefStarter(starter)}
                className="shrink-0 whitespace-nowrap rounded-full bg-[#F8F7FF] border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-[#7C3AED]/40 hover:text-[#6D28D9] transition-colors cursor-pointer"
              >
                + {starter}
              </button>
            ))}
          </div>

          <textarea
            id="projectDescription"
            required
            rows={3}
            name="projectDescription"
            value={formData.projectDescription}
            onChange={handleChange}
            placeholder="Describe your product idea, user roles (customer, vendor, admin), integrations, or business problem..."
            className="w-full rounded-xl border border-slate-200 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
          />
        </div>

        <div>
          <span className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
            Brief / RFP / Wireframe Attachment (Optional)
          </span>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-[#FAF8FF]/70 p-3 sm:p-4 transition-colors hover:border-[#7C3AED]/50">
            {formData.fileName ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="h-9 w-9 shrink-0 rounded-xl bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
                    <FiCheckCircle className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-[#0B0F19] truncate">
                      {formData.fileName}
                    </div>
                    <div className="text-[11px] text-slate-500">Attached to your brief</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearAttachment}
                  aria-label="Remove attached file"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 shrink-0 rounded-xl bg-white border border-slate-200 text-[#6D28D9] flex items-center justify-center shadow-xs">
                    <FiUploadCloud className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-[#0B0F19]">
                      Upload project document or spec
                    </div>
                    <div className="text-[11px] text-slate-500">
                      PDF, DOCX, PNG, JPG or ZIP supported
                    </div>
                  </div>
                </div>
                <span className="self-start sm:self-center rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#6D28D9] shadow-xs">
                  Choose File
                </span>
                <input
                  type="file"
                  name="attachment"
                  onChange={handleChange}
                  className="sr-only"
                />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Consent & Submit */}
      <div className="pt-2 border-t border-slate-100 space-y-4">
        <label className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 cursor-pointer">
          <input
            required
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#6D28D9] focus:ring-[#7C3AED]"
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy-policy" className="font-semibold text-[#6D28D9] hover:underline">
              Privacy Policy
            </Link>{' '}
            and allow Codivox Innovations Pvt. Ltd. to review my enquiry and contact me regarding
            this project. *
          </span>
        </label>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Submit Project Enquiry
            <FiSend className="w-4 h-4" />
          </button>
          <p className="text-xs text-slate-500 text-center sm:text-right">
            NDA available on request • Response within 24 hrs
          </p>
        </div>
      </div>
    </form>
  );
}
