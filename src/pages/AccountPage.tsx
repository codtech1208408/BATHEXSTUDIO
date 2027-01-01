import React, { useState } from 'react';
import {
  Bell,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  Heart,
  Headphones,
  Home,
  LogOut,
  MapPin,
  Package,
  Star,
  Upload,
  User,
  Wallet,
  Wrench,
} from 'lucide-react';
import { ForgotPasswordFlow } from '../components/ForgotPasswordFlow';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/siteData';

export const AccountPage: React.FC = () => {
  const {
    isLoggedIn,
    setIsLoggedIn,
    customerTab: activeTab,
    setCustomerTab: setActiveTab,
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
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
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

            {authMode === 'forgot' ? (
              <div className="mt-6">
                <ForgotPasswordFlow
                  role="customer"
                  onToast={showToast}
                  onBack={() => setAuthMode('login')}
                  onSuccess={() => {
                    setAuthMode('login');
                    showToast('Password updated! Please sign in with your new password.');
                  }}
                />
              </div>
            ) : (
              <>
                {authError && (
                  <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                    {authError}
                  </div>
                )}
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setAuthError(null);
                    setAuthLoading(true);
                    try {
                      const res = await fetch('/api/admin-reset-password', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          action: authMode === 'register' ? 'register' : 'login',
                          role: 'customer',
                          name: authName.trim(),
                          email: authEmail.trim(),
                          password: authPassword,
                        }),
                      });
                      const data = (await res.json()) as {
                        ok?: boolean;
                        name?: string;
                        email?: string;
                        error?: string;
                      };
                      if (!res.ok || !data.ok) {
                        setAuthError(data.error || 'Authentication failed.');
                        return;
                      }
                      setUser((prev) => ({
                        ...prev,
                        name: data.name || authName.trim() || prev.name,
                        email: data.email || authEmail.trim() || prev.email,
                      }));
                      setIsLoggedIn(true);
                      showToast(
                        authMode === 'register'
                          ? 'Account created & signed in!'
                          : 'Signed in to Bathex Studio'
                      );
                    } catch {
                      setAuthError('Unable to reach authentication service.');
                    } finally {
                      setAuthLoading(false);
                    }
                  }}
                  className="mt-6 space-y-4"
                >
                  {authMode === 'register' && (
                    <input
                      required
                      type="text"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                    />
                  )}
                  <input
                    required
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
                  />
                  <div className="relative">
                    <input
                      required
                      minLength={6}
                      type={showAuthPassword ? 'text' : 'password'}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full rounded-lg border border-gray-300 py-2.5 pl-3.5 pr-10 text-sm focus:border-gold focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAuthPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy"
                    >
                      {showAuthPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="gold-gradient gold-gradient-hover w-full rounded-lg py-2.5 text-sm font-bold text-navy shadow-gold disabled:opacity-60"
                  >
                    {authLoading
                      ? 'Please wait...'
                      : authMode === 'login'
                      ? 'Login →'
                      : 'Register →'}
                  </button>
                </form>

                <div className="mt-5 flex justify-between text-xs font-semibold text-navy">
                  <button
                    onClick={() => {
                      setAuthError(null);
                      setAuthMode(authMode === 'login' ? 'register' : 'login');
                    }}
                    className="hover:text-gold-dark"
                  >
                    {authMode === 'login' ? 'New customer? Register' : 'Back to Login'}
                  </button>
                  {authMode === 'login' && (
                    <button
                      onClick={() => {
                        setAuthError(null);
                        setAuthMode('forgot');
                      }}
                      className="text-gray-500 hover:text-navy"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const tabs = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'orders' as const, label: 'Orders', icon: Package },
    { id: 'projects' as const, label: 'Projects', icon: Briefcase },
    { id: 'payments' as const, label: 'Payments', icon: Wallet },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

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
    <div className="min-h-[calc(100vh-56px)] bg-cream py-8 pb-24 sm:py-12 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            {activeTab === 'home' ? (
              <>
                <h1 className="font-serif text-3xl font-bold text-navy">
                  Welcome, {user.name}
                </h1>
                <p className="text-sm text-gray-600">
                  {user.email} • {user.phone}
                </p>
              </>
            ) : (
              <h1 className="font-serif text-3xl font-bold text-navy">
                {activeTab === 'orders'
                  ? 'My Orders & Bookings'
                  : activeTab === 'projects'
                  ? 'My Projects'
                  : activeTab === 'payments'
                  ? 'Payments & Invoices'
                  : 'My Profile'}
              </h1>
            )}
          </div>
          {activeTab === 'profile' && (
            <button
              onClick={() => setIsLoggedIn(false)}
              className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-navy hover:bg-gray-100"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop Sidebar Tabs */}
          <div className="hidden lg:col-span-3 lg:block">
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
            {activeTab === 'home' && (
              <div className="space-y-5">
                {/* Summary KPI Cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs">
                    <p className="text-xs font-semibold text-gray-500">Recent Orders</p>
                    <p className="mt-1 text-2xl font-extrabold text-navy">{orders.length}</p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs">
                    <p className="text-xs font-semibold text-gray-500">Active Projects</p>
                    <p className="mt-1 text-2xl font-extrabold text-navy">{bookings.length}</p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-xs">
                    <p className="text-xs font-semibold text-emerald-700">Paid Amount</p>
                    <p className="mt-1 text-xl font-extrabold text-emerald-700">
                      ₹{totalPaid.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-xs">
                    <p className="text-xs font-semibold text-amber-700">Balance Due</p>
                    <p className="mt-1 text-xl font-extrabold text-amber-700">
                      ₹{totalBalance.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                {/* Active Project Snapshot */}
                {bookings[0] && (
                  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                          Active Project
                        </p>
                        <h3 className="font-serif text-lg font-bold text-navy">
                          {bookings[0].id} — {bookings[0].bathroomType}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('projects')}
                        className="text-xs font-bold text-gold-dark hover:underline"
                      >
                        View Projects →
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Package: <strong className="uppercase text-navy">{bookings[0].packageId}</strong> • Site Visit: {bookings[0].visitDate}
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                      <div className="gold-gradient h-full w-[60%] rounded-full" />
                    </div>
                    <p className="mt-1.5 text-xs font-bold text-navy">60% Completed • Work in Progress</p>
                  </div>
                )}

                {/* Recent Order + Notifications */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {orders[0] && (
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-navy">Recent Order</h3>
                        <button
                          type="button"
                          onClick={() => setActiveTab('orders')}
                          className="text-xs font-bold text-gold-dark hover:underline"
                        >
                          All Orders →
                        </button>
                      </div>
                      <p className="mt-2 text-sm font-extrabold text-navy">
                        Order #{orders[0].orderNumber}
                      </p>
                      <p className="text-xs text-gray-500">
                        {orders[0].date} • ₹{orders[0].total.toLocaleString('en-IN')} • {orders[0].status}
                      </p>
                    </div>
                  )}

                  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-gold-dark" />
                      <h3 className="text-sm font-bold text-navy">Notifications</h3>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-gray-600">
                      <li>• Site inspection completed for {bookings[0]?.id || 'BK-2026-308'}</li>
                      <li>• Waterproofing &amp; tiling photos updated today</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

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

            {activeTab === 'projects' && (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-bold text-navy">
                        Project {b.id} — {b.bathroomType}
                      </h3>
                      <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-gold-dark">
                        {b.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      Size: {b.length} ft × {b.width} ft • Package:{' '}
                      <strong className="uppercase">{b.packageId}</strong> • Site Inspection:{' '}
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

                    {/* Before & After Site Photos */}
                    <div className="mt-4">
                      <p className="mb-2 text-xs font-bold text-navy">Before &amp; After Site Photos</p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="relative overflow-hidden rounded-xl border border-gray-200">
                          <img src="/images/gallery-3-before.png" alt="Before" className="h-24 w-full object-cover" />
                          <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">Before</span>
                        </div>
                        <div className="relative overflow-hidden rounded-xl border border-gray-200">
                          <img src="/images/gallery-4-after.png" alt="After" className="h-24 w-full object-cover" />
                          <span className="absolute bottom-1 left-1 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">After</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">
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

            {activeTab === 'payments' && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-gold-dark" />
                    <h2 className="font-serif text-xl font-bold text-navy">
                      Payments &amp; Invoices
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
                    <p className="text-xs font-semibold text-amber-700">Pending / Balance</p>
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
                        <div className="flex items-center gap-3">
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
                          <button
                            type="button"
                            onClick={() => showToast(`Receipt downloaded for ${pay.id}`)}
                            className="rounded-lg border border-navy px-2.5 py-1 text-[11px] font-bold text-navy hover:bg-navy hover:text-white"
                          >
                            Receipt
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-5">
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

                {/* Wishlist */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-rose-500" />
                    <h3 className="font-serif text-lg font-bold text-navy">Wishlist ({wishlistedProducts.length})</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {wishlistedProducts.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 p-3"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-bold text-navy">{p.name}</div>
                          <div className="text-xs font-bold text-gold-dark">
                            ₹{p.price.toLocaleString('en-IN')} + GST
                          </div>
                          <div className="mt-1.5 flex gap-2">
                            <button
                              onClick={() => addToCart(p)}
                              className="gold-gradient rounded px-2.5 py-1 text-[11px] font-bold text-navy"
                            >
                              Add to Cart
                            </button>
                            <button
                              onClick={() => toggleWishlist(p.id)}
                              className="text-[11px] text-rose-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ratings & Reviews */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-navy">Ratings &amp; Reviews</h3>
                  <div className="mt-3 flex gap-1.5">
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
                    rows={2}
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

                {/* Customer Support */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <Headphones className="h-4 w-4 text-gold-dark" />
                    <h3 className="font-serif text-lg font-bold text-navy">Customer Support</h3>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    Need help with an order, warranty claim, or site visit? Reach our
                    Bengaluru support desk directly at <strong>+91 9110664236</strong> or{' '}
                    <strong>appexifyinnovative@gmail.com</strong>.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
