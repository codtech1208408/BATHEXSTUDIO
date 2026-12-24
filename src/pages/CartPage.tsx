import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CartPage: React.FC = () => {
  const { cart, updateCartQty, removeFromCart, navigate, showToast } = useApp();
  const [coupon, setCoupon] = useState('');
  const [appliedDiscountRate, setAppliedDiscountRate] = useState(0);

  const subtotal = cart.reduce((s, item) => s + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * appliedDiscountRate);
  const discountedSubtotal = subtotal - discount;
  const gstTotal = Math.round(discountedSubtotal * 0.18);
  const deliveryCharge = subtotal === 0 || subtotal >= 10000 ? 0 : 499;
  const totalAmount = discountedSubtotal + gstTotal + deliveryCharge;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'BATHEX10') {
      setAppliedDiscountRate(0.1);
      showToast('Coupon BATHEX10 applied (10% OFF)');
    } else {
      setAppliedDiscountRate(0);
      showToast('Try coupon code BATHEX10 for 10% OFF');
    }
  };

  return (
    <div className="bg-cream py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h1 className="font-serif text-3xl font-bold text-navy">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-card">
            <ShoppingBag className="mx-auto h-12 w-12 text-gold" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-navy">
              Your Cart is Empty
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Explore our luxury sanitaryware, faucets, showers, and bathroom mirrors.
            </p>
            <button
              onClick={() => navigate('products')}
              className="gold-gradient gold-gradient-hover mt-6 rounded-lg px-6 py-3 text-sm font-bold text-navy shadow-gold"
            >
              Shop Bathroom Products →
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-gold-dark">
                      {item.product.brand}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-navy">
                      {item.product.name}
                    </h3>
                    <div className="mt-1 text-xs text-gray-500">
                      {item.selectedSize} • {item.selectedColor}
                    </div>
                    <div className="mt-2 text-sm font-bold text-navy">
                      ₹{item.product.price.toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-normal text-gray-500">+ 18% GST</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center rounded-lg border border-gray-300">
                      <button
                        onClick={() =>
                          updateCartQty(item.product.id, item.quantity - 1)
                        }
                        className="p-1.5 text-navy hover:bg-gray-100"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-3 text-sm font-bold text-navy">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateCartQty(item.product.id, item.quantity + 1)
                        }
                        className="p-1.5 text-navy hover:bg-gray-100"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-card">
                <h2 className="font-serif text-xl font-bold text-navy">Order Summary</h2>

                <form onSubmit={handleApplyCoupon} className="mt-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Coupon (e.g. BATHEX10)"
                      className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-xs text-navy focus:border-gold focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-navy-light"
                  >
                    Apply
                  </button>
                </form>

                <div className="mt-5 space-y-2.5 border-t border-gray-100 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold text-navy">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount (10%)</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated GST (18%)</span>
                    <span className="font-semibold text-navy">
                      ₹{gstTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Charges</span>
                    <span className="font-semibold text-emerald-700">
                      {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold text-navy">
                    <span>Total Amount</span>
                    <span className="text-gold-dark">
                      ₹{totalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('checkout')}
                  className="gold-gradient gold-gradient-hover mt-6 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-bold text-navy shadow-gold transition"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
