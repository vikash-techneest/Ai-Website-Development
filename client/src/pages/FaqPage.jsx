import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { FAQ_CATEGORIES } from '../data/resourcesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

export function FaqPage() {
  const [openKey, setOpenKey] = useState('0-0');

  return (
    <div>
      <PageHero
        eyebrow="FAQS"
        heading="Questions? We've Got Answers."
        description="Find answers to common questions about Codivox services, software products and working with our team."
        breadcrumbs={[{ label: 'Resources' }, { label: 'FAQs' }]}
        image="/images/hero-faq.jpg"
        imageAlt="Codivox frequently asked questions and consultation"
      />

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
          {FAQ_CATEGORIES.map((group, gIdx) => (
            <div key={group.category} data-aos="fade-up" data-aos-delay={(gIdx % 2) * 80} className="rounded-2xl sm:rounded-3xl bg-[#FAF8FF]/60 border border-slate-200/80 p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] mb-3.5">{group.category}</h2>
              <div className="space-y-2.5 sm:space-y-3">
                {group.items.map((item, iIdx) => {
                  const key = `${gIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={item.q} className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? '' : key)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left text-sm sm:text-base font-semibold text-[#0B0F19] hover:bg-[#F8F7FF]/60 transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <FiChevronDown className={`w-5 h-5 text-[#6D28D9] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to FAQs?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Contact Us"
        primaryPath="/contact"
      />
    </div>
  );
}
