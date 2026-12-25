import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../components/HowItWorksSection';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';

export const HowItWorksPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="bg-cream pb-14">
      {/* Hero Banner */}
      <section className="navy-gradient text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 text-center sm:px-6">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">
            How It <span className="text-gold-light">Works</span>
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            Four simple steps to your dream bathroom.
          </p>
        </div>
      </section>

      {/* Vertical Step-by-Step Flow matching reference */}
      <section className="mx-auto mt-10 max-w-2xl px-4 sm:px-6">
        <div className="flex flex-col items-center">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} variant="fade-up" delay={idx * 110} className="w-full">
                <div className="glass-card w-full rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-1 sm:p-8">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/40 bg-navy text-gold shadow-sm">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-bold text-navy sm:text-2xl">
                    {item.title}
                  </h2>
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-gray-600 sm:text-base">
                    {item.description}
                  </p>
                </div>

                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className="mx-auto my-3 flex h-9 w-9 animate-bounce items-center justify-center rounded-full border border-gold/40 bg-white text-gold-dark shadow-sm">
                    <ArrowDown className="h-4 w-4" />
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="navy-gradient mt-10 rounded-2xl p-7 text-center text-white shadow-xl sm:p-9">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            Ready to Transform Your Bathroom?
          </h2>
          <p className="mt-2 text-sm text-gold-light sm:text-base">
            Start your bathroom transformation today.
          </p>
          <button
            onClick={() => navigate('booking')}
            className="gold-gradient gold-gradient-hover mt-6 w-full max-w-md rounded-full py-3.5 text-sm font-bold text-navy shadow-gold transition sm:text-base"
          >
            Get a Free Site Visit
          </button>
        </div>
      </section>
    </div>
  );
};
