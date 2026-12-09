import { Link } from 'react-router-dom';
import { FiArrowRight, FiLayers } from 'react-icons/fi';
import { HOME_DATA } from '../../data/homeData';
import { PRODUCTS_LIST } from '../../data/productsData';
import { SectionHeading } from '../SectionHeading';

export function ProductsSection() {
  return (
    <section className="py-8 sm:py-14 bg-[#F8F7FF] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-codivox-mesh opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <SectionHeading
            eyebrow="Products"
            heading={HOME_DATA.productsSection.heading}
            description={HOME_DATA.productsSection.content}
            align="left"
          />
          <Link
            to="/products"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25 hover:opacity-95 transition-all self-start md:self-auto"
          >
            {HOME_DATA.productsSection.buttonLabel}
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {PRODUCTS_LIST.map((product, idx) => (
            <div
              key={product.slug}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-6 flex flex-col justify-between shadow-sm hover:border-[#7C3AED]/40 hover:shadow-xl transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="text-xs font-bold text-[#6D28D9] uppercase tracking-wider">
                    {product.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#7C3AED]/10 text-[#6D28D9] border border-[#7C3AED]/20">
                    {product.availability}
                  </span>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0B0F19] h-32 sm:h-36 flex flex-col items-center justify-center p-4 text-center mb-4">
                  <FiLayers className="w-8 h-8 text-cyan-400 mb-2" />
                  <span className="text-xs text-slate-300">Product Preview Screenshot</span>
                </div>
                <h3 className="text-lg font-bold text-[#0B0F19]">{product.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                >
                  View Product <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/request-demo"
                  className="ml-auto text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#F8F7FF] border border-[#7C3AED]/20 hover:bg-[#7C3AED]/10 text-[#6D28D9] transition-colors"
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
