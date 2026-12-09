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
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-4xl px-3 sm:px-5 lg:px-6 space-y-6 sm:space-y-8">
          {FAQ_CATEGORIES.map((group, gIdx) => (
            <div key={group.category} data-aos="fade-up">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19] mb-4">
                {group.category}
              </h2>
              <div className="space-y-3">
                {group.items.map((item, iIdx) => {
                  const key = `${gIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={item.q}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? '' : key)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-[#0B0F19] hover:bg-[#F8F7FF]/60 transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <FiChevronDown
                          className={`w-5 h-5 text-[#6D28D9] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {item.a}
                        </div>
                      )}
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
