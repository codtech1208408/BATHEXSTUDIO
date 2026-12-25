import React, { useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingCart, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/siteData';

export const ProductModal: React.FC = () => {
  const {
    selectedProductModal,
    setSelectedProductModal,
    addToCart,
    wishlist,
    toggleWishlist,
    navigate,
  } = useApp();

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  if (!selectedProductModal) return null;
  const prod = selectedProductModal;
  const isWishlisted = wishlist.includes(prod.id);
  const currentSize = selectedSize || prod.sizes[0];
  const currentColor = selectedColor || prod.colors[0];

  const related = PRODUCTS.filter(
    (p) => p.id !== prod.id && (p.category === prod.category || p.brand === prod.brand)
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-cream pb-16">
      <div className="sticky top-0 z-20 border-b border-gold/25 bg-navy px-4 py-3 text-white shadow-md sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => setSelectedProductModal(null)}
            className="flex items-center gap-2 rounded-lg border border-gold/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-navy sm:text-sm"
          >
            <span>← Back</span>
          </button>
          <div className="line-clamp-1 font-serif text-base font-bold text-white sm:text-lg">
            {prod.name}
          </div>
          <button
            onClick={() => setSelectedProductModal(null)}
            aria-label="Close product details"
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-gold hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          {/* Images */}
          <div>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-cream">
              <img
                src={prod.images[activeImg] || prod.image}
                alt={prod.name}
                className="h-72 w-full object-cover sm:h-80"
              />
            </div>
            <div className="mt-3 flex gap-2">
              {prod.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`overflow-hidden rounded-lg border-2 ${
                    activeImg === i ? 'border-gold' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="h-16 w-16 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-gold-soft px-3 py-0.5 text-xs font-bold text-gold-dark">
                {prod.brand} • {prod.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Check className="h-3.5 w-3.5" />
                {prod.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <h2 className="mt-2 font-serif text-2xl font-bold text-navy">{prod.name}</h2>

            <div className="mt-2 flex items-center gap-2 text-sm">
              <div className="flex items-center gap-1 text-gold">
                <Star className="h-4 w-4 fill-gold" />
                <span className="font-bold text-navy">{prod.rating}</span>
              </div>
              <span className="text-gray-500">({prod.reviewsCount} Reviews)</span>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-bold text-navy">
                ₹{prod.price.toLocaleString('en-IN')}
                {prod.unitLabel || ''}
              </span>
              <span className="text-sm text-gray-400 line-through">
                ₹{prod.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="gold-gradient rounded px-2 py-0.5 text-xs font-bold text-navy">
                {prod.discountPercent}% OFF
              </span>
              <span className="text-xs font-medium text-gray-600">
                + {prod.gstPercent}% GST
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              {prod.description}
            </p>

            {/* Size & Color */}
            <div className="mt-4 space-y-3">
              <div>
                <div className="text-xs font-bold uppercase text-navy">Available Size</div>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {prod.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                        currentSize === sz
                          ? 'border-gold bg-navy text-white'
                          : 'border-gray-200 bg-white text-navy'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase text-navy">
                  Colour / Finish
                </div>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {prod.colors.map((clr) => (
                    <button
                      key={clr}
                      onClick={() => setSelectedColor(clr)}
                      className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                        currentColor === clr
                          ? 'border-gold bg-navy text-white'
                          : 'border-gray-200 bg-white text-navy'
                      }`}
                    >
                      {clr}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center rounded-lg border border-gray-300">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-navy hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-navy">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="p-2.5 text-navy hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={() => toggleWishlist(prod.id)}
                  aria-label="Toggle wishlist"
                  className={`flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-xs font-semibold ${
                    isWishlisted
                      ? 'border-rose-300 bg-rose-50 text-rose-600'
                      : 'border-gray-200 text-gray-600 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                  <span>{isWishlisted ? 'Wishlisted' : 'Wishlist'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => addToCart(prod, qty, currentSize, currentColor)}
                  className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-navy bg-white px-4 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
                >
                  <ShoppingCart className="h-4 w-4 shrink-0" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => {
                    addToCart(prod, qty, currentSize, currentColor);
                    setSelectedProductModal(null);
                    navigate('cart');
                  }}
                  className="gold-gradient gold-gradient-hover flex h-11 items-center justify-center whitespace-nowrap rounded-lg px-4 text-sm font-bold text-navy shadow-gold"
                >
                  Buy Now →
                </button>
              </div>
            </div>

            {/* Specifications */}
            <div className="mt-6 border-t border-gray-100 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                Specifications
              </h3>
              <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                {Object.entries(prod.specifications).map(([k, v]) => (
                  <div key={k} className="flex justify-between rounded bg-cream px-2.5 py-1.5">
                    <span className="text-gray-500">{k}</span>
                    <span className="font-semibold text-navy">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="border-t border-gray-100 bg-cream p-6">
            <h3 className="font-serif text-lg font-bold text-navy">Related Products</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setSelectedProductModal(r);
                    setActiveImg(0);
                    setQty(1);
                  }}
                  className="flex items-center gap-3 rounded-xl bg-white p-2.5 text-left shadow-sm transition hover:shadow-md"
                >
                  <img
                    src={r.image}
                    alt={r.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div>
                    <div className="line-clamp-1 text-xs font-bold text-navy">
                      {r.name}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-gold-dark">
                      ₹{r.price.toLocaleString('en-IN')} + GST
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
