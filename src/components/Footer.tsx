import React from 'react';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO, RENOVATION_PACKAGES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { navigate, setSelectedPackageModal, showToast } = useApp();

  return (
    <footer className="relative z-10 mt-6 overflow-hidden rounded-t-[38px] border-t-2 border-gold/60 bg-navy pb-20 text-white shadow-[0_-12px_40px_rgba(11,26,51,0.2)] sm:rounded-t-[72px] md:pb-8">
      {/* Subtle decorative curved glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-44 w-[90%] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <button
              onClick={() => navigate('home')}
              className="text-left focus:outline-none"
            >
              <BrandLogo dark />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {COMPANY_INFO.category}. Crafting modern, functional, and luxury
              bathrooms across India with end-to-end design, execution, and curated
              sanitaryware.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Youtube, label: 'YouTube' },
                { Icon: Linkedin, label: 'LinkedIn' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`Opening Bathex Studio on ${label}`);
                  }}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-white/5 text-gold transition hover:bg-gold hover:text-navy"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-gold">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {[
                { label: 'Home', route: 'home' as const },
                { label: 'About Us', route: 'about' as const },
                { label: 'Products', route: 'products' as const },
                { label: 'Packages', route: 'services' as const },
                { label: 'How It Works', route: 'how-it-works' as const },
                { label: 'Gallery', route: 'gallery' as const },
                { label: 'Contact Us', route: 'contact' as const },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    onClick={() => navigate(link.route)}
                    className="transition hover:text-gold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Packages & Support */}
          <div>
            <h4 className="font-serif text-base font-semibold text-gold">
              Our Packages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {RENOVATION_PACKAGES.map((pkg) => (
                <li key={pkg.id}>
                  <button
                    onClick={() => setSelectedPackageModal(pkg)}
                    className="transition hover:text-gold"
                  >
                    {pkg.name}
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-serif text-base font-semibold text-gold">
              Customer Support
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <button onClick={() => navigate('faqs')} className="hover:text-gold">
                  FAQs
                </button>
              </li>
              <li>
                <button onClick={() => navigate('account')} className="hover:text-gold">
                  Track Order
                </button>
              </li>
              <li>
                <button onClick={() => navigate('account')} className="hover:text-gold">
                  Customer Account
                </button>
              </li>
              <li>
                <button onClick={() => navigate('account')} className="hover:text-gold">
                  My Bookings
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-base font-semibold text-gold">
              Contact Information
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <a
                    href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                    className="block hover:text-gold"
                  >
                    {COMPANY_INFO.phonePrimary}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                    className="block text-xs text-white/65 hover:text-gold"
                  >
                    Alt: {COMPANY_INFO.phoneSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold"
                >
                  WhatsApp: {COMPANY_INFO.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="break-all hover:text-gold"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-xs leading-relaxed text-white/75">
                  Bengaluru, Karnataka – 560008
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Policy & Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <div className="flex flex-wrap justify-center gap-4">
            {['Privacy Policy', 'Terms & Conditions', 'Refund Policy', 'Shipping Policy'].map(
              (policy) => (
                <button
                  key={policy}
                  onClick={() => showToast(`${policy} — Available at Bathex Studio`)}
                  className="transition hover:text-gold"
                >
                  {policy}
                </button>
              )
            )}
          </div>
          <p>© Bathex Studio. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
