import React from 'react';
import { ArrowDown, ArrowRight, Bath, Box, CalendarCheck, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Reveal } from './Reveal';

interface HowItWorksSectionProps {
  compact?: boolean;
}

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: '1. Choose Your Package',
    description:
      'Select Bathex Essential, Premium or Suite based on your style and budget.',
    icon: Box,
  },
  {
    step: '2',
    title: '2. Book a Free Site Visit',
    description:
      'Our experts visit your location, take measurements and understand your requirements.',
    icon: CalendarCheck,
  },
  {
    step: '3',
    title: '3. Approve Your Design',
    description:
      'Review your 3D bathroom design, final quotation and approve the project.',
    icon: Layers,
  },
  {
    step: '4',
    title: '4. We Renovate & Deliver',
    description:
      'Complete bathroom makeover in 30 days, from demolition to installation, deep cleaning and final handover.',
    icon: Bath,
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  compact = false,
}) => {
  const { navigate } = useApp();

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="fade-up" className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-16 bg-gold/50 sm:block" />
            <h2 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
              How It Works
            </h2>
            <span className="hidden h-px w-16 bg-gold/50 sm:block" />
          </div>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Four simple steps to your dream bathroom.
          </p>
        </Reveal>

        {/* 4 Steps */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} variant="fade-up" delay={idx * 100}>
                <div className="glass-card relative flex h-full flex-col items-center rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/40 bg-navy text-gold shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    {item.description}
                  </p>

                  {/* Connector arrow on mobile */}
                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div className="mt-4 flex h-7 w-7 animate-bounce items-center justify-center rounded-full border border-gold/40 bg-white text-gold-dark md:hidden">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}

                  {/* Connector arrow on desktop */}
                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white text-gold-dark shadow-sm md:flex">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        {compact && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate('booking')}
              className="gold-gradient gold-gradient-hover rounded-lg px-6 py-2.5 text-sm font-bold text-navy shadow-gold transition"
            >
              Get a Free Site Visit →
            </button>
            <button
              onClick={() => navigate('how-it-works')}
              className="rounded-lg border border-navy px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              View Process Details
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
