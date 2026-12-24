import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export const FloatingActions: React.FC = () => {
  return (
    <div className="animate-float-gentle fixed bottom-20 right-2.5 z-30 flex flex-col gap-2 md:bottom-6 md:right-6 md:gap-2.5">
      <a
        href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
        aria-label="Call Bathex Studio"
        title={`Call ${COMPANY_INFO.phonePrimary}`}
        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold shadow-lg transition hover:scale-105 md:h-12 md:w-12"
      >
        <Phone className="h-4 w-4 md:h-5 md:w-5" />
      </a>
      <a
        href={COMPANY_INFO.whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Bathex Studio"
        title="Chat on WhatsApp"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:scale-105 hover:bg-emerald-600 md:h-12 md:w-12"
      >
        <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
      </a>
    </div>
  );
};
