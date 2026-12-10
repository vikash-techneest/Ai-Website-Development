import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSend } from 'react-icons/fi';
import { ENQUIRY_TYPES } from './contactConfig';
import {
  TEN_DIGIT_PHONE_ATTRS,
  isValidTenDigitPhone,
  sanitizePhoneInput,
} from '../../utils/phoneValidation';

export function ContactFormCard() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    businessEmail: '',
    phone: '',
    companyName: '',
    country: '',
    enquiryType: ENQUIRY_TYPES[0],
    interestedIn: '',
    projectDetails: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'phone' ? sanitizePhoneInput(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidTenDigitPhone(formData.phone)) return;
    navigate('/thank-you');
  };

  return (
    <div
      data-aos="fade-up"
      className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 lg:p-8 shadow-sm"
    >
      <h2 className="text-2xl font-extrabold text-[#0B0F19]">Send Us an Enquiry</h2>
      <p className="mt-1.5 text-sm text-slate-600">Tell Us About Your Requirement.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">Full Name *</label>
            <input
              required
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">Business Email *</label>
            <input
              required
              type="email"
              name="businessEmail"
              value={formData.businessEmail}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              placeholder="you@company.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">Phone / WhatsApp</label>
            <input
              {...TEN_DIGIT_PHONE_ATTRS}
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              placeholder="10-digit mobile number"
            />
            {formData.phone.length > 0 && formData.phone.length < 10 && (
              <p className="mt-1 text-xs text-amber-600">
                Please enter a 10-digit number ({formData.phone.length}/10)
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              placeholder="Company or organisation"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">Country *</label>
            <input
              required
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
              placeholder="India / International"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">Enquiry Type</label>
            <select
              name="enquiryType"
              value={formData.enquiryType}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">Interested Service or Product</label>
          <input
            type="text"
            name="interestedIn"
            value={formData.interestedIn}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
            placeholder="e.g. Custom Software, Mobile App, Ride Hailing, HRMS..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">Project Details *</label>
          <textarea
            required
            rows={4}
            name="projectDetails"
            value={formData.projectDetails}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
            placeholder="Share a summary of your requirements..."
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all cursor-pointer"
        >
          Submit Enquiry
          <FiSend className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
