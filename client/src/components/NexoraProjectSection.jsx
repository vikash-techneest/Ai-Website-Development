import React, { useMemo, useState } from 'react';
import {
  LuCheck,
  LuHeadphones,
  LuLaptop,
  LuLayers,
  LuLayoutGrid,
  LuPlus,
  LuSearch,
  LuShoppingCart,
  LuSlidersHorizontal,
  LuSmartphone,
  LuSparkles,
  LuStar,
  LuTag,
  LuWatch,
} from 'react-icons/lu';
import { NEXORA_DEMO_PRODUCTS, NEXORA_FEATURES } from '../data/courseData';

const FEATURE_ICONS = {
  grid: LuLayoutGrid,
  tag: LuTag,
  layers: LuLayers,
  search: LuSearch,
  filter: LuSlidersHorizontal,
  cart: LuShoppingCart,
};

const PRODUCT_ICONS = {
  headphones: LuHeadphones,
  laptop: LuLaptop,
  watch: LuWatch,
  smartphone: LuSmartphone,
};

const CATEGORIES = ['All', 'Audio', 'Laptops', 'Wearables', 'Smartphones'];

export default function NexoraProjectSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [underTenK, setUnderTenK] = useState(false);
  const [cartIds, setCartIds] = useState([1]);
  const [selectedProduct, setSelectedProduct] = useState(
    NEXORA_DEMO_PRODUCTS[0]
  );

  const filteredProducts = useMemo(() => {
    return NEXORA_DEMO_PRODUCTS.filter((p) => {
      const matchCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchQuery = p.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchPrice = !underTenK || p.price < 10000;
      return matchCat && matchQuery && matchPrice;
    });
  }, [selectedCategory, searchQuery, underTenK]);

  const toggleCart = (id) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="project"
      className="relative overflow-hidden bg-[#0B1026] py-8 text-white sm:py-12"
    >
      {/* Ambient Logo Gradient Glows */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#00D4FF]/18 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#FF007A]/18 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left Explanation */}
          <div data-aos="fade-up" className="min-w-0 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#00D4FF] sm:px-3.5 sm:text-xs">
              <LuSparkles className="h-3.5 w-3.5" />
              Practical Project
            </span>

            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight sm:mt-3 sm:text-4xl">
              Build{' '}
              <span className="bg-gradient-to-r from-[#00D4FF] via-[#6A00F4] to-[#FFB800] bg-clip-text text-transparent">
                NEXORA
              </span>{' '}
              — Electronic Store E-Commerce Website
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:mt-3 sm:text-base lg:text-lg">
              You won&apos;t just watch theory—you will build a complete,
              modern electronic store e-commerce website named{' '}
              <strong className="text-white">NEXORA</strong> with the help of AI
              tools.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
              {NEXORA_FEATURES.map((feat) => {
                const Icon = FEATURE_ICONS[feat.iconKey] || LuCheck;
                return (
                  <div
                    key={feat.label}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-xs font-semibold text-white/90 sm:gap-3 sm:px-3.5 sm:py-3 sm:text-sm"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#0057FF] text-white sm:h-8 sm:w-8">
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <span className="truncate">{feat.label}</span>
                  </div>
                );
              })}
            </div>

            <p className="mt-3.5 text-[11px] font-medium text-white/55 sm:mt-5 sm:text-xs">
              Try the interactive NEXORA preview—filter categories, search
              products, inspect details, and test the cart!
            </p>
          </div>

          {/* Right Interactive Storefront Preview */}
          <div data-aos="zoom-in-up" data-aos-delay="120" className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121938] shadow-2xl shadow-black/50 sm:rounded-3xl">
              {/* Browser Chrome */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0E142E] px-3 py-2.5 sm:px-4 sm:py-3">
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF007A] sm:h-3 sm:w-3" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFB800] sm:h-3 sm:w-3" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] sm:h-3 sm:w-3" />
                </div>
                <div className="min-w-0 flex-1 truncate rounded-lg bg-white/8 px-2.5 py-1 text-center font-mono text-[10px] text-white/70 sm:flex-none sm:px-3 sm:text-[11px]">
                  https://nexora-omega-jade.vercel.app/
                </div>
                <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0057FF] px-2.5 py-1 text-xs font-bold">
                  <LuShoppingCart className="h-3.5 w-3.5" />
                  <span>{cartIds.length}</span>
                </div>
              </div>

              {/* Storefront Mini Header & Search/Filters */}
              <div className="border-b border-white/10 p-3 sm:p-5">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center justify-between sm:justify-start">
                    <div>
                      <span className="font-display text-base font-extrabold tracking-wider text-white sm:text-lg">
                        NEXORA
                      </span>
                      <span className="ml-2 rounded-md bg-[#00D4FF]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#00D4FF]">
                        Electronics
                      </span>
                    </div>
                  </div>

                  {/* Search Input */}
                  <div className="relative flex-1 sm:max-w-xs">
                    <LuSearch className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/45 sm:h-4 sm:w-4" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search electronics..."
                      className="w-full rounded-xl border border-white/15 bg-white/5 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-white/45 focus:border-[#00D4FF] focus:outline-none sm:py-2 sm:pl-9"
                    />
                  </div>
                </div>

                {/* Categories + Price Filter */}
                <div className="mt-3 flex flex-col gap-2 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="flex gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs ${
                          selectedCategory === cat
                            ? 'btn-3d-sm bg-gradient-to-b from-[#1AE0FF] to-[#0057FF] text-white'
                            : 'btn-3d-dark text-white/80 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setUnderTenK((prev) => !prev)}
                    className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg px-2.5 py-1 text-[11px] font-bold sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs ${
                      underTenK
                        ? 'btn-3d-warm text-white'
                        : 'btn-3d-dark text-white/80 hover:text-white'
                    }`}
                  >
                    <LuSlidersHorizontal className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span>Under ₹10,000</span>
                  </button>
                </div>
              </div>

              {/* Product Grid — 2 columns on mobile & desktop for compact e-commerce view */}
              <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-3 sm:p-5">
                {filteredProducts.length === 0 ? (
                  <div className="col-span-2 rounded-2xl border border-dashed border-white/15 py-8 text-center text-xs text-white/60 sm:py-10 sm:text-sm">
                    No NEXORA products match your current filter.
                  </div>
                ) : (
                  filteredProducts.map((product) => {
                    const ProductIcon =
                      PRODUCT_ICONS[product.iconKey] || LuHeadphones;
                    const inCart = cartIds.includes(product.id);
                    const isSelected = selectedProduct?.id === product.id;

                    return (
                      <div
                        key={product.id}
                        onClick={() => setSelectedProduct(product)}
                        className={`flex cursor-pointer flex-col justify-between rounded-xl border p-2.5 transition-all sm:rounded-2xl sm:p-4 ${
                          isSelected
                            ? 'border-[#00D4FF]/60 bg-white/10'
                            : 'border-white/10 bg-white/5 hover:border-white/25'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-1.5">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0057FF]/40 to-[#6A00F4]/40 text-[#00D4FF] sm:h-11 sm:w-11 sm:rounded-xl">
                              <ProductIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                            </div>
                            <span className="rounded-full bg-[#FF007A]/20 px-2 py-0.5 text-[9px] font-bold text-[#FF85C0] sm:px-2.5 sm:text-[10px]">
                              {product.badge}
                            </span>
                          </div>

                          <h4 className="mt-2 line-clamp-2 font-display text-xs font-bold leading-snug text-white sm:mt-3 sm:line-clamp-none sm:text-sm">
                            {product.name}
                          </h4>
                          <p className="mt-0.5 truncate text-[10px] text-white/55 sm:text-[11px]">
                            {product.specs}
                          </p>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 sm:mt-3">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-xs font-extrabold text-white sm:text-base">
                              ₹{product.price.toLocaleString('en-IN')}
                            </span>
                            <span className="hidden items-center gap-0.5 text-[11px] text-[#FFB800] sm:inline-flex">
                              <LuStar className="h-3 w-3 fill-[#FFB800]" />
                              {product.rating}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCart(product.id);
                            }}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs ${
                              inCart
                                ? 'btn-3d-sm bg-gradient-to-b from-[#33E5FF] to-[#00A3CC] text-[#0B1026]'
                                : 'btn-3d-dark text-white'
                            }`}
                          >
                            {inCart ? (
                              <>
                                <LuCheck className="h-3 w-3 stroke-[3] sm:h-3.5 sm:w-3.5" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <LuPlus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Active Product Details Bar */}
              {selectedProduct && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0E142E] px-3 py-2.5 text-[11px] sm:px-5 sm:py-3 sm:text-xs">
                  <div className="flex min-w-0 flex-1 items-center gap-2 text-white/80">
                    <LuTag className="h-3.5 w-3.5 shrink-0 text-[#FFB800]" />
                    <span className="truncate">
                      <strong className="text-white">Details:</strong>{' '}
                      {selectedProduct.name} ({selectedProduct.category})
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[#00D4FF] sm:text-[11px]">
                    Cart: {cartIds.length}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
