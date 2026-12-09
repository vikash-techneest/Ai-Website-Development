import { FiMessageSquare } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function TestimonialsSection() {
  return (
    <section className="py-8 sm:py-14 bg-[#F8F7FF]">
      <div className="mx-auto max-w-5xl px-3 sm:px-5 lg:px-6 text-center">
        <SectionHeading
          eyebrow="Testimonials"
          heading={HOME_DATA.testimonials.heading}
          description={HOME_DATA.testimonials.content}
        />
        <div
          data-aos="fade-up"
          className="mt-6 sm:mt-9 rounded-2xl sm:rounded-3xl bg-white border border-dashed border-[#7C3AED]/35 p-5 sm:p-9 shadow-sm"
        >
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#7C3AED]/10 text-[#6D28D9] flex items-center justify-center">
            <FiMessageSquare className="w-6 h-6" />
          </div>
          <p className="mt-4 text-base font-semibold text-[#0B0F19]">
            Verified Client Feedback
          </p>
          <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto">
            {HOME_DATA.testimonials.note}
          </p>
        </div>
      </div>
    </section>
  );
}
