import React, { useState } from 'react';
import { Image as ImageIcon, MapPin } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { GALLERY_PROJECTS } from '../data/siteData';

export const GalleryPage: React.FC = () => {
  const { setSelectedGalleryModal } = useApp();
  const [activeFilter, setActiveFilter] = useState<string>('All Works');

  const filters = ['All Works', 'Renovation', 'New Construction', 'Remodelling', 'Luxury'];

  const filtered =
    activeFilter === 'All Works'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-cream pb-12">
      {/* Curved Navy & Gold Hero Banner matching reference */}
      <section className="relative w-full overflow-hidden bg-navy text-white">
        <div className="grid w-full grid-cols-12 items-stretch">
          <div className="relative z-10 col-span-5 flex flex-col justify-center bg-navy py-5 pl-3.5 pr-1 sm:col-span-5 sm:py-12 sm:pl-10 lg:pl-16">
            <h1 className="font-serif text-xl font-bold sm:text-4xl lg:text-5xl">
              Our <span className="text-gold-light">Gallery</span>
            </h1>
            <p className="mt-1.5 text-[10.5px] leading-snug text-white/90 sm:mt-2.5 sm:max-w-md sm:text-base">
              Explore Our Recently Completed Bathroom Projects
            </p>
          </div>

          <div className="relative col-span-7 min-h-[135px] sm:col-span-7 sm:min-h-[200px]">
            <img
              src="/images/prod-mirror.png"
              alt="Our Gallery"
              className="h-full w-full object-cover object-center"
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-16 sm:w-32"
            >
              <defs>
                <linearGradient id="galleryGoldArc" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6C677" />
                  <stop offset="50%" stopColor="#C89B3C" />
                  <stop offset="100%" stopColor="#A67C23" />
                </linearGradient>
              </defs>
              <path d="M0,0 L86,0 C74,48 44,82 0,100 Z" fill="#0B1A33" />
              <path
                d="M86,0 C74,48 44,82 0,100 L18,100 C54,80 78,45 86,0 Z"
                fill="url(#galleryGoldArc)"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="mx-auto mt-5 max-w-7xl px-3 sm:px-6">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {filters.map((f) => {
            const active = activeFilter === f;
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition sm:px-4 sm:py-2 sm:text-sm ${
                  active
                    ? 'gold-gradient border-gold text-navy shadow-gold'
                    : 'border-gray-200 bg-white text-navy hover:border-gold'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Project Grid (2-col on mobile matching reference, 2-col/3-col on desktop) */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {filtered.map((proj, idx) => (
            <Reveal key={proj.id} variant="zoom-in" delay={idx * 70}>
              <div
                onClick={() => setSelectedGalleryModal(proj)}
                className="glass-card group cursor-pointer overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
              <div className="relative h-36 overflow-hidden sm:h-56">
                {proj.hasBeforeAfter && proj.beforeImage ? (
                  <BeforeAfterSlider
                    beforeImage={proj.beforeImage}
                    afterImage={proj.image}
                    alt={proj.title}
                    className="h-36 sm:h-56"
                  />
                ) : (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="flex items-center justify-between gap-1.5 p-2.5 sm:p-3.5">
                <div className="flex min-w-0 items-start gap-1.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-gold text-gold-dark sm:h-4 sm:w-4" />
                  <div className="min-w-0">
                    <h3 className="truncate text-[11px] font-bold text-navy sm:text-sm">
                      {proj.title}
                    </h3>
                    <div className="truncate text-[10px] text-gray-500 sm:text-xs">
                      {proj.location}
                    </div>
                  </div>
                </div>

                <span className="flex shrink-0 items-center gap-1 rounded bg-navy px-1.5 py-0.5 text-[10px] font-bold text-white sm:px-2 sm:py-1 sm:text-xs">
                  <ImageIcon className="h-3 w-3 text-gold-light" />+{proj.imageCount}
                </span>
              </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Banner matching reference */}
        <div className="navy-gradient mt-6 flex items-center justify-between gap-3 rounded-2xl px-4 py-4 text-white sm:px-8 sm:py-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/60 bg-white/10 text-gold sm:h-12 sm:w-12">
              <ImageIcon className="h-4 w-4 sm:h-6 sm:w-6" />
            </div>
            <h2 className="truncate font-serif text-xs font-bold sm:text-xl">
              See More Completed Projects
            </h2>
          </div>
          <button
            onClick={() => {
              setActiveFilter('All Works');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="gold-gradient gold-gradient-hover shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-bold text-navy shadow-gold sm:px-6 sm:py-2.5 sm:text-sm"
          >
            View All Works →
          </button>
        </div>
      </div>
    </div>
  );
};
