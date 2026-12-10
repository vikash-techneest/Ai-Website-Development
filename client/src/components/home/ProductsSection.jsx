import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { PRODUCTS_LIST } from '../../data/productsData';
import { PRODUCT_IMAGES } from '../../data/mediaMap';
import { SectionHeading } from '../SectionHeading';

export function ProductsSection() {
  const featuredProducts = PRODUCTS_LIST.slice(0, 3);

  return (
    <section className="py-5 sm:py-8 bg-[#F8F7FF] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-codivox-mesh opacity-70" aria-hidden="true" />
      <div className="relative site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-5">
          <SectionHeading
            eyebrow="Products"
            heading={HOME_DATA.productsSection.heading}
            description={HOME_DATA.productsSection.content}
            align="left"
          />
          <Link
            to="/products"
            data-aos="fade-up"
            className="shrink-0 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all self-start md:self-auto"
          >
            {HOME_DATA.productsSection.buttonLabel}
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {featuredProducts.map((product, idx) => (
            <div
              key={product.slug}
              data-aos="zoom-in-up"
              data-aos-delay={idx * 70}
              className={`group rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] transition-all duration-300 ${
                idx === featuredProducts.length - 1 && featuredProducts.length % 2 === 1
                  ? 'sm:col-span-2 md:col-span-1'
                  : ''
              }`}
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#FAF8FF]">
                  <img
                    src={PRODUCT_IMAGES[product.slug] || '/images/portfolio-showcase.jpg'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/50 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 backdrop-blur-sm text-[#6D28D9] shadow-sm">
                    {product.category}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0B0F19]/85 text-cyan-300 backdrop-blur-sm">
                    {product.availability}
                  </span>
                </div>

                <div className="p-4 sm:p-5 lg:p-6">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {product.shortDescription}
                  </p>
                  <ul className="mt-3.5 space-y-1.5">
                    {product.keyFeatures.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700">
                        <FiCheck className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-4 sm:px-5 lg:px-6 py-3.5 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70 flex flex-wrap items-center justify-between gap-2.5">
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 py-1.5 text-xs sm:text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                >
                  View Product <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/request-demo"
                  className="inline-flex min-h-[38px] items-center justify-center text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#EFEAFF] hover:bg-codivox-gradient hover:text-white text-[#6D28D9] transition-all"
                >
                  Request Demo
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
