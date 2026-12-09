import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiCheckCircle, FiChevronDown, FiLayers, FiMonitor, FiSettings } from 'react-icons/fi';
import { PRODUCTS_LIST } from '../data/productsData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS_LIST.find((p) => p.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!product) {
    return <NotFoundPage />;
  }

  return (
    <div>
      <PageHero
        eyebrow={`${product.category} • ${product.availability}`}
        heading={product.name}
        description={`${product.tagline} ${product.description}`}
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: product.name },
        ]}
        primaryBtn={{ label: 'Request a Demo', path: '/request-demo' }}
        secondaryBtn={{ label: 'Contact Sales', path: '/contact' }}
      />

      <section className="py-8 sm:py-14 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-4xl px-3 sm:px-5 lg:px-6" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19]">
            About {product.name}.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {product.overview}
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-[#F8F7FF]">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19] text-center">
            Everything You Need to Manage {product.category}.
          </h2>
          <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {product.detailedFeatures.map((feat, idx) => (
              <div
                key={feat.title}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/80"
              >
                <FiCheckCircle className="w-6 h-6 text-[#6D28D9] mb-3" />
                <h3 className="text-lg font-bold text-[#0B0F19]">{feat.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19] text-center">
            One Platform, Connected Modules.
          </h2>
          <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {product.modules.map((mod, idx) => (
              <div
                key={mod.role}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="rounded-2xl bg-[#F8F7FF] border border-slate-200/80 p-5 sm:p-6"
              >
                <FiLayers className="w-6 h-6 text-[#6D28D9] mb-3" />
                <h3 className="text-lg font-bold text-[#0B0F19]">{mod.role}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mod.capabilities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-[#F8F7FF]">
        <div className="mx-auto max-w-5xl px-3 sm:px-5 lg:px-6 text-center" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19]">
            See the Product in Action.
          </h2>
          <p className="mt-3 text-slate-600">
            Explore selected screens and workflows from {product.name}.
          </p>
          <div className="mt-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-7 sm:p-14 flex flex-col items-center justify-center shadow-sm">
            <FiMonitor className="w-12 h-12 text-[#6D28D9] mb-3" />
            <p className="text-sm font-semibold text-[#0B0F19]">
              Verified Product Screenshots Added Upon Release
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Request a live walkthrough to preview workflows directly with our product team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-8 border border-slate-200/70">
            <FiSettings className="w-7 h-7 text-[#6D28D9] mb-4" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">
              Choose the Setup That Fits Your Business.
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{product.deployment}</p>
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] p-5 sm:p-8 border border-slate-200/70"
          >
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">
              Flexible Options for Your Business.
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{product.pricing}</p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-[#F8F7FF]">
        <div className="mx-auto max-w-3xl px-3 sm:px-5 lg:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19] text-center mb-8">
            Product FAQs
          </h2>
          <div className="space-y-3">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-[#0B0F19] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <FiChevronDown
                      className={`w-5 h-5 text-[#6D28D9] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-slate-600">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA
        heading={`Want to See ${product.name} in Action?`}
        description="Request a personalised demo and our team will walk you through the product."
        primaryLabel="Request a Demo"
        primaryPath="/request-demo"
      />
    </div>
  );
}
