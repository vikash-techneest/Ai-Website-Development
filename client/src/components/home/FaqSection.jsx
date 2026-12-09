import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-3xl px-3 sm:px-5 lg:px-6">
        <SectionHeading eyebrow="FAQs" heading={HOME_DATA.faqs.heading} />

        <div className="mt-6 sm:mt-9 space-y-2.5 sm:space-y-3" data-aos="fade-up">
          {HOME_DATA.faqs.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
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
    </section>
  );
}
