import { LEGAL_PAGES } from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { NotFoundPage } from './NotFoundPage';

export function LegalPage({ pageKey }) {
  const page = LEGAL_PAGES[pageKey];

  if (!page) {
    return <NotFoundPage />;
  }

  return (
    <div>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heading}
        description={page.introduction}
        breadcrumbs={[{ label: 'Legal' }, { label: page.heading }]}
      />

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {page.sections.map((sec, idx) => (
            <div key={sec.title} data-aos="fade-up" data-aos-delay={(idx % 2) * 70} className="rounded-2xl border border-slate-200/80 bg-[#F8F7FF]/40 p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#0B0F19]">
                {idx + 1}. {sec.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{sec.content}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA
        heading={page.ctaHeading}
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel={page.ctaLabel}
        primaryPath="/contact"
      />
    </div>
  );
}
