import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RENOVATION_PACKAGES } from '../data/siteData';
import { Reveal } from './Reveal';

interface CostCalculatorProps {
  selectedPkgId?: string;
  onSelectPkgId?: (id: string) => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  selectedPkgId,
  onSelectPkgId,
}) => {
  const { navigate, setPreselectedBookingPackage } = useApp();
  const [localPkgId, setLocalPkgId] = useState<string>('classic');
  const [lengthFt, setLengthFt] = useState<string>('8');
  const [widthFt, setWidthFt] = useState<string>('6');
  const [gstPercent, setGstPercent] = useState<string>('18');
  const [expanded, setExpanded] = useState<boolean>(true);

  const activePkgId = selectedPkgId ?? localPkgId;
  const setPkgId = (id: string) => {
    setLocalPkgId(id);
    onSelectPkgId?.(id);
  };

  const pkg =
    RENOVATION_PACKAGES.find((p) => p.id === activePkgId) || RENOVATION_PACKAGES[0];

  const len = Math.max(0, parseFloat(lengthFt) || 0);
  const wid = Math.max(0, parseFloat(widthFt) || 0);
  const gst = Math.max(0, parseFloat(gstPercent) || 0);

  const totalArea = Math.round(len * wid * 100) / 100;
  const baseAmount = Math.round(totalArea * pkg.pricePerSqFt);
  const estimatedGst = Math.round((baseAmount * gst) / 100);
  const estimatedTotal = baseAmount + estimatedGst;

  return (
    <section id="cost-calculator" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Reveal variant="zoom-in">
        <div className="glass-card overflow-hidden rounded-2xl">
        {/* Top / Banner Strip matching reference */}
        <div className="navy-gradient relative flex flex-col items-start justify-between gap-4 p-6 text-white md:flex-row md:items-center md:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-gold/10 text-gold">
              <Calculator className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Calculate Your <span className="text-gold-light">Renovation Cost</span>
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Get an instant estimate based on your bathroom size and selected package.
              </p>
            </div>
          </div>

          <button
            onClick={() => setExpanded((v) => !v)}
            className="gold-gradient gold-gradient-hover shrink-0 rounded-lg px-5 py-2.5 text-sm font-bold text-navy shadow-gold transition"
          >
            {expanded ? 'Hide Calculator' : 'Try Cost Calculator →'}
          </button>
        </div>

        {expanded && (
          <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:p-8">
            {/* Inputs */}
            <div className="space-y-5 lg:col-span-7">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy">
                  Select Package
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {RENOVATION_PACKAGES.map((item) => {
                    const active = item.id === activePkgId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPkgId(item.id)}
                        className={`rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-gold bg-navy text-white shadow-md'
                            : 'border-gray-200 bg-cream text-navy hover:border-gold/60'
                        }`}
                      >
                        <div className="text-sm font-bold">{item.name}</div>
                        <div
                          className={`mt-0.5 text-xs font-semibold ${
                            active ? 'text-gold-light' : 'text-gold-dark'
                          }`}
                        >
                          ₹{item.pricePerSqFt.toLocaleString('en-IN')}/sq. ft.
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Length (feet)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={lengthFt}
                    onChange={(e) => setLengthFt(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm font-semibold text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Width (feet)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={widthFt}
                    onChange={(e) => setWidthFt(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm font-semibold text-navy focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    GST (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="28"
                    value={gstPercent}
                    onChange={(e) => setGstPercent(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm font-semibold text-navy focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <p className="rounded-lg bg-cream px-3.5 py-2.5 text-xs text-gray-600">
                Illustrative estimate. GST, measurement method and final pricing are
                subject to confirmation and site inspection.
              </p>
            </div>

            {/* Output Summary */}
            <div className="flex flex-col justify-between rounded-xl border border-gold/30 bg-cream p-6 lg:col-span-5">
              <div>
                <h3 className="font-serif text-lg font-bold text-navy">
                  Estimated Renovation Breakdown
                </h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-600">Total Area</span>
                    <span className="font-bold text-navy">{totalArea} sq. ft.</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-600">
                      Base Amount ({pkg.name} @ ₹{pkg.pricePerSqFt}/sq. ft.)
                    </span>
                    <span className="font-bold text-navy">
                      ₹{baseAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-600">Estimated GST ({gst}%)</span>
                    <span className="font-bold text-navy">
                      ₹{estimatedGst.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-navy p-4 text-white">
                  <div className="text-xs uppercase tracking-wider text-gold-light">
                    Estimated Starting Cost
                  </div>
                  <div className="mt-1 font-serif text-3xl font-bold text-gold-light">
                    ₹{estimatedTotal.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setPreselectedBookingPackage(pkg.id);
                  navigate('booking');
                }}
                className="gold-gradient gold-gradient-hover mt-5 w-full rounded-lg py-3 text-sm font-bold text-navy shadow-gold transition"
              >
                Book Free Site Inspection →
              </button>
            </div>
          </div>
        )}
        </div>
      </Reveal>
    </section>
  );
};
