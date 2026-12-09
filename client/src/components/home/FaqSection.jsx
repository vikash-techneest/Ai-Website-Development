import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronDown, FiHelpCircle, FiMessageCircle } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="py-5 sm:py-8 bg-white">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 lg:gap-10 items-start">
          {/* Left Column: Heading + Quick Help Card (Full-width mobile, 5-col on tablet & desktop) */}
          <div className="md:col-span-5 md:sticky md:top-24" data-aos="fade-up">
            <div className="rounded-2xl bg-gradient-to-br from-[#FAF8FF] via-white to-[#F4F2FF] border border-slate-200/80 p-4 sm:p-6 shadow-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#EFEAFF] text-[#6D28D9] border border-[#7C3AED]/15">
                <FiHelpCircle className="w-3.5 h-3.5 text-[#6D28D9]" />
                FAQs
              </span>

              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0B0F19] leading-tight">
                {HOME_DATA.faqs.heading}
              </h2>

              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Quick answers about our custom engineering services, ready-made software products,
                and how we work with teams in India and globally.
              </p>

              <div className="mt-4 hidden md:block overflow-hidden rounded-xl border border-slate-200/80 bg-white p-1">
                <img
                  src="/images/home-faq.jpg"
                  alt="Codivox support and project answers"
                  className="w-full h-36 lg:h-40 object-cover rounded-lg"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-3">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1.5 rounded-full bg-codivox-gradient px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-all"
                >
                  All FAQs
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B0F19] hover:border-[#7C3AED]/40 hover:text-[#6D28D9] transition-all"
                >
                  <FiMessageCircle className="w-3.5 h-3.5 text-[#6D28D9]" />
                  Ask a Question
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion List (Full-width mobile, 7-col on tablet & desktop) */}
          <div className="md:col-span-7 space-y-3" data-aos="fade-up">
            {HOME_DATA.faqs.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-[#7C3AED]/45 bg-gradient-to-br from-[#FAF8FF] via-white to-white shadow-[0_10px_28px_-14px_rgba(109,40,217,0.25)]'
                      : 'border-slate-200/85 bg-white hover:border-[#7C3AED]/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-codivox-gradient text-white'
                            : 'bg-[#EFEAFF] text-[#6D28D9]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#0B0F19] leading-snug">
                        {item.q}
                      </span>
                    </div>
                    <FiChevronDown
                      className={`w-5 h-5 text-[#6D28D9] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pl-14 sm:pl-15 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
