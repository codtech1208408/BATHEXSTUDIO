import React from 'react';
import {
  ArrowRight,
  Bath,
  Calendar,
  Check,
  CheckCircle2,
  Droplets,
  Gem,
  Grid,
  HardHat,
  Headphones,
  Layers,
  Lightbulb,
  PencilRuler,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { RENOVATION_PACKAGES, SERVICES } from '../data/siteData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bath,
  HardHat,
  RefreshCw,
  PencilRuler,
  Droplets,
  Wrench,
  Layers,
  Lightbulb,
  Grid,
  CheckCircle2,
};

export const ServicesPage: React.FC = () => {
  const { setSelectedPackageModal, setSelectedServiceModal, navigate } = useApp();

  return (
    <div className="bg-cream pb-12">
      {/* Curved Navy & Gold Hero Banner matching reference */}
      <section className="relative w-full overflow-hidden bg-navy text-white">
        <div className="grid h-[115px] w-full grid-cols-12 items-stretch sm:h-[165px]">
          <div className="relative z-10 col-span-5 flex flex-col justify-center bg-navy py-3 pl-3.5 pr-1 sm:py-6 sm:pl-10 lg:pl-16">
            <h1 className="whitespace-nowrap font-serif text-lg font-bold sm:text-3xl lg:text-4xl">
              Our <span className="text-gold-light">Packages</span>
            </h1>
            <p className="mt-1 text-[10px] leading-snug text-white/90 sm:mt-2 sm:max-w-md sm:text-sm">
              End-to-End Bathroom Solutions from Design to Execution
            </p>
          </div>

          <div className="relative col-span-7 h-full overflow-hidden">
            <img
              src="/images/pkg-suite.png"
              alt="Our Packages"
              className="h-full w-full object-cover object-[center_68%]"
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-16 sm:w-32"
            >
              <defs>
                <linearGradient id="packagesGoldArc" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6C677" />
                  <stop offset="50%" stopColor="#C89B3C" />
                  <stop offset="100%" stopColor="#A67C23" />
                </linearGradient>
              </defs>
              <path d="M0,0 L86,0 C74,48 44,82 0,100 Z" fill="#0B1A33" />
              <path
                d="M86,0 C74,48 44,82 0,100 L18,100 C54,80 78,45 86,0 Z"
                fill="url(#packagesGoldArc)"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Complete Bathroom Renovation Intro (side-by-side on mobile & desktop) */}
      <section className="mx-auto mt-4 max-w-7xl px-2.5 sm:mt-8 sm:px-6">
        <Reveal variant="fade-up">
          <div className="glass-card grid grid-cols-12 items-center gap-3 rounded-2xl p-3 sm:gap-6 sm:p-6">
          <div className="col-span-5 overflow-hidden rounded-xl">
            <img
              src="/images/pkg-classic.png"
              alt="Complete Bathroom Renovation"
              className="h-28 w-full object-cover sm:h-56"
            />
          </div>
          <div className="col-span-7">
            <h2 className="font-serif text-sm font-bold leading-tight text-navy sm:text-3xl">
              Complete Bathroom Renovation
            </h2>
            <p className="mt-1 text-[10px] leading-snug text-gray-600 sm:mt-3 sm:text-base sm:leading-relaxed">
              Transform your bathroom with our complete renovation solutions. From
              modern designs to premium finishes, we create luxurious spaces that
              combine style, comfort and functionality.
            </p>
          </div>
          </div>
        </Reveal>
      </section>

      {/* Our Packages — Same cards & design as Home Page */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:mt-10 sm:px-6">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="h-px w-10 bg-gold/60 sm:w-16" />
          <h2 className="text-center font-serif text-2xl font-bold text-navy sm:text-3xl">
            Our Bathroom Renovation Packages
          </h2>
          <span className="h-px w-10 bg-gold/60 sm:w-16" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {RENOVATION_PACKAGES.map((pkg, idx) => {
            const isPopular = pkg.id === 'premium';
            return (
              <Reveal key={pkg.id} variant="fade-up" delay={idx * 120} className="flex">
                <div
                  className={`relative flex w-full flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1.5 ${
                    isPopular
                      ? 'glass-navy animate-pulse-gold border-gold text-white shadow-xl'
                      : 'glass-card border-gray-200 text-navy'
                  }`}
                >
                  {pkg.badge && (
                    <div className="gold-gradient absolute left-1/2 top-3 z-10 -translate-x-1/2 rounded-full px-3.5 py-1 text-xs font-bold text-navy shadow-md">
                      ★ {pkg.badge}
                    </div>
                  )}

                  <div className="h-48 w-full overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-center justify-between p-6 text-center">
                    <div>
                      <h3 className="font-serif text-xl font-bold">{pkg.name}</h3>
                      <div className="mt-2 flex items-baseline justify-center gap-1">
                        <span
                          className={`text-3xl font-bold ${
                            isPopular ? 'text-gold-light' : 'text-gold-dark'
                          }`}
                        >
                          ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`text-sm font-medium ${
                            isPopular ? 'text-white/80' : 'text-gray-600'
                          }`}
                        >
                          / Sq. Ft.
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-xs ${
                          isPopular ? 'text-white/70' : 'text-gray-500'
                        }`}
                      >
                        + GST · Starting Price
                      </p>
                      <p
                        className={`mt-0.5 text-xs font-medium ${
                          isPopular ? 'text-gold-light' : 'text-gray-600'
                        }`}
                      >
                        Starting Price for 4&apos; x 7&apos;
                      </p>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isPopular ? 'text-white/85' : 'text-gray-600'
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedPackageModal(pkg)}
                      className="gold-gradient gold-gradient-hover gold-shimmer mt-6 w-full rounded-lg py-2.5 text-sm font-bold text-navy shadow-gold transition"
                    >
                      View Package →
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Why Choose Bathex Studio */}
      <section className="mx-auto mt-7 max-w-7xl px-2.5 sm:mt-10 sm:px-6">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gold/60 sm:w-16" />
          <h2 className="text-center font-serif text-lg font-bold text-navy sm:text-2xl">
            Why Choose Bathex Studio?
          </h2>
          <span className="h-px w-8 bg-gold/60 sm:w-16" />
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:gap-4 sm:p-6">
          {[
            { icon: Gem, label: 'Premium Quality' },
            { icon: ShieldCheck, label: 'Expert Team' },
            { icon: Calendar, label: 'On-Time Delivery' },
            { icon: Headphones, label: 'Dedicated Support' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex flex-col items-center text-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-soft text-gold-dark sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="mt-1.5 text-[9.5px] font-bold leading-tight text-navy sm:mt-2 sm:text-sm">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Consultation Banner matching reference */}
      <section className="mx-auto mt-5 max-w-7xl px-2.5 sm:mt-8 sm:px-6">
        <div className="relative grid grid-cols-12 items-center overflow-hidden rounded-2xl bg-navy text-white shadow-card">
          <div className="relative col-span-5 h-28 sm:h-40">
            <img
              src="/images/prod-basin.png"
              alt="Book Consultation"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy/30 to-navy" />
          </div>
          <div className="col-span-7 p-3 text-center sm:p-6 sm:text-left">
            <h2 className="font-serif text-xs font-bold leading-tight sm:text-2xl">
              Ready to Renovate Your Bathroom?
            </h2>
            <p className="mt-0.5 text-[9.5px] text-gold-light sm:mt-1 sm:text-sm">
              Book a Free Consultation Today
            </p>
            <button
              onClick={() => navigate('booking')}
              className="gold-gradient gold-gradient-hover mt-2.5 rounded-full px-4 py-1.5 text-[10px] font-bold text-navy shadow-gold sm:mt-4 sm:px-6 sm:py-2.5 sm:text-sm"
            >
              Book Now →
            </button>
          </div>
        </div>
      </section>

      {/* Bathroom Services We Offer */}
      <section className="mx-auto mt-10 max-w-7xl px-2.5 sm:px-6">
        <div className="flex items-center justify-center gap-4">
          <span className="hidden h-px w-16 bg-gold/50 sm:block" />
          <h2 className="text-center font-serif text-xl font-bold text-navy sm:text-3xl">
            Bathroom Solutions We Offer
          </h2>
          <span className="hidden h-px w-16 bg-gold/50 sm:block" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SERVICES.map((srv, idx) => {
            const Icon = iconMap[srv.iconName] || Bath;
            return (
              <Reveal key={srv.id} variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'} delay={(idx % 4) * 60}>
                <div
                  onClick={() => setSelectedServiceModal(srv)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gold/25 bg-navy shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                <img
                  src={srv.image}
                  alt={srv.name}
                  className="h-44 w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-3 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-navy/90 text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white sm:text-base">
                        {srv.name}
                      </h3>
                      <p className="hidden text-xs text-white/75 sm:block">
                        {srv.shortDesc}
                      </p>
                    </div>
                  </div>
                  <span className="gold-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy shadow-gold transition group-hover:scale-110">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
