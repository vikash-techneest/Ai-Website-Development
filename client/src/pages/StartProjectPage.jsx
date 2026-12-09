import { useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import { PageHero } from '../components/PageHero';

const INTEREST_OPTIONS = [
  'Custom Website',
  'Mobile App',
  'Web Application',
  'Ride Hailing',
  'Food Ordering',
  'Quick Commerce',
  'E-commerce',
  'HRMS',
  'CRM',
  'Automation',
  'Digital Marketing',
  'Other',
];

export function StartProjectPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    country: '',
    interestedIn: 'Custom Website',
    budget: 'Not Sure',
    timeline: '',
    projectDescription: '',
    fileName: '',
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'file') {
      setFormData((prev) => ({ ...prev, fileName: files?.[0]?.name || '' }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="START A PROJECT"
        heading="Tell Us What You Want to Build."
        description="Share your idea, business challenge or project requirements. Our team will review your enquiry and get in touch to discuss the next steps."
        breadcrumbs={[{ label: 'Start a Project' }]}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-3xl px-3 sm:px-5 lg:px-6">
          {submitted ? (
            <div className="rounded-3xl bg-[#F8F7FF] border border-[#7C3AED]/30 p-8 sm:p-12 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-codivox-gradient text-white flex items-center justify-center">
                <FiCheckCircle className="w-7 h-7" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0B0F19]">
                Project Enquiry Submitted
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Thank you for contacting Codivox. Your project enquiry has been submitted
                successfully. Our team will review your requirements and contact you.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-aos="fade-up"
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    name="workEmail"
                    value={formData.workEmail}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Phone / WhatsApp with country code
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Country *
                  </label>
                  <input
                    required
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Interested In
                  </label>
                  <select
                    name="interestedIn"
                    value={formData.interestedIn}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Estimated Budget (Optional)
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  >
                    <option value="Not Sure">Not Sure</option>
                    <option value="Starter / MVP">Starter / MVP</option>
                    <option value="Growth Platform">Growth Platform</option>
                    <option value="Enterprise / Custom Scope">Enterprise / Custom Scope</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Expected Timeline
                  </label>
                  <input
                    type="text"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    placeholder="e.g. 1-3 months / Flexible"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Project Description *
                </label>
                <textarea
                  required
                  rows={4}
                  name="projectDescription"
                  value={formData.projectDescription}
                  onChange={handleChange}
                  placeholder="Describe your goals, key users and workflows..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  File Attachment (Optional)
                </label>
                <input
                  type="file"
                  name="attachment"
                  onChange={handleChange}
                  className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#7C3AED]/10 file:text-[#6D28D9] hover:file:bg-[#7C3AED]/20"
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
                <input
                  required
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 rounded border-slate-300 text-[#6D28D9] focus:ring-[#7C3AED]"
                />
                <span>
                  I agree to the Privacy Policy and allow Codivox Innovations Pvt. Ltd. to review
                  my enquiry and contact me regarding this project. *
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all cursor-pointer"
              >
                Submit Project Enquiry
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
