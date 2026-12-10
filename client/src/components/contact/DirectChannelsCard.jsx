import { FiBriefcase, FiMail, FiMapPin, FiMessageSquare, FiPackage, FiPhone } from 'react-icons/fi';
import { SITE_CONFIG } from '../../data/siteConfig';

export function DirectChannelsCard() {
  return (
    <div className="lg:col-span-5 space-y-5" data-aos="fade-up" data-aos-delay="100">
      <div className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-6 border border-slate-200/80 hover:border-[#7C3AED]/35 transition-colors">
        <div className="w-10 h-10 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-3.5 shadow-sm">
          <FiBriefcase className="w-4.5 h-4.5" />
        </div>
        <h3 className="text-lg font-extrabold text-[#0B0F19]">Project Enquiries</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Looking to build a website, mobile app, custom software or business platform?
          Choose Project Enquiry and share your requirements.
        </p>
      </div>

      <div className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-6 border border-slate-200/80 hover:border-[#7C3AED]/35 transition-colors">
        <div className="w-10 h-10 rounded-xl bg-codivox-gradient text-white flex items-center justify-center mb-3.5 shadow-sm">
          <FiPackage className="w-4.5 h-4.5" />
        </div>
        <h3 className="text-lg font-extrabold text-[#0B0F19]">Product Enquiries</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Interested in a ready-made Codivox product? Choose Product Demo and tell us which
          product you would like to explore.
        </p>
      </div>

      <div className="rounded-2xl sm:rounded-3xl bg-[#0B0F19] text-white p-4 sm:p-6 lg:p-7 space-y-4">
        <h3 className="text-lg font-bold">Contact Details</h3>
        <div className="flex items-start gap-3 text-sm text-slate-300">
          <FiMail className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
          <span className="break-all">Email: {SITE_CONFIG.contact.businessEmail}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-slate-300">
          <FiPhone className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
          <span>Phone: {SITE_CONFIG.contact.phone}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-slate-300">
          <FiMessageSquare className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
          <span>WhatsApp: {SITE_CONFIG.contact.whatsapp}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-slate-300">
          <FiMapPin className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
          <span>Office: {SITE_CONFIG.contact.address}</span>
        </div>
      </div>
    </div>
  );
}
