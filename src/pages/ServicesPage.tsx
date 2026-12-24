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
      {/* Curved Navy & Gold Hero Banner */}
      <section className="navy-gradient relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-12 md:py-10">
          <div className="md:col-span-7">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">
              Our <span className="text-gold-light">Services</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm text-white/85 sm:text-base">
              End-to-End Bathroom Solutions from Design to Execution.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-gold/40 shadow-lg">
              <img
                src="/images/hero-bathroom.png"
                alt="Our Services"
                className="h-40 w-full object-cover sm:h-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete Bathroom Renovation Intro */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-card md:grid-cols-12 md:p-6">
          <div className="overflow-hidden rounded-xl md:col-span-5">
            <img
              src="/images/pkg-classic.png"
              alt="Complete Bathroom Renovation"
              className="h-56 w-full object-cover"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
              Complete Bathroom Renovation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Transform your bathroom with our complete renovation solutions. From
              modern designs to premium finishes, we create luxurious spaces that
              combine style, comfort and functionality.
            </p>
            <button
              onClick={() => navigate('booking')}
              className="gold-gradient gold-gradient-hover mt-5 rounded-lg px-5 py-2.5 text-sm font-bold text-navy shadow-gold"
            >
              Book a Site Visit →
            </button>
          </div>
        </div>
      </section>

      {/* Our Packages */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-center gap-4">
          <span className="hidden h-px w-16 bg-gold/50 sm:block" />
          <h2 className="text-center font-serif text-2xl font-bold text-navy sm:text-3xl">
            Our Packages
          </h2>
          <span className="hidden h-px w-16 bg-gold/50 sm:block" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {RENOVATION_PACKAGES.map((pkg) => {
            const isPopular = pkg.id === 'premium';
            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col overflow-hidden rounded-2xl border ${
                  isPopular
                    ? 'border-gold bg-navy text-white shadow-xl'
                    : 'border-gray-200 bg-white text-navy shadow-card'
                }`}
              >
                {pkg.badge && (
                  <div className="gold-gradient absolute left-1/2 top-3 z-10 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs font-bold text-navy">
                    ★ {pkg.badge}
                  </div>
                )}
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-center font-serif text-xl font-bold">
                      {pkg.name}
                    </h3>
                    <div className="mt-1.5 text-center">
                      <span
                        className={`text-2xl font-bold ${
                          isPopular ? 'text-gold-light' : 'text-gold-dark'
                        }`}
                      >
                        ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}
                      </span>{' '}
                      <span className="text-xs opacity-80">/ Sq. Ft. + GST</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs">
                          <Check className="h-4 w-4 shrink-0 text-gold" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => setSelectedPackageModal(pkg)}
                    className="gold-gradient gold-gradient-hover mt-5 w-full rounded-lg py-2.5 text-sm font-bold text-navy shadow-gold"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bathroom Services We Offer (2-col on mobile, 2/3-col on desktop) */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-center gap-4">
          <span className="hidden h-px w-16 bg-gold/50 sm:block" />
          <h2 className="text-center font-serif text-2xl font-bold text-navy sm:text-3xl">
            Bathroom Services We Offer
          </h2>
          <span className="hidden h-px w-16 bg-gold/50 sm:block" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {SERVICES.map((srv) => {
            const Icon = iconMap[srv.iconName] || Bath;
            return (
              <div
                key={srv.id}
                onClick={() => setSelectedServiceModal(srv)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-navy shadow-card"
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
                  <span className="gold-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy shadow-gold">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Bathex Studio */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-center font-serif text-2xl font-bold text-navy">
            Why Choose Bathex Studio?
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Gem, label: 'Premium Quality' },
              { icon: ShieldCheck, label: 'Expert Team' },
              { icon: Calendar, label: 'On-Time Delivery' },
              { icon: Headphones, label: 'Dedicated Support' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-gold-dark">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mt-2 text-xs font-bold text-navy sm:text-sm">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <div className="navy-gradient flex flex-col items-start justify-between gap-4 rounded-2xl p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-bold">
              Ready to Renovate Your Bathroom?
            </h2>
            <p className="mt-1 text-sm text-gold-light">
              Book a Free Consultation Today.
            </p>
          </div>
          <button
            onClick={() => navigate('booking')}
            className="gold-gradient gold-gradient-hover shrink-0 rounded-lg px-6 py-3 text-sm font-bold text-navy shadow-gold"
          >
            Book Now →
          </button>
        </div>
      </section>

    </div>
  );
};
