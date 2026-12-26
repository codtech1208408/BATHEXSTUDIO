import React, { useState } from 'react';
import { ArrowLeft, Calculator, Check, Clock, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PackageModal: React.FC<{ onCalculateCost?: (pkgId: string) => void }> = ({
  onCalculateCost,
}) => {
  const {
    selectedPackageModal,
    setSelectedPackageModal,
    setPreselectedBookingPackage,
    navigate,
  } = useApp();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);

  if (!selectedPackageModal) return null;

  const pkg = selectedPackageModal;

  const toggleCustom = (opt: string) => {
    setSelectedCustomizations((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  return (
    <div className="min-h-screen bg-cream pb-16">
      {/* Full-screen Top Bar */}
      <div className="sticky top-0 z-20 border-b border-gold/25 bg-navy px-4 py-3 text-white shadow-md sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => setSelectedPackageModal(null)}
            className="flex items-center gap-2 rounded-lg border border-gold/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-navy sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <div className="text-center">
            <div className="font-serif text-base font-bold text-white sm:text-lg">
              {pkg.name} — Package Details
            </div>
          </div>

          <button
            onClick={() => setSelectedPackageModal(null)}
            aria-label="Close package details"
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-gold hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Full-Screen Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-card lg:grid-cols-12 lg:p-8">
          {/* Left: Large Gallery */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-gold/25 bg-cream">
              <img
                src={pkg.gallery[activeImg] || pkg.image}
                alt={pkg.name}
                className="h-72 w-full object-cover sm:h-[420px]"
              />
            </div>

            <div className="mt-3 flex gap-3">
              {pkg.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activeImg === idx
                      ? 'border-gold shadow-sm'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="h-16 w-24 object-cover sm:h-20 sm:w-28" />
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-cream p-3.5 text-xs text-navy">
                <Clock className="h-5 w-5 shrink-0 text-gold-dark" />
                <span>
                  Completion Timeline: <strong className="block">{pkg.timeline}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-cream p-3.5 text-xs text-navy">
                <ShieldCheck className="h-5 w-5 shrink-0 text-gold-dark" />
                <span>
                  Quality Assurance: <strong className="block">Workmanship &amp; Waterproofing Warranty</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Full Package Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {pkg.badge && (
                <span className="gold-gradient mb-2 inline-block rounded-full px-3.5 py-1 text-xs font-bold text-navy shadow-sm">
                  ★ {pkg.badge}
                </span>
              )}
              <h1 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
                {pkg.name}
              </h1>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gold-dark">
                  ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}
                </span>
                <span className="text-sm font-medium text-gray-600">
                  / Sq. Ft. + GST · Starting Price
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-gray-600">
                Starting Price for 4&apos; x 7&apos;
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                {pkg.tagline}
              </p>

              <div className="mt-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-navy">
                  Package Inclusions
                </h2>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2 rounded-lg bg-cream p-2.5 text-xs text-gray-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pkg.exclusions.length > 0 && (
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy">
                    Exclusions (Quoted Separately if Required)
                  </h2>
                  <ul className="mt-2 space-y-1 text-xs text-gray-600">
                    {pkg.exclusions.map((exc) => (
                      <li key={exc}>• {exc}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-navy">
                  Customisation Options
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {pkg.customizationOptions.map((opt) => {
                    const active = selectedCustomizations.includes(opt);
                    return (
                      <button
                        key={opt}
                        onClick={() => toggleCustom(opt)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'border-gold bg-navy text-gold-light'
                            : 'border-gray-200 bg-cream text-navy hover:border-gold'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row">
              <button
                onClick={() => {
                  const id = pkg.id;
                  setSelectedPackageModal(null);
                  if (onCalculateCost) {
                    onCalculateCost(id);
                  } else {
                    navigate('home');
                    setTimeout(() => {
                      document
                        .getElementById('cost-calculator')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                  }
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-navy py-3 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                <Calculator className="h-4 w-4" />
                <span>Calculate Cost</span>
              </button>
              <button
                onClick={() => {
                  setPreselectedBookingPackage(pkg.id);
                  setSelectedPackageModal(null);
                  navigate('booking');
                }}
                className="gold-gradient gold-gradient-hover flex-1 rounded-xl py-3 text-sm font-bold text-navy shadow-gold transition"
              >
                Book Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
