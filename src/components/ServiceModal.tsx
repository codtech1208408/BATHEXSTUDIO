import React from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export const ServiceModal: React.FC = () => {
  const { selectedServiceModal, setSelectedServiceModal, navigate } = useApp();

  if (!selectedServiceModal) return null;
  const srv = selectedServiceModal;

  return (
    <div className="min-h-screen bg-cream pb-16">
      <div className="sticky top-0 z-20 border-b border-gold/25 bg-navy px-4 py-3 text-white shadow-md sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <button
            onClick={() => setSelectedServiceModal(null)}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-gold/50 bg-white/10 px-3 py-1.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-navy sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <div className="truncate font-serif text-sm font-bold text-white sm:text-lg">
            {srv.name}
          </div>
          <button
            onClick={() => setSelectedServiceModal(null)}
            aria-label="Close service details"
            className="shrink-0 rounded-full bg-white/10 p-1.5 text-white transition hover:bg-gold hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-card sm:gap-8 sm:p-6 lg:grid-cols-12 lg:p-8">
          <div className="overflow-hidden rounded-2xl border border-gold/25 lg:col-span-6">
            {srv.id === 'bathroom-renovation' || srv.id === 'remodelling-upgrades' ? (
              <BeforeAfterSlider
                beforeImage="/images/before-old-bath.png"
                afterImage={
                  srv.id === 'bathroom-renovation'
                    ? '/images/pkg-premium.png'
                    : '/images/pkg-classic.png'
                }
                alt={srv.name}
                className="h-64 sm:h-[420px]"
              />
            ) : (
              <img
                src={srv.image}
                alt={srv.name}
                className="h-64 w-full object-cover sm:h-[420px]"
              />
            )}
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="inline-block rounded-full bg-gold-soft px-3.5 py-1 text-xs font-bold text-gold-dark">
                Bathex Studio Turnkey Service
              </span>
              <h1 className="mt-3 font-serif text-2xl font-bold text-navy sm:text-4xl">
                {srv.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                {srv.description}
              </p>

              <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-navy">
                What&apos;s Included
              </h2>
              <div className="mt-3 space-y-2.5">
                {srv.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2.5 rounded-xl bg-cream p-3 text-sm font-medium text-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-gold/30 bg-gold-soft/50 p-4 text-sm text-navy">
                Estimated Completion Timeline:{' '}
                <strong className="text-gold-dark">{srv.estimatedDuration}</strong>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row">
              <button
                onClick={() => setSelectedServiceModal(null)}
                className="rounded-xl border-2 border-navy px-6 py-3 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                ← Back to Services
              </button>
              <button
                onClick={() => {
                  setSelectedServiceModal(null);
                  navigate('booking');
                }}
                className="gold-gradient gold-gradient-hover flex-1 rounded-xl py-3 text-sm font-bold text-navy shadow-gold transition"
              >
                Request Service / Book Consultation →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
