import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Smartphone, Truck, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CheckoutPage: React.FC = () => {
  const { cart, user, placeOrder, navigate } = useApp();

  const [fullName, setFullName] = useState(user.name);
  const [mobile, setMobile] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [shippingAddress, setShippingAddress] = useState(user.addresses[0] || '');
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [billingAddress, setBillingAddress] = useState(user.addresses[0] || '');
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe)');

  const subtotal = cart.reduce((s, item) => s + item.product.price * item.quantity, 0);
  const gstTotal = Math.round(subtotal * 0.18);
  const deliveryCharge = subtotal >= 10000 ? 0 : 499;
  const total = subtotal + gstTotal + deliveryCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    placeOrder({
      items: cart,
      subtotal,
      gstTotal,
      deliveryCharge,
      discount: 0,
      total,
      customerName: fullName,
      mobile,
      email,
      shippingAddress,
      paymentMethod,
    });
    navigate('order-confirmation');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-cream py-16 text-center">
        <p className="font-serif text-xl font-bold text-navy">
          No items in cart for checkout.
        </p>
        <button
          onClick={() => navigate('products')}
          className="gold-gradient mt-4 rounded-lg px-6 py-2.5 text-sm font-bold text-navy"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const paymentOptions = [
    { label: 'UPI (GPay / PhonePe)', icon: Smartphone },
    { label: 'Credit / Debit Card', icon: CreditCard },
    { label: 'Net Banking', icon: Wallet },
    { label: 'Cash / Pay on Delivery', icon: Truck },
  ];

  return (
    <div className="bg-cream py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h1 className="font-serif text-3xl font-bold text-navy">Checkout</h1>
        <p className="mt-1 text-sm text-gray-600">
          Complete your order details below. (Frontend UI Demo — No real payment charged)
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-navy">
                Customer &amp; Delivery Details
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Customer Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Shipping Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-navy">
                    <input
                      type="checkbox"
                      checked={sameAsShipping}
                      onChange={(e) => setSameAsShipping(e.target.checked)}
                      className="accent-gold"
                    />
                    Billing address same as shipping address
                  </label>
                  {!sameAsShipping && (
                    <textarea
                      required
                      rows={2}
                      placeholder="Enter billing address"
                      value={billingAddress}
                      onChange={(e) => setBillingAddress(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-navy">
                Payment Method (UI Selection)
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {paymentOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.label;
                  return (
                    <button
                      type="button"
                      key={opt.label}
                      onClick={() => setPaymentMethod(opt.label)}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                        active
                          ? 'border-gold bg-navy text-white'
                          : 'border-gray-200 bg-cream text-navy hover:border-gold/60'
                      }`}
                    >
                      <Icon className="h-5 w-5 text-gold" />
                      <span className="text-sm font-semibold">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-card">
              <h2 className="font-serif text-xl font-bold text-navy">Order Summary</h2>
              <div className="mt-4 space-y-2.5 border-b border-gray-100 pb-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-xs">
                    <span className="text-gray-700">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-bold text-navy">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GST (18%)</span>
                  <span>₹{gstTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="text-emerald-700">
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold text-navy">
                  <span>Total Payable</span>
                  <span className="text-gold-dark">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="gold-gradient gold-gradient-hover mt-6 w-full rounded-lg py-3 text-sm font-bold text-navy shadow-gold transition"
              >
                Place Order →
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-gray-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>100% Genuine Products &amp; Secure Checkout</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
