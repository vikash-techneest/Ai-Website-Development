import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiCheckCircle, FiChevronDown, FiLayers, FiSettings } from 'react-icons/fi';
import { PRODUCTS_LIST } from '../data/productsData';
import { PRODUCT_IMAGES, PRODUCT_PREVIEW_IMAGES } from '../data/mediaMap';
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

  const productImg = PRODUCT_IMAGES[product.slug] || '/images/portfolio-showcase.jpg';
  const previewImg = PRODUCT_PREVIEW_IMAGES[product.slug] || productImg;

  return (
    <div>
      <PageHero
        eyebrow={`${product.category} • ${product.availability}`}
        heading={product.name}
        description={`${product.tagline} ${product.description}`}
        breadcrumbs={[{ label: 'Products', path: '/products' }, { label: product.name }]}
        primaryBtn={{ label: 'Request a Demo', path: '/request-demo' }}
        secondaryBtn={{ label: 'Contact Sales', path: '/contact' }}
        image={productImg}
        imageAlt={product.name}
      />

      <section className="py-6 sm:py-10 bg-white border-b border-slate-100">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center" data-aos="fade-up">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19]">About {product.name}.</h2>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">{product.overview}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] border border-slate-200 p-2 sm:p-3 shadow-sm overflow-hidden">
              <img src={previewImg} alt={`${product.name} preview`} className="w-full aspect-video object-cover rounded-xl sm:rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10 bg-[#F8F7FF]">
        <div className="site-container">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19] text-center">
            Everything You Need to Manage {product.category}.
          </h2>
          <div className="mt-5 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {product.detailedFeatures.map((feat, idx) => (
              <div key={feat.title} data-aos="fade-up" data-aos-delay={idx * 80} className="group rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-codivox-gradient text-white flex items-center justify-center shadow-md shadow-[#6D28D9]/20">
                    <FiCheckCircle className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{feat.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0F19] text-center">
            One Platform, Connected Modules.
          </h2>
          <div className="mt-5 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {product.modules.map((mod, idx) => (
              <div key={mod.role} data-aos="fade-up" data-aos-delay={idx * 80} className="group rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FAF8FF] via-white to-white border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_34px_-14px_rgba(109,40,217,0.2)] transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white flex items-center justify-center transition-colors">
                    <FiLayers className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-300 group-hover:text-[#7C3AED]/60 transition-colors">0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{mod.role}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mod.capabilities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10 bg-[#F8F7FF]">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div data-aos="fade-up" className="rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-7 border border-slate-200/70">
            <FiSettings className="w-7 h-7 text-[#6D28D9] mb-3" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Choose the Setup That Fits Your Business.</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{product.deployment}</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100" className="rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-7 border border-slate-200/70">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0F19]">Flexible Options for Your Business.</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">{product.pricing}</p>
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl bg-[#F8F7FF] border border-slate-200/80 p-4 sm:p-6" data-aos="fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEAFF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
              FAQs
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0B0F19]">Product FAQs</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Common questions about deployment, customization, and licensing for {product.name}.
            </p>
          </div>
          <div className="lg:col-span-8 space-y-3" data-aos="fade-up" data-aos-delay="80">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 sm:py-4 text-left font-semibold text-sm sm:text-base text-[#0B0F19] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <FiChevronDown className={`w-5 h-5 shrink-0 text-[#6D28D9] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base text-slate-600">{faq.a}</div>}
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
