import { useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import { PageHero } from '../components/PageHero';
import { PRODUCTS_LIST } from '../data/productsData';

export function RequestDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    businessEmail: '',
    phone: '',
    companyName: '',
    country: '',
    productOfInterest: PRODUCTS_LIST[0]?.name || '',
    businessType: '',
    preferredMethod: 'Live Video Call',
    additionalRequirements: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="REQUEST A DEMO"
        heading="See What Codivox Software Can Do for Your Business."
        description="Tell us which product you are interested in and our team will contact you to arrange a walkthrough."
        breadcrumbs={[{ label: 'Products', path: '/products' }, { label: 'Request a Demo' }]}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-3xl px-3 sm:px-5 lg:px-6">
          {submitted ? (
            <div className="rounded-3xl bg-[#F8F7FF] border border-[#7C3AED]/30 p-8 sm:p-12 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-codivox-gradient text-white flex items-center justify-center">
                <FiCheckCircle className="w-7 h-7" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0B0F19]">Demo Request Received</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Thank you for your interest. Your demo request has been received. Our team will
                review your details and contact you.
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
                    Business Email *
                  </label>
                  <input
                    required
                    type="email"
                    name="businessEmail"
                    value={formData.businessEmail}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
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
                    Product of Interest
                  </label>
                  <select
                    name="productOfInterest"
                    value={formData.productOfInterest}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  >
                    {PRODUCTS_LIST.map((p) => (
                      <option key={p.slug} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Other / Custom Walkthrough">Other / Custom Walkthrough</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Business Type
                  </label>
                  <input
                    type="text"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    placeholder="Startup / SME / Enterprise"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Preferred Demo Method
                  </label>
                  <select
                    name="preferredMethod"
                    value={formData.preferredMethod}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                  >
                    <option value="Live Video Call">Live Video Call</option>
                    <option value="Recorded Walkthrough">Recorded Walkthrough</option>
                    <option value="Phone Consultation">Phone Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Additional Requirements
                </label>
                <textarea
                  rows={4}
                  name="additionalRequirements"
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all cursor-pointer"
              >
                Request My Demo
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
