import React, { useState } from 'react';
import { Image as ImageIcon, MapPin, PlayCircle } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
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
      {/* Hero Banner */}
      <section className="navy-gradient text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-12 md:py-10">
          <div className="md:col-span-7">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">
              Our <span className="text-gold-light">Gallery</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm text-white/85 sm:text-base">
              Explore Our Recently Completed Bathroom Projects.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-gold/40 shadow-lg">
              <img
                src="/images/pkg-premium.png"
                alt="Our Gallery"
                className="h-40 w-full object-cover sm:h-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2">
          {filters.map((f) => {
            const active = activeFilter === f;
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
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

        {/* Project Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedGalleryModal(proj)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition hover:-translate-y-1"
            >
              <div className="relative h-60 overflow-hidden sm:h-72 lg:h-80">
                {proj.hasBeforeAfter && proj.beforeImage ? (
                  <BeforeAfterSlider
                    beforeImage={proj.beforeImage}
                    afterImage={proj.image}
                    alt={proj.title}
                    className="h-60 sm:h-72 lg:h-80"
                  />
                ) : (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="p-3.5">
                <h3 className="line-clamp-1 text-xs font-bold text-navy sm:text-sm">
                  {proj.title}
                </h3>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[11px] text-gray-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span className="line-clamp-1">{proj.location}</span>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 rounded bg-navy/5 px-1.5 py-0.5 text-[10px] font-bold text-navy">
                    <ImageIcon className="h-3 w-3 text-gold-dark" />+{proj.imageCount}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="navy-gradient mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/40 bg-white/10 text-gold">
              <PlayCircle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold sm:text-2xl">
                See More Completed Projects
              </h2>
              <p className="text-xs text-white/75 sm:text-sm">
                Book a consultation to view our full portfolio &amp; 3D walkthroughs.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setActiveFilter('All Works');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="gold-gradient gold-gradient-hover shrink-0 rounded-lg px-5 py-2.5 text-sm font-bold text-navy shadow-gold"
          >
            View All Works →
          </button>
        </div>
      </div>

    </div>
  );
};
