import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/siteData';

export const FaqsPage: React.FC = () => {
  const { navigate } = useApp();
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <div className="bg-cream py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Everything you need to know about our renovation packages, pricing, GST,
            timelines, and product delivery.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} variant="fade-up" delay={idx * 60}>
                <div className="glass-card overflow-hidden rounded-2xl transition hover:border-gold/60">
                <button
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                      {faq.category}
                    </span>
                    <h2 className="mt-0.5 text-sm font-bold text-navy sm:text-base">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-dark transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-gray-100 bg-cream/60 px-5 py-4 text-sm leading-relaxed text-gray-700">
                    {faq.answer}
                  </div>
                )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="navy-gradient mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl p-6 text-white sm:flex-row">
          <div>
            <h3 className="font-serif text-xl font-bold">Still have questions?</h3>
            <p className="text-xs text-white/80 sm:text-sm">
              Speak directly with our bathroom renovation specialists.
            </p>
          </div>
          <button
            onClick={() => navigate('contact')}
            className="gold-gradient gold-gradient-hover rounded-lg px-5 py-2.5 text-sm font-bold text-navy shadow-gold"
          >
            Contact Us →
          </button>
        </div>
      </div>
    </div>
  );
};
