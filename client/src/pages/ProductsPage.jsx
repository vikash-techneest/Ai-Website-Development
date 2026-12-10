import AOS from 'aos';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiPackage } from 'react-icons/fi';
import { PRODUCT_CATEGORIES, PRODUCTS_LIST } from '../data/productsData';
import { PRODUCT_IMAGES } from '../data/mediaMap';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { SectionHeading } from '../components/SectionHeading';

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    AOS.refreshHard();
  }, [selectedCategory]);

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
        image="/images/hero-products.jpg"
        imageAlt="Codivox ready-made software products"
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          <SectionHeading
            heading="Explore Our Products."
            description="Browse products by business need and product category. Categories may include Mobility, Food & Delivery, Commerce, Workforce Management and Customer Management."
          />

          <div className="mt-5 w-full overflow-x-auto no-scrollbar" data-aos="fade-up" data-aos-delay="60">
            <div className="flex w-max min-w-full flex-nowrap items-center justify-center gap-2 py-0.5">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-codivox-gradient text-white shadow-md shadow-[#6D28D9]/20'
                      : 'bg-[#F8F7FF] text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredProducts.map((product, idx) => (
                <div
                  key={product.slug}
                  data-aos="zoom-in-up"
                  data-aos-delay={(idx % 3) * 80}
                  className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] transition-all duration-300"
                >
                  <div>
                    <div className="relative h-48 sm:h-52 overflow-hidden bg-[#FAF8FF]">
                      <img
                        src={PRODUCT_IMAGES[product.slug] || '/images/portfolio-showcase.jpg'}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#6D28D9] shadow-sm">
                        {product.category}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0B0F19]/85 text-cyan-300 backdrop-blur-sm">
                        {product.availability}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">{product.name}</h3>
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
                  </div>

                  <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70 flex flex-wrap items-center justify-between gap-2.5">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                    >
                      View Product
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/request-demo"
                      className="rounded-full bg-[#EFEAFF] px-4 py-1.5 text-xs font-semibold text-[#6D28D9] hover:bg-[#7C3AED] hover:text-white transition-colors"
                    >
                      Request Demo
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl bg-[#F8F7FF] border border-dashed border-[#7C3AED]/30 p-8 sm:p-12 text-center max-w-2xl mx-auto">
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
