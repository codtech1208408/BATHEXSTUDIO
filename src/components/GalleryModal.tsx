import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export const GalleryModal: React.FC = () => {
  const { selectedGalleryModal, setSelectedGalleryModal, navigate } = useApp();
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  if (!selectedGalleryModal) return null;
  const proj = selectedGalleryModal;

  return (
    <div className="min-h-screen bg-cream pb-16">
      <div className="sticky top-0 z-20 border-b border-gold/25 bg-navy px-4 py-3 text-white shadow-md sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <button
            onClick={() => setSelectedGalleryModal(null)}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-gold/50 bg-white/10 px-3 py-1.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-navy sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <div className="truncate font-serif text-sm font-bold text-white sm:text-lg">
            {proj.title}
          </div>
          <button
            onClick={() => setSelectedGalleryModal(null)}
            aria-label="Close project details"
            className="shrink-0 rounded-full bg-white/10 p-1.5 text-white transition hover:bg-gold hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-8 sm:py-10">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
          {proj.hasBeforeAfter && proj.beforeImage && activeImgIdx === 0 ? (
            <BeforeAfterSlider
              beforeImage={proj.beforeImage}
              afterImage={proj.image}
              alt={proj.title}
              className="h-64 sm:h-[480px]"
            />
          ) : (
            <img
              src={proj.images[activeImgIdx] || proj.image}
              alt={proj.title}
              className="h-64 w-full object-cover sm:h-[480px]"
            />
          )}

          <div className="p-5 sm:p-8">
            <div className="flex gap-2.5">
              {proj.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImgIdx(i)}
                  className={`overflow-hidden rounded-xl border-2 ${
                    activeImgIdx === i ? 'border-gold' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="h-16 w-24 object-cover" />
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
                {proj.title}
              </h3>
              <span className="rounded-full bg-gold-soft px-3.5 py-1 text-xs font-bold text-gold-dark">
                {proj.packageUsed} • {proj.areaSqFt}
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {proj.location} • Completed in {proj.duration}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              {proj.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setSelectedGalleryModal(null)}
                className="rounded-xl border-2 border-navy px-6 py-3 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                ← Back to Gallery
              </button>
              <button
                onClick={() => {
                  setSelectedGalleryModal(null);
                  navigate('booking');
                }}
                className="gold-gradient gold-gradient-hover rounded-xl px-8 py-3 text-sm font-bold text-navy shadow-gold"
              >
                Request Similar Design →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
