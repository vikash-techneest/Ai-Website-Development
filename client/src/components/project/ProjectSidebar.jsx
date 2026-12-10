import { Link } from 'react-router-dom';
import { FiArrowRight, FiMail, FiMapPin, FiMessageSquare, FiPhone } from 'react-icons/fi';
import { SITE_CONFIG } from '../../data/siteConfig';
import { NEXT_STEPS, PROJECT_ASSURANCES } from './projectConfig';

export function ProjectSidebar() {
  return (
    <aside
      className="lg:col-span-5 xl:col-span-4 space-y-4 sm:space-y-5 lg:sticky lg:top-24"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      {/* Mobile / Tablet Compact Auto-Scroll Process & Assurances Carousel */}
      <div className="lg:hidden rounded-2xl bg-[#F8F7FF] border border-slate-200/80 py-3.5 overflow-hidden">
        <div className="px-3.5 mb-2.5 flex items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#0B0F19]">
            What Happens Next & Guarantees
          </h3>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6D28D9] bg-white px-2 py-0.5 rounded-full border border-[#7C3AED]/15">
            Our Process
          </span>
        </div>

        <div className="w-full overflow-hidden">
          <div className="flex w-max gap-2.5 animate-marquee-x px-3.5">
            {[...NEXT_STEPS, ...NEXT_STEPS].map((item, idx) => (
              <div
                key={`${item.step}-${idx}`}
                className="w-[235px] shrink-0 rounded-xl bg-white border border-slate-200/80 p-3 flex items-start gap-2.5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-codivox-gradient text-[11px] font-extrabold text-white">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-[#0B0F19] truncate">{item.title}</h4>
                  <p className="mt-0.5 text-[11px] text-slate-600 leading-snug line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Sticky Cards (Hidden on mobile so page stays concise) */}
      <div className="hidden lg:block space-y-5">
        <div className="rounded-3xl bg-[#F8F7FF] border border-slate-200/80 p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#7C3AED]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
            Our Process
          </span>
          <h3 className="mt-3 text-xl font-extrabold text-[#0B0F19]">
            What Happens After You Submit?
          </h3>

          <div className="mt-4 space-y-3.5">
            {NEXT_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200/70 p-3.5"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-codivox-gradient text-xs font-extrabold text-white shadow-xs">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B0F19]">{item.title}</h4>
                  <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3.5">
          <h3 className="text-lg font-extrabold text-[#0B0F19]">Built With Confidence</h3>
          {PROJECT_ASSURANCES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFEAFF] text-[#6D28D9]">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#0B0F19]">{item.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Direct Consultation Card (Compact on mobile, rich on desktop) */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0B0F19] text-white p-4 sm:p-6 shadow-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#7C3AED]/25 blur-3xl"
        />

        <div className="relative space-y-3 sm:space-y-4">
          <div className="hidden lg:block rounded-xl overflow-hidden border border-white/10">
            <img
              src="/images/sidebar-consultation.jpg"
              alt="Codivox engineering consultation team"
              className="w-full h-36 object-cover"
            />
          </div>

          <div>
            <h3 className="text-sm sm:text-lg font-bold">Need a Direct Discussion?</h3>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Prefer a direct call or product walkthrough before sharing a full brief?
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-xs sm:text-sm text-slate-300">
            <div className="flex items-start gap-2">
              <FiMail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span className="break-all">{SITE_CONFIG.contact.businessEmail}</span>
            </div>
            <div className="flex items-start gap-2">
              <FiPhone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.contact.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <FiMessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>WhatsApp: {SITE_CONFIG.contact.whatsapp}</span>
            </div>
            <div className="hidden sm:flex items-start gap-2">
              <FiMapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.contact.address}</span>
            </div>
          </div>

          <Link
            to="/request-demo"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            Request a Ready-Made Product Demo
            <FiArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
