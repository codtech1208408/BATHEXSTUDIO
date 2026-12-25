import React, { useMemo, useState } from 'react';
import {
  Award,
  Bath,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Grid,
  Heart,
  Layers,
  LayoutGrid,
  Lightbulb,
  Package,
  RotateCcw,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/siteData';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'All Products': LayoutGrid,
  'Wash Basins': Droplets,
  Toilets: Bath,
  Showers: Sparkles,
  'Taps & Faucets': Wrench,
  'Bathroom Tiles': Grid,
  'Vanity & Cabinets': Layers,
  Accessories: Package,
  'Bath Tubs': Bath,
  'Mirrors & Lighting': Lightbulb,
};

export const ProductsPage: React.FC = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addToCart,
    wishlist,
    toggleWishlist,
    setSelectedProductModal,
    navigate,
  } = useApp();

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>(
    'featured'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(60000);

  const brands = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat =
        selectedCategory === 'All Products' || p.category === selectedCategory;
      const matchSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const matchPrice = p.price <= maxPrice;
      return matchCat && matchSearch && matchBrand && matchPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, searchQuery, selectedBrand, maxPrice, sortBy]);

  const benefits = [
    { icon: Truck, label: 'Pan India Delivery' },
    { icon: CheckCircle2, label: 'Genuine Products' },
    { icon: Award, label: 'Top Brands' },
    { icon: RotateCcw, label: 'Easy Returns' },
  ];

  return (
    <div className="bg-cream pb-12">
      {/* Hero Banner matching reference */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-12 items-stretch">
          <div className="relative z-10 col-span-7 flex flex-col justify-center px-4 py-6 sm:px-6 sm:py-10">
            <h1 className="font-serif text-xl font-bold sm:text-4xl">
              Bathroom Products
            </h1>
            <p className="mt-1 text-[10.5px] leading-snug text-white/90 sm:mt-2 sm:text-base">
              Premium Sanitaryware, Fittings &amp; Accessories for Modern Bathrooms
            </p>
          </div>
          <div className="relative col-span-5 min-h-[110px] sm:min-h-[175px]">
            <img
              src="/images/prod-mirror.png"
              alt="Bathroom Products"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/35 to-transparent" />
          </div>
        </div>
      </section>

      {/* Floating Product Benefits Bar */}
      <section className="relative z-10 mx-auto -mt-3 max-w-7xl px-2 sm:-mt-4 sm:px-6">
        <div className="grid grid-cols-4 gap-1 rounded-2xl border border-gray-200 bg-white px-2 py-2.5 shadow-sm sm:gap-4 sm:px-6 sm:py-3.5">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.label}
                className="flex items-center justify-center gap-1 text-left sm:gap-2"
              >
                <Icon className="h-4 w-4 shrink-0 text-gold-dark sm:h-5 sm:w-5" />
                <span className="text-[8.5px] font-bold leading-tight text-navy sm:text-sm">
                  {b.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content: Left Category Sidebar (mobile & desktop) + Right Grid */}
      <div className="mx-auto mt-4 max-w-7xl px-2 sm:mt-6 sm:px-6">
        <div className="flex items-start gap-2 sm:gap-6">
          {/* Left Category Sidebar */}
          <aside className="w-[78px] shrink-0 sm:w-56 lg:w-64">
            <div className="sticky top-16 space-y-1.5 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-card sm:top-36 sm:p-3">
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const Icon = CATEGORY_ICONS[cat] || LayoutGrid;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex w-full flex-col items-center gap-1 rounded-xl px-1.5 py-2 text-center transition sm:flex-row sm:gap-3 sm:px-3 sm:py-2.5 sm:text-left ${
                      active
                        ? 'bg-navy font-bold text-gold-light shadow-sm'
                        : 'border border-gray-100 bg-cream/60 font-semibold text-navy hover:border-gold/50 hover:bg-gold-soft'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 sm:h-5 sm:w-5 ${
                        active ? 'text-gold-light' : 'text-gold-dark'
                      }`}
                    />
                    <span className="text-[9.5px] leading-tight sm:text-sm">{cat}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Column: Search, Filters & Product Grid */}
          <div className="min-w-0 flex-1">
            {/* Search & Filter Bar */}
            <div className="rounded-2xl border border-gray-200 bg-white p-2.5 shadow-sm sm:p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400 sm:h-4 sm:w-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for bathroom products..."
                  className="w-full rounded-full border border-gray-200 bg-cream py-1.5 pl-8 pr-3 text-xs text-navy focus:border-gold focus:outline-none sm:py-2.5 sm:pl-10 sm:text-sm"
                />
              </div>

              <div className="no-scrollbar mt-2 flex flex-nowrap items-center gap-1 overflow-x-auto sm:mt-3 sm:flex-wrap sm:gap-2.5">
                <div className="relative shrink-0">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="appearance-none rounded-full border border-gray-200 bg-white py-1 pl-2 pr-5 text-[9.5px] font-semibold text-navy focus:border-gold focus:outline-none sm:py-1.5 sm:pl-3 sm:pr-7 sm:text-xs"
                  >
                    <option value="featured">Sort By</option>
                    <option value="price-asc">Low–High</option>
                    <option value="price-desc">High–Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-navy sm:right-2 sm:h-3.5 sm:w-3.5" />
                </div>

                <div className="relative shrink-0">
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="appearance-none rounded-full border border-gray-200 bg-white py-1 pl-2 pr-5 text-[9.5px] font-semibold text-navy focus:border-gold focus:outline-none sm:py-1.5 sm:pl-3 sm:pr-7 sm:text-xs"
                  >
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b === 'All' ? 'Brand' : b}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-navy sm:right-2 sm:h-3.5 sm:w-3.5" />
                </div>

                <div className="relative shrink-0">
                  <select
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="appearance-none rounded-full border border-gray-200 bg-white py-1 pl-2 pr-5 text-[9.5px] font-semibold text-navy focus:border-gold focus:outline-none sm:py-1.5 sm:pl-3 sm:pr-7 sm:text-xs"
                  >
                    <option value={60000}>Price</option>
                    <option value={5000}>≤ ₹5,000</option>
                    <option value={15000}>≤ ₹15,000</option>
                    <option value={25000}>≤ ₹25,000</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-navy sm:right-2 sm:h-3.5 sm:w-3.5" />
                </div>

                <button
                  onClick={() => {
                    setSelectedCategory('All Products');
                    setSearchQuery('');
                    setSelectedBrand('All');
                    setMaxPrice(60000);
                    setSortBy('featured');
                  }}
                  className="ml-auto flex shrink-0 items-center gap-1 rounded-full border border-gold/50 bg-gold-soft px-2 py-1 text-[9.5px] font-bold text-navy hover:bg-gold/20 sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  <SlidersHorizontal className="h-2.5 w-2.5 shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-4 rounded-2xl bg-white p-8 text-center shadow-sm">
                <p className="font-serif text-base font-bold text-navy sm:text-lg">
                  No matching products found
                </p>
                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  Try clearing filters or searching a different keyword.
                </p>
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:mt-5 sm:gap-4 xl:grid-cols-3">
                {filteredProducts.map((prod, idx) => {
                  const isWished = wishlist.includes(prod.id);
                  return (
                    <Reveal key={prod.id} variant="zoom-in" delay={idx * 45} className="flex">
                      <div className="glass-card flex w-full flex-col justify-between overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:rounded-2xl">
                      <div>
                        <div className="relative aspect-[4/3] overflow-hidden bg-cream sm:aspect-square">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            onClick={() => setSelectedProductModal(prod)}
                            className="h-full w-full cursor-pointer object-cover transition duration-500 hover:scale-105"
                          />
                          <button
                            onClick={() => toggleWishlist(prod.id)}
                            aria-label="Wishlist"
                            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm hover:text-rose-500 sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8"
                          >
                            <Heart
                              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                                isWished ? 'fill-rose-500 text-rose-500' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <div className="p-2 sm:p-3.5">
                          <h3
                            onClick={() => setSelectedProductModal(prod)}
                            className="line-clamp-2 cursor-pointer text-[10.5px] font-bold leading-tight text-navy hover:text-gold-dark sm:text-sm"
                          >
                            {prod.name}
                          </h3>

                          <div className="mt-1 flex items-center gap-0.5 text-[9.5px] sm:gap-1 sm:text-xs">
                            <Star className="h-3 w-3 fill-gold text-gold sm:h-3.5 sm:w-3.5" />
                            <span className="font-bold text-navy">{prod.rating}</span>
                            <span className="truncate text-gray-500">
                              ({prod.reviewsCount} Reviews)
                            </span>
                          </div>

                          <div className="mt-1.5">
                            <div className="flex flex-wrap items-baseline gap-0.5 sm:gap-1">
                              <span className="text-xs font-bold text-navy sm:text-base">
                                ₹{prod.price.toLocaleString('en-IN')}
                                {prod.unitLabel || ''}
                              </span>
                              <span className="text-[9px] font-medium text-gray-500 sm:text-xs">
                                + GST
                              </span>
                            </div>

                            <div className="mt-0.5 flex flex-wrap items-center gap-1">
                              <span className="text-[9.5px] text-gray-400 line-through sm:text-[11px]">
                                ₹{prod.originalPrice.toLocaleString('en-IN')}
                              </span>
                              <span className="gold-gradient rounded px-1 py-0.5 text-[8.5px] font-bold text-navy sm:px-1.5 sm:text-[10px]">
                                {prod.discountPercent}% OFF
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 border-t border-gray-100 p-1.5 sm:gap-2 sm:p-3">
                        <button
                          onClick={() => addToCart(prod)}
                          className="flex h-7 min-w-0 flex-[1.2] items-center justify-center gap-0.5 whitespace-nowrap rounded-md border border-gray-300 bg-white px-1 text-[8px] font-semibold text-navy transition hover:border-navy hover:bg-gray-50 sm:h-9 sm:flex-1 sm:gap-1 sm:rounded-lg sm:text-xs sm:font-bold"
                        >
                          <ShoppingCart className="h-2.5 w-2.5 shrink-0 sm:h-3.5 sm:w-3.5" />
                          <span>Add to Cart</span>
                        </button>
                        <button
                          onClick={() => {
                            addToCart(prod);
                            navigate('cart');
                          }}
                          className="flex h-7 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-md bg-navy px-1 text-[8px] font-semibold text-white transition hover:bg-navy-light sm:h-9 sm:rounded-lg sm:text-xs sm:font-bold"
                        >
                          Buy Now
                        </button>
                      </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
