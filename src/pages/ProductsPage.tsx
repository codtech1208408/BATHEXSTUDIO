import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Heart,
  RotateCcw,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/siteData';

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
      {/* Hero Banner */}
      <section className="navy-gradient relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-12 md:py-10">
          <div className="md:col-span-7">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">
              Bathroom <span className="text-gold-light">Products</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm text-white/85 sm:text-base">
              Premium Sanitaryware, Fittings &amp; Accessories for Modern Bathrooms.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-gold/30 shadow-lg">
              <img
                src="/images/prod-basin.png"
                alt="Bathroom Products"
                className="h-40 w-full object-cover sm:h-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Benefits */}
      <section className="border-b border-gray-200 bg-white py-3.5">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:px-6">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.label} className="flex items-center justify-center gap-2 text-xs font-bold text-navy sm:text-sm">
                <Icon className="h-5 w-5 text-gold-dark" />
                <span>{b.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content: Category Sidebar + Product Grid */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        {/* Mobile Horizontal Category Pills */}
        <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-gold bg-navy text-gold-light'
                    : 'border-gray-200 bg-white text-navy'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop Category Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-36 rounded-2xl border border-gray-200 bg-white p-4 shadow-card">
              <h2 className="border-b border-gray-100 pb-3 font-serif text-lg font-bold text-navy">
                Categories
              </h2>
              <ul className="mt-3 space-y-1">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <li key={cat}>
                      <button
                        onClick={() => setSelectedCategory(cat)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                          active
                            ? 'bg-navy font-semibold text-gold-light'
                            : 'text-navy hover:bg-gold-soft'
                        }`}
                      >
                        <span>{cat}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Search, Filters & Product Grid */}
          <div className="lg:col-span-9">
            {/* Search & Filter Bar */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for bathroom products..."
                  className="w-full rounded-lg border border-gray-200 bg-cream py-2.5 pl-10 pr-4 text-sm text-navy focus:border-gold focus:outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy focus:border-gold focus:outline-none"
                >
                  <option value="featured">Sort By: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                </select>

                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy focus:border-gold focus:outline-none"
                >
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      Brand: {b}
                    </option>
                  ))}
                </select>

                <select
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy focus:border-gold focus:outline-none"
                >
                  <option value={60000}>Price: All</option>
                  <option value={5000}>Under ₹5,000</option>
                  <option value={15000}>Under ₹15,000</option>
                  <option value={25000}>Under ₹25,000</option>
                </select>

                <button
                  onClick={() => {
                    setSelectedCategory('All Products');
                    setSearchQuery('');
                    setSelectedBrand('All');
                    setMaxPrice(60000);
                    setSortBy('featured');
                  }}
                  className="ml-auto flex items-center gap-1.5 rounded-lg border border-gold/50 bg-gold-soft px-3 py-1.5 text-xs font-bold text-navy hover:bg-gold/20"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Reset Filter</span>
                </button>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-white p-10 text-center shadow-sm">
                <p className="font-serif text-lg font-bold text-navy">
                  No matching products found
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Try clearing filters or searching a different keyword.
                </p>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-5 xl:grid-cols-3">
                {filteredProducts.map((prod) => {
                  const isWished = wishlist.includes(prod.id);
                  return (
                    <div
                      key={prod.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
                    >
                      <div>
                        <div className="relative aspect-square overflow-hidden bg-cream">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            onClick={() => setSelectedProductModal(prod)}
                            className="h-full w-full cursor-pointer object-cover transition duration-500 hover:scale-105"
                          />
                          <button
                            onClick={() => toggleWishlist(prod.id)}
                            aria-label="Wishlist"
                            className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm hover:text-rose-500"
                          >
                            <Heart
                              className={`h-4 w-4 ${
                                isWished ? 'fill-rose-500 text-rose-500' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <div className="p-2.5 sm:p-3.5">
                          <h3
                            onClick={() => setSelectedProductModal(prod)}
                            className="line-clamp-2 cursor-pointer text-xs font-bold text-navy hover:text-gold-dark sm:text-sm"
                          >
                            {prod.name}
                          </h3>

                          <div className="mt-1.5 flex items-center gap-1 text-[11px] sm:text-xs">
                            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                            <span className="font-bold text-navy">{prod.rating}</span>
                            <span className="text-gray-500">
                              ({prod.reviewsCount} Reviews)
                            </span>
                          </div>

                          <div className="mt-2">
                            <div className="flex flex-wrap items-baseline gap-1">
                              <span className="text-sm font-bold text-navy sm:text-base">
                                ₹{prod.price.toLocaleString('en-IN')}
                                {prod.unitLabel || ''}
                              </span>
                              <span className="text-[10px] font-medium text-gray-500 sm:text-xs">
                                + GST
                              </span>
                            </div>

                            <div className="mt-0.5 flex items-center gap-1.5">
                              <span className="text-[11px] text-gray-400 line-through">
                                ₹{prod.originalPrice.toLocaleString('en-IN')}
                              </span>
                              <span className="gold-gradient rounded px-1.5 py-0.5 text-[10px] font-bold text-navy">
                                {prod.discountPercent}% OFF
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 border-t border-gray-100 p-2 sm:gap-2 sm:p-3">
                        <button
                          onClick={() => addToCart(prod)}
                          className="flex h-8 flex-[1.35] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-gray-300 bg-white px-1.5 text-[9.5px] font-bold text-navy transition hover:border-navy hover:bg-gray-50 sm:h-9 sm:flex-1 sm:text-xs"
                        >
                          <ShoppingCart className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                          <span>Add to Cart</span>
                        </button>
                        <button
                          onClick={() => {
                            addToCart(prod);
                            navigate('cart');
                          }}
                          className="flex h-8 flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-navy px-1.5 text-[9.5px] font-bold text-white transition hover:bg-navy-light sm:h-9 sm:text-xs"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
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
