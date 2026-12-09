import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiLayers, FiPackage } from 'react-icons/fi';
import { PRODUCT_CATEGORIES, PRODUCTS_LIST } from '../data/productsData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { SectionHeading } from '../components/SectionHeading';

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS_LIST
      : PRODUCTS_LIST.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHero
        eyebrow="CODIVOX SOFTWARE PRODUCTS"
        heading="Software Products Built to Move Business Forward."
        description="Explore ready-made software platforms designed to help businesses launch, manage and improve their digital operations. Review product capabilities and request a demo to find the right fit."
        breadcrumbs={[{ label: 'Products' }]}
        primaryBtn={{ label: 'Request a Demo', path: '/request-demo' }}
        secondaryBtn={{ label: 'Product Support', path: '/product-support' }}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <SectionHeading
            heading="Explore Our Products."
            description="Browse products by business need and product category. Categories may include Mobility, Food & Delivery, Commerce, Workforce Management and Customer Management."
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-codivox-gradient text-white shadow-md shadow-[#6D28D9]/20'
                    : 'bg-[#F8F7FF] text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <div
                  key={product.slug}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 80}
                  className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-[#7C3AED]/40 hover:shadow-xl transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold text-[#6D28D9] uppercase tracking-wider">
                        {product.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                        {product.availability}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-gradient-to-br from-[#F8F7FF] via-[#EEF2FF] to-[#E0F2FE] h-40 flex flex-col items-center justify-center p-4 mb-5 border border-slate-100">
                      <FiLayers className="w-9 h-9 text-[#6D28D9] mb-2" />
                      <span className="text-xs text-slate-500 font-medium">
                        Product Screenshot Preview
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#0B0F19]">{product.name}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {product.keyFeatures.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                          <FiCheck className="w-4 h-4 text-[#6D28D9] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                    >
                      View Product
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/request-demo"
                      className="rounded-full bg-[#F8F7FF] border border-[#7C3AED]/20 px-4 py-1.5 text-xs font-semibold text-[#6D28D9] hover:bg-[#7C3AED]/10 transition-colors"
                    >
                      Request Demo
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl bg-[#F8F7FF] border border-dashed border-[#7C3AED]/30 p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-white text-[#6D28D9] shadow-sm flex items-center justify-center">
                <FiPackage className="w-6 h-6" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-[#0B0F19]">
                New Products Are on the Way.
              </h3>
              <p className="mt-2 text-slate-600">
                We are preparing more software products for businesses. Contact our team to
                discuss your requirements or ask about upcoming releases.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white"
              >
                Contact Our Team <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <FinalCTA
        heading="Looking for a Different Solution?"
        description="If you cannot find a product that matches your requirements, our team can discuss a custom-built solution."
        primaryLabel="Discuss a Custom Project"
        primaryPath="/start-a-project"
      />
    </div>
  );
}
