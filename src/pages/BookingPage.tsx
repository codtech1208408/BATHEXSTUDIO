import React, { useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  Gem,
  Home,
  Layers,
  ShoppingCart,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RENOVATION_PACKAGES } from '../data/siteData';

export const BookingPage: React.FC = () => {
  const { preselectedBookingPackage, addBooking, navigate, user } = useApp();

  const [bathroomType, setBathroomType] = useState<'New Bathroom' | 'Existing Bathroom'>(
    'Existing Bathroom'
  );
  const [address, setAddress] = useState('');
  const [lengthFt, setLengthFt] = useState('8');
  const [widthFt, setWidthFt] = useState('6');
  const [packageId, setPackageId] = useState(preselectedBookingPackage || 'premium');
  const [visitDate, setVisitDate] = useState('2026-12-28');
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string;
    area: number;
    pkgName: string;
    subtotal: number;
    gst: number;
    total: number;
  } | null>(null);

  const selectedPkg =
    RENOVATION_PACKAGES.find((p) => p.id === packageId) || RENOVATION_PACKAGES[1];

  const len = Math.max(0, parseFloat(lengthFt) || 0);
  const wid = Math.max(0, parseFloat(widthFt) || 0);
  const area = Math.round(len * wid * 100) / 100;
  const subtotal = Math.round(area * selectedPkg.pricePerSqFt);
  const gst = Math.round(subtotal * 0.18);
  const totalPayable = subtotal + gst;

  const pkgMeta: Record<string, { icon: React.ComponentType<{ className?: string }>; short: string }> = {
    classic: {
      icon: Layers,
      short: 'Smart & affordable modern design.',
    },
    premium: {
      icon: Crown,
      short: 'Modern design with premium fittings.',
    },
    suite: {
      icon: Gem,
      short: 'High-end materials with luxury look.',
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addBooking({
      fullName: user.name,
      mobile: user.phone,
      whatsapp: user.phone,
      email: user.email,
      propertyLocation: 'Bengaluru, Karnataka',
      address,
      bathroomType,
      length: lengthFt,
      width: widthFt,
      packageId,
      visitDate,
      visitTime,
      requirements: `Area: ${area} sq. ft. | Estimated Total: ₹${totalPayable.toLocaleString('en-IN')}`,
    });

    setConfirmedOrder({
      id: record.id,
      area,
      pkgName: selectedPkg.name,
      subtotal,
      gst,
      total: totalPayable,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-cream py-10 sm:py-14">
        <div className="mx-auto max-w-xl px-4">
          <div className="glass-card rounded-2xl p-6 text-center shadow-card sm:p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-bold text-navy sm:text-3xl">
              Package Booking Confirmed!
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Thank you! Your renovation package booking and site visit have been
              scheduled.
            </p>
            <div className="mt-4 inline-block rounded-xl bg-navy px-5 py-2 text-sm font-bold text-gold-light">
              Booking Reference: {confirmedOrder.id}
            </div>

            <div className="mt-6 space-y-2 rounded-xl border border-gold/25 bg-cream p-4 text-left text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Bathroom Type</span>
                <strong className="text-navy">{bathroomType}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Bathroom Area</span>
                <strong className="text-navy">
                  {len} ft × {wid} ft = {confirmedOrder.area} sq. ft.
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Selected Package</span>
                <strong className="text-navy">{confirmedOrder.pkgName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Site Visit</span>
                <strong className="text-navy">
                  {visitDate} • {visitTime}
                </strong>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2">
                <span className="text-gray-600">Subtotal</span>
                <strong className="text-navy">
                  ₹{confirmedOrder.subtotal.toLocaleString('en-IN')}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST (18%)</span>
                <strong className="text-navy">
                  ₹{confirmedOrder.gst.toLocaleString('en-IN')}
                </strong>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-navy">
                <span>Total Payable</span>
                <span className="text-gold-dark">
                  ₹{confirmedOrder.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => navigate('account')}
                className="flex-1 rounded-xl border-2 border-navy py-2.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                View My Bookings
              </button>
              <button
                onClick={() => navigate('home')}
                className="gold-gradient gold-gradient-hover flex-1 rounded-xl py-2.5 text-sm font-bold text-navy shadow-gold"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream pb-14 pt-4 sm:py-10">
      <div className="mx-auto max-w-3xl px-3 sm:px-6">
        {/* Top Checkout Header */}
        <div className="flex items-start gap-2.5">
          <button
            type="button"
            onClick={() => navigate('services')}
            aria-label="Back to packages"
            className="mt-0.5 rounded-full p-1.5 text-navy transition hover:bg-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-navy sm:text-3xl">
              Checkout
            </h1>
            <p className="text-xs text-gray-600 sm:text-sm">
              Provide details, choose a package, review price and place your order.
            </p>
          </div>
        </div>

        {/* 3-Step Stepper */}
        <div className="mt-5 flex items-center justify-between px-4 sm:px-10">
          {[
            { num: 1, label: 'Details', active: true },
            { num: 2, label: 'Package', active: true },
            { num: 3, label: 'Review', active: true },
          ].map((step, idx) => (
            <React.Fragment key={step.num}>
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                    idx === 0
                      ? 'gold-gradient text-navy shadow-gold'
                      : 'border border-gray-300 bg-white text-navy'
                  }`}
                >
                  {step.num}
                </div>
                <span className="mt-1 text-[11px] font-semibold text-navy">
                  {step.label}
                </span>
              </div>
              {idx < 2 && <div className="mx-2 mb-4 h-px flex-1 bg-gray-300" />}
            </React.Fragment>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Step 1: Bathroom Details */}
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <Home className="h-5 w-5 text-gold-dark" />
              <h2 className="font-serif text-base font-bold text-navy sm:text-xl">
                Bathroom Details
              </h2>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Bathroom Type *
                </label>
                <select
                  value={bathroomType}
                  onChange={(e) =>
                    setBathroomType(
                      e.target.value as 'New Bathroom' | 'Existing Bathroom'
                    )
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-navy focus:border-gold focus:outline-none"
                >
                  <option value="Existing Bathroom">
                    Existing Bathroom (Renovation)
                  </option>
                  <option value="New Bathroom">
                    New Bathroom (Construction)
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Complete Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment / House No, Street, Area, Landmark"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Bathroom Length (feet) *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    step="0.5"
                    value={lengthFt}
                    onChange={(e) => setLengthFt(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Bathroom Width (feet) *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    step="0.5"
                    value={widthFt}
                    onChange={(e) => setWidthFt(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Select Renovation Package */}
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-gold-dark" />
              <h2 className="font-serif text-base font-bold text-navy sm:text-xl">
                Select Renovation Package *
              </h2>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {RENOVATION_PACKAGES.map((pkg) => {
                const selected = packageId === pkg.id;
                const meta = pkgMeta[pkg.id] || pkgMeta.classic;
                const Icon = meta.icon;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setPackageId(pkg.id)}
                    className={`relative flex flex-col items-center justify-between rounded-xl border p-2.5 text-center transition sm:p-4 ${
                      selected
                        ? 'border-2 border-gold bg-gold-soft/70 shadow-md'
                        : 'border-gray-200 bg-white hover:border-gold/60'
                    }`}
                  >
                    <span
                      className={`absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full border ${
                        selected ? 'border-gold-dark' : 'border-gray-300'
                      }`}
                    >
                      {selected && (
                        <span className="h-2 w-2 rounded-full bg-gold-dark" />
                      )}
                    </span>

                    <Icon className="mt-1 h-6 w-6 text-gold-dark sm:h-7 sm:w-7" />
                    <div className="mt-1.5 text-[11px] font-bold text-navy sm:text-sm">
                      {pkg.name}
                    </div>
                    <p className="mt-1 hidden text-[11px] leading-snug text-gray-500 sm:block">
                      {meta.short}
                    </p>
                    <div className="mt-2 text-[11px] font-bold text-navy sm:text-sm">
                      ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}{' '}
                      <span className="text-[9.5px] font-medium text-gray-600 sm:text-xs">
                        / sq. ft.
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-navy">
                  <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                  <span>Preferred Site Visit *</span>
                </label>
                <input
                  required
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-navy focus:border-gold focus:outline-none sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-navy">
                  <Clock className="h-3.5 w-3.5 text-gold-dark" />
                  <span>Preferred Time *</span>
                </label>
                <select
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-navy focus:border-gold focus:outline-none sm:text-sm"
                >
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>02:00 PM</option>
                  <option>04:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 3: Price Summary & Place Order */}
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-gold-dark" />
              <h2 className="font-serif text-base font-bold text-navy sm:text-xl">
                Price Summary
              </h2>
            </div>

            <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Bathroom Area</span>
                <span className="font-semibold text-navy">
                  {len} ft × {wid} ft = {area} sq. ft.
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2.5">
                <span className="text-gray-600">Selected Package</span>
                <span className="font-semibold text-navy">
                  {selectedPkg.name} (₹{selectedPkg.pricePerSqFt.toLocaleString('en-IN')}{' '}
                  / sq. ft.)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold text-navy">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST (18%)</span>
                <span className="font-semibold text-navy">
                  ₹{gst.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-gold-soft px-4 py-3 text-sm font-bold text-navy sm:text-base">
                <span>Total Payable</span>
                <span className="text-lg text-navy sm:text-xl">
                  ₹{totalPayable.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="gold-gradient gold-gradient-hover gold-shimmer flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-navy shadow-gold transition sm:text-base"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Place Order (₹{totalPayable.toLocaleString('en-IN')})</span>
          </button>
        </form>
      </div>
    </div>
  );
};
