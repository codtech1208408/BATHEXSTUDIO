import React, { useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Download,
  FileCheck2,
  Heart,
  Headphones,
  LogOut,
  MapPin,
  Package,
  Star,
  Upload,
  User,
  Wallet,
  Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/siteData';

export const AccountPage: React.FC = () => {
  const {
    isLoggedIn,
    setIsLoggedIn,
    user,
    setUser,
    orders,
    bookings,
    wishlist,
    toggleWishlist,
    addToCart,
    showToast,
  } = useApp();

  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [activeTab, setActiveTab] = useState<
    'profile' | 'orders' | 'bookings' | 'payments' | 'wishlist' | 'reviews' | 'support'
  >('orders');
  const [newAddress, setNewAddress] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  if (!isLoggedIn) {
    return (
      <div className="bg-cream py-12">
        <div className="mx-auto max-w-md px-4">
          <div className="rounded-2xl border border-gold/30 bg-white p-8 shadow-card">
            <h1 className="text-center font-serif text-2xl font-bold text-navy">
              {authMode === 'login'
                ? 'Customer Login'
                : authMode === 'register'
                ? 'Create Account'
                : 'Reset Password'}
            </h1>
            <p className="mt-1 text-center text-xs text-gray-500">
              Access your orders, renovation bookings &amp; wishlist
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (authMode === 'forgot') {
                  showToast('Password reset link sent to your email (Demo)');
                  setAuthMode('login');
                } else {
                  setIsLoggedIn(true);
                  showToast('Signed in to Bathex Studio');
                }
              }}
              className="mt-6 space-y-4"
            >
              {authMode === 'register' && (
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                />
              )}
              <input
                required
                type="email"
                defaultValue="ramesh.k@example.com"
                placeholder="Email Address"
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              {authMode !== 'forgot' && (
                <input
                  required
                  type="password"
                  defaultValue="••••••••"
                  placeholder="Password"
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                />
              )}
              <button
                type="submit"
                className="gold-gradient gold-gradient-hover w-full rounded-lg py-2.5 text-sm font-bold text-navy shadow-gold"
              >
                {authMode === 'login'
                  ? 'Login →'
                  : authMode === 'register'
                  ? 'Register →'
                  : 'Send Reset Link'}
              </button>
            </form>

            <div className="mt-5 flex justify-between text-xs font-semibold text-navy">
              <button
                onClick={() =>
                  setAuthMode(authMode === 'login' ? 'register' : 'login')
                }
                className="hover:text-gold-dark"
              >
                {authMode === 'login' ? 'New customer? Register' : 'Back to Login'}
              </button>
              {authMode === 'login' && (
                <button
                  onClick={() => setAuthMode('forgot')}
                  className="text-gray-500 hover:text-navy"
                >
                  Forgot Password?
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const tabs = [
    { id: 'orders' as const, label: 'Project Process', icon: Package },
    { id: 'bookings' as const, label: 'Renovation Bookings', icon: Calendar },
    { id: 'payments' as const, label: 'Payment Details', icon: Wallet },
    { id: 'profile' as const, label: 'Profile & Addresses', icon: User },
    { id: 'wishlist' as const, label: 'Wishlist', icon: Heart },
    { id: 'reviews' as const, label: 'Ratings & Reviews', icon: Star },
    { id: 'support' as const, label: 'Customer Support', icon: Headphones },
  ];

  return (
    <div className="bg-cream py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-navy">
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-gray-600">{user.email} • {user.phone}</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-navy hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`mb-1 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                      active
                        ? 'bg-navy text-gold-light'
                        : 'text-navy hover:bg-gold-soft'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Panel */}
          <div className="lg:col-span-9">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                      <div>
                        <span className="text-xs text-gray-500">Order #</span>
                        <span className="ml-1 font-bold text-navy">
                          {order.orderNumber}
                        </span>
                        <span className="ml-3 text-xs text-gray-500">{order.date}</span>
                      </div>
                      <span className="gold-gradient rounded-full px-3 py-0.5 text-xs font-bold text-navy">
                        {order.status}
                      </span>
                    </div>

                    {/* Project Process Stepper (matching Staff Project Details layout) */}
                    {(() => {
                      const processSteps = [
                        { label: 'Assigned', icon: Check },
                        { label: 'Site Visit', icon: Check },
                        { label: 'Work in Progress', icon: Wrench },
                        { label: 'Finished', icon: FileCheck2 },
                        { label: 'Completed', icon: CheckCircle2 },
                      ];
                      const activeStepIdx =
                        order.status === 'Delivered'
                          ? 4
                          : order.status === 'Shipped'
                          ? 2
                          : order.status === 'Processing'
                          ? 1
                          : 0;
                      const pct =
                        order.status === 'Delivered'
                          ? 100
                          : order.status === 'Shipped'
                          ? 60
                          : order.status === 'Processing'
                          ? 35
                          : 15;

                      return (
                        <div className="my-4 rounded-xl border border-gray-100 bg-slate-50/70 p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-navy sm:text-sm">
                              Project Process
                            </span>
                            <span className="text-xs font-bold text-navy">
                              {pct}% Completed
                            </span>
                          </div>

                          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                            <div
                              style={{ width: `${pct}%` }}
                              className="gold-gradient h-full rounded-full transition-all duration-300"
                            />
                          </div>

                          <div className="mt-4 grid grid-cols-5 gap-1 text-center">
                            {processSteps.map((step, idx) => {
                              const Icon = step.icon;
                              const done = idx <= activeStepIdx;
                              const current = idx === activeStepIdx;
                              return (
                                <div key={step.label} className="flex flex-col items-center">
                                  <div
                                    className={`flex items-center justify-center rounded-full transition ${
                                      current
                                        ? 'gold-gradient h-9 w-9 text-navy shadow-gold'
                                        : done
                                        ? 'h-7 w-7 bg-gold-dark text-white'
                                        : 'h-7 w-7 border border-gray-300 bg-gray-100 text-gray-400'
                                    }`}
                                  >
                                    <Icon className="h-3.5 w-3.5" />
                                  </div>
                                  <span
                                    className={`mt-1.5 text-[10px] leading-tight ${
                                      current
                                        ? 'font-bold text-navy'
                                        : done
                                        ? 'font-semibold text-gray-700'
                                        : 'text-gray-400'
                                    }`}
                                  >
                                    {step.label}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-sm">
                      <span className="font-bold text-navy">
                        Total: ₹{order.total.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => showToast(`Downloading invoice for ${order.orderNumber}`)}
                        className="flex items-center gap-1.5 rounded-lg border border-navy px-3 py-1.5 text-xs font-bold text-navy hover:bg-navy hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download Invoice</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-bold text-navy">
                        Booking {b.id} — {b.bathroomType}
                      </h3>
                      <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-gold-dark">
                        {b.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      Size: {b.length} ft × {b.width} ft • Package:{' '}
                      <strong className="uppercase">{b.packageId}</strong> • Site Visit:{' '}
                      {b.visitDate} ({b.visitTime})
                    </p>
                    <div className="mt-4 rounded-xl border border-gray-100 bg-slate-50/70 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-navy sm:text-sm">
                          Project Process
                        </span>
                        <span className="text-xs font-bold text-navy">60% Completed</span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                        <div className="gold-gradient h-full w-[60%] rounded-full" />
                      </div>
                      <div className="mt-4 grid grid-cols-5 gap-1 text-center">
                        {[
                          { label: 'Assigned', icon: Check, done: true, current: false },
                          { label: 'Site Visit', icon: Check, done: true, current: false },
                          { label: 'Work in Progress', icon: Wrench, done: true, current: true },
                          { label: 'Finished', icon: FileCheck2, done: false, current: false },
                          { label: 'Completed', icon: CheckCircle2, done: false, current: false },
                        ].map((step) => {
                          const Icon = step.icon;
                          return (
                            <div key={step.label} className="flex flex-col items-center">
                              <div
                                className={`flex items-center justify-center rounded-full ${
                                  step.current
                                    ? 'gold-gradient h-9 w-9 text-navy shadow-gold'
                                    : step.done
                                    ? 'h-7 w-7 bg-gold-dark text-white'
                                    : 'h-7 w-7 border border-gray-300 bg-gray-100 text-gray-400'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </div>
                              <span
                                className={`mt-1.5 text-[10px] leading-tight ${
                                  step.current
                                    ? 'font-bold text-navy'
                                    : step.done
                                    ? 'font-semibold text-gray-700'
                                    : 'text-gray-400'
                                }`}
                              >
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => showToast(`Quotation PDF opened for ${b.id}`)}
                        className="gold-gradient rounded-lg px-4 py-2 text-xs font-bold text-navy"
                      >
                        View Quotation
                      </button>
                      <button
                        onClick={() => setActiveTab('payments')}
                        className="rounded-lg border border-navy px-4 py-2 text-xs font-bold text-navy hover:bg-navy hover:text-white"
                      >
                        View Payment &amp; Balance
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'payments' && (() => {
              const customerPayments = [
                {
                  id: 'INST-01',
                  title: 'BK-2026-308 – Booking Advance (Bathex Premium)',
                  total: 25000,
                  paid: 25000,
                  date: '18 Dec 2026 • UPI',
                },
                {
                  id: 'INST-02',
                  title: 'BK-2026-308 – Material & Tiling Stage',
                  total: 50000,
                  paid: 35000,
                  date: '26 Dec 2026 • Bank Transfer',
                },
                {
                  id: 'INST-03',
                  title: 'BK-2026-308 – Final Handover Settlement',
                  total: 65000,
                  paid: 0,
                  date: 'Pending on Completion',
                },
              ];
              const totalAmt = customerPayments.reduce((s, p) => s + p.total, 0);
              const totalPaid = customerPayments.reduce((s, p) => s + p.paid, 0);
              const totalBalance = totalAmt - totalPaid;

              return (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Wallet className="h-5 w-5 text-gold-dark" />
                      <h2 className="font-serif text-xl font-bold text-navy">
                        Payment Details
                      </h2>
                    </div>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-gold-dark">
                      Balance: ₹{totalBalance.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 text-center sm:grid-cols-3">
                    <div className="rounded-xl bg-slate-50 p-3.5">
                      <p className="text-xs font-semibold text-gray-500">Total Amount</p>
                      <p className="mt-0.5 text-lg font-extrabold text-navy">
                        ₹{totalAmt.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-3.5">
                      <p className="text-xs font-semibold text-emerald-700">Paid</p>
                      <p className="mt-0.5 text-lg font-extrabold text-emerald-700">
                        ₹{totalPaid.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="rounded-xl bg-amber-50 p-3.5">
                      <p className="text-xs font-semibold text-amber-700">Balance</p>
                      <p className="mt-0.5 text-lg font-extrabold text-amber-700">
                        ₹{totalBalance.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 divide-y divide-gray-100 rounded-xl border border-gray-100">
                    {customerPayments.map((pay) => {
                      const bal = pay.total - pay.paid;
                      return (
                        <div
                          key={pay.id}
                          className="flex flex-wrap items-center justify-between gap-2 p-4 text-xs sm:text-sm"
                        >
                          <div>
                            <p className="font-bold text-navy">{pay.title}</p>
                            <p className="mt-0.5 text-xs text-gray-500">
                              Total: ₹{pay.total.toLocaleString('en-IN')} • {pay.date}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-emerald-700">
                              Paid: ₹{pay.paid.toLocaleString('en-IN')}
                            </p>
                            <p
                              className={`text-xs font-bold ${
                                bal > 0 ? 'text-amber-700' : 'text-gray-400'
                              }`}
                            >
                              Balance: ₹{bal.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {activeTab === 'profile' && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-bold text-navy">
                  Personal Profile &amp; Saved Addresses
                </h2>
                <div className="mt-4 space-y-3">
                  {user.addresses.map((addr, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl bg-cream p-3.5 text-sm text-navy"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{addr}</span>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAddress.trim()) return;
                    setUser((prev) => ({
                      ...prev,
                      addresses: [...prev.addresses, newAddress.trim()],
                    }));
                    setNewAddress('');
                    showToast('Delivery address saved');
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Add new delivery address..."
                    className="flex-1 rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-navy px-4 py-2 text-xs font-bold text-white"
                  >
                    Save
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {wishlistedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-20 w-20 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-navy">{p.name}</div>
                      <div className="text-xs font-bold text-gold-dark">
                        ₹{p.price.toLocaleString('en-IN')} + GST
                      </div>
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => addToCart(p)}
                          className="gold-gradient rounded px-3 py-1 text-xs font-bold text-navy"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className="text-xs text-rose-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-bold text-navy">
                  Write a Review
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Share your feedback on our products or bathroom renovation service.
                </p>
                <div className="mt-4 flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= reviewRating
                            ? 'fill-gold text-gold'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Describe your experience with Bathex Studio..."
                  className="mt-3 w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-gold focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-gray-300 px-3 py-2 text-xs font-semibold text-navy hover:bg-cream">
                    <Upload className="h-4 w-4 text-gold-dark" />
                    <span>Upload Bathroom Photo</span>
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                  <button
                    onClick={() => {
                      setReviewText('');
                      showToast('Thank you! Your review has been submitted.');
                    }}
                    className="gold-gradient rounded-lg px-5 py-2 text-xs font-bold text-navy"
                  >
                    Submit Review
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'support' && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-bold text-navy">
                  Customer Support
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Need help with an order, warranty claim, or site visit? Reach our
                  Bengaluru support desk directly at <strong>+91 9110664236</strong> or{' '}
                  <strong>appexifyinnovative@gmail.com</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
