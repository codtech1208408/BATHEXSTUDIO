import React from 'react';
import { MessageCircle, Phone, ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO } from '../data/siteData';

export const FloatingActions: React.FC = () => {
  const { cartCount, navigate } = useApp();

  return (
    <>
      {/* Left Side: Floating Call & WhatsApp Icons */}
      <div className="animate-float-gentle fixed bottom-20 left-2.5 z-30 flex flex-col gap-2.5 md:bottom-6 md:left-5">
        <a
          href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
          aria-label="Call Bathex Studio"
          title={`Call ${COMPANY_INFO.phonePrimary}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold shadow-lg transition hover:scale-105 md:h-12 md:w-12"
        >
          <Phone className="h-4 w-4 md:h-5 md:w-5" />
        </a>
        <a
          href={COMPANY_INFO.whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Bathex Studio"
          title="Chat on WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:scale-105 hover:bg-emerald-600 md:h-12 md:w-12"
        >
          <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
        </a>
      </div>

      {/* Right Side: Floating Shopping Cart Icon (visible only when cartCount > 0) */}
      {cartCount > 0 && (
        <button
          onClick={() => navigate('cart')}
          aria-label="Open Shopping Cart"
          title="View Cart"
          className="animate-float-gentle fixed bottom-20 right-2.5 z-30 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-navy text-white shadow-xl transition hover:scale-105 md:bottom-6 md:right-5 md:h-14 md:w-14"
        >
          <ShoppingCart className="h-5 w-5 md:h-6 md:w-6" />
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-navy shadow">
            {cartCount}
          </span>
        </button>
      )}
    </>
  );
};
