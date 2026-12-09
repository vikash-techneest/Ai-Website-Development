import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiLifeBuoy, FiSend } from 'react-icons/fi';
import { PageHero } from '../components/PageHero';
import { SITE_CONFIG } from '../data/siteConfig';
import { PRODUCTS_LIST } from '../data/productsData';

export function ProductSupportPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: PRODUCTS_LIST[0]?.name || '',
    licenceId: '',
    issueType: 'Technical Issue',
    subject: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/thank-you');
  };

  return (
    <div>
      <PageHero
        eyebrow="PRODUCT SUPPORT"
        heading="We're Here to Help."
        description="Need assistance with a Codivox software product? Share your product and issue details so our team can direct your request."
        breadcrumbs={[{ label: 'Products', path: '/products' }, { label: 'Product Support' }]}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <form
            onSubmit={handleSubmit}
            data-aos="fade-up"
            className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">Name *</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">Email *</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Product *
                </label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] outline-none"
                >
                  {PRODUCTS_LIST.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="Other Codivox Product">Other Codivox Product</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Customer / Licence ID (optional)
                </label>
                <input
                  type="text"
                  name="licenceId"
                  value={formData.licenceId}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Issue Type
                </label>
                <select
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-[#7C3AED] outline-none"
                >
                  <option value="Technical Issue">Technical Issue</option>
                  <option value="Configuration / Onboarding">Configuration / Onboarding</option>
                  <option value="Licence / Billing">Licence / Billing</option>
                  <option value="Feature Question">Feature Question</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">Subject *</label>
              <input
                required
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Description *
              </label>
              <textarea
                required
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#7C3AED] outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Attachment (optional)
              </label>
              <input
                type="file"
                className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#7C3AED]/10 file:text-[#6D28D9]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#6D28D9]/25 hover:opacity-95 transition-all cursor-pointer"
            >
              Submit Support Request
              <FiSend className="w-4 h-4" />
            </button>
          </form>

          <div className="lg:col-span-4 space-y-6" data-aos="fade-up" data-aos-delay="100">
            <div className="rounded-3xl bg-[#F8F7FF] p-7 border border-slate-200/70">
              <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-4">
                <FiLifeBuoy className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#0B0F19]">Support Information</h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                For product assistance, use the support form or contact{' '}
                <span className="font-semibold text-[#0B0F19]">
                  {SITE_CONFIG.contact.supportEmail}
                </span>
                . Support availability and response times are subject to the applicable product
                support terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
