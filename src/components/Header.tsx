import React, { useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '../data/siteData';
import { PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

export const Header: React.FC = () => {
  const {
    currentPage,
    navigate,
    cartCount,
    isLoggedIn,
    customerTab,
    setCustomerTab,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);

  const navLinks: { label: string; route: PageRoute; hasDropdown?: boolean }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Products', route: 'products', hasDropdown: true },
    { label: 'Packages', route: 'services' },
    { label: 'How It Works', route: 'how-it-works' },
    { label: 'Gallery', route: 'gallery' },
    { label: 'About Us', route: 'about' },
    { label: 'FAQs', route: 'faqs' },
    { label: 'Contact Us', route: 'contact' },
  ];

  const handleNav = (route: PageRoute) => {
    navigate(route);
    setMobileMenuOpen(false);
    setProductsDropdown(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate('products');
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-40 w-full bg-white shadow-md">
      {/* Desktop Top Contact & Brand Bar */}
      <div className="hidden border-b border-gray-100 bg-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center text-left focus:outline-none"
          >
            <BrandLogo />
          </button>

          <div className="flex items-center gap-6 text-sm text-navy">
            <div className="flex items-center gap-2 font-medium">
              <MapPin className="h-4 w-4 text-gold" />
              <span>{COMPANY_INFO.city}</span>
            </div>

            <a
              href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 font-medium transition hover:text-gold"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-gold">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span>{COMPANY_INFO.phonePrimary}</span>
            </a>

            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 font-medium transition hover:text-gold"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
                <MessageCircle className="h-3.5 w-3.5" />
              </span>
              <span>{COMPANY_INFO.phoneSecondary}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Navy Navigation Bar */}
      <nav className="hidden bg-navy text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <ul className="flex items-center gap-2 lg:gap-4">
            {navLinks.map((item) => {
              const isActive =
                currentPage === item.route ||
                (item.route === 'products' &&
                  ['cart', 'checkout', 'order-confirmation'].includes(currentPage));
              return (
                <li
                  key={item.route}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setProductsDropdown(true)}
                  onMouseLeave={() => item.hasDropdown && setProductsDropdown(false)}
                >
                  <button
                    onClick={() => handleNav(item.route)}
                    className={`flex items-center gap-1 rounded px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'gold-gradient font-semibold text-navy shadow-gold'
                        : 'text-white/90 hover:text-gold-light'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
                  </button>

                  {item.hasDropdown && productsDropdown && (
                    <div className="absolute left-0 top-full z-50 w-56 rounded-b-lg border border-gold/20 bg-white py-2 text-navy shadow-xl">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            handleNav('products');
                          }}
                          className="block w-full px-4 py-2 text-left text-sm transition hover:bg-gold-soft hover:text-gold-dark"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="rounded-full p-2 text-white/90 transition hover:bg-white/10 hover:text-gold"
            >
              <Search className="h-5 w-5" />
            </button>

            {isLoggedIn ? (
              <button
                onClick={() => handleNav('account')}
                aria-label="Customer Account"
                className={`rounded-full p-2 transition hover:bg-white/10 ${
                  currentPage === 'account' ? 'text-gold' : 'text-white/90 hover:text-gold'
                }`}
              >
                <User className="h-5 w-5" />
              </button>
            ) : (
              <button
                onClick={() => handleNav('account')}
                className="gold-gradient gold-gradient-hover rounded-full px-4 py-1.5 text-xs font-bold text-navy shadow-sm transition"
              >
                Login
              </button>
            )}

            <button
              onClick={() => handleNav('cart')}
              aria-label="Shopping Cart"
              className="relative rounded-full p-2 text-white/90 transition hover:bg-white/10 hover:text-gold"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-navy">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Compact Header */}
      <div className="flex h-[56px] w-full items-center justify-between gap-1 border-b border-gray-100 bg-white px-2 py-1 md:hidden">
        <div className="flex min-w-0 flex-1 items-center gap-1">
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="shrink-0 rounded-lg p-1 text-navy hover:bg-gray-100"
          >
            <Menu className="h-6 w-6" />
          </button>

          <button
            onClick={() => handleNav('home')}
            className="flex min-w-0 flex-1 items-center text-left focus:outline-none"
          >
            <BrandLogo compact />
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search"
            className="rounded-full p-1 text-navy hover:bg-gray-100"
          >
            <Search className="h-5 w-5" />
          </button>
          {isLoggedIn ? (
            <button
              onClick={() => handleNav('account')}
              aria-label="Account"
              className="rounded-full bg-slate-100 p-1.5 text-navy hover:bg-gray-200"
            >
              <User className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => handleNav('account')}
              className="gold-gradient rounded-full px-2.5 py-1 text-[11px] font-bold text-navy shadow-xs"
            >
              Login
            </button>
          )}
          <button
            onClick={() => handleNav('cart')}
            aria-label="Cart"
            className="relative rounded-full p-1 text-navy hover:bg-gray-100"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-navy">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-b border-gold/30 bg-cream px-4 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wash basins, faucets, showers, tiles..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-navy focus:border-gold focus:outline-none"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="gold-gradient rounded-lg px-4 py-2 text-sm font-semibold text-navy"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-200"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col justify-between bg-navy p-5 text-white shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="min-w-0 flex-1">
                  <BrandLogo dark compact />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="shrink-0 rounded-lg p-1.5 text-white/80 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {currentPage === 'account' &&
              isLoggedIn &&
              (customerTab === 'profile' || customerTab === 'orders') ? (
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setCustomerTab('profile');
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      customerTab === 'profile'
                        ? 'gold-gradient font-semibold text-navy'
                        : 'text-white/90 hover:bg-white/10'
                    }`}
                  >
                    <span>My Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      setCustomerTab('orders');
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      customerTab === 'orders'
                        ? 'gold-gradient font-semibold text-navy'
                        : 'text-white/90 hover:bg-white/10'
                    }`}
                  >
                    <span>My Orders</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {navLinks.map((item) => {
                    const isCustomerHome =
                      currentPage === 'account' && isLoggedIn && item.route === 'home';
                    const active = isCustomerHome
                      ? customerTab === 'home'
                      : currentPage === item.route;
                    return (
                      <button
                        key={item.route}
                        onClick={() => {
                          if (isCustomerHome) {
                            setCustomerTab('home');
                            setMobileMenuOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          } else {
                            handleNav(item.route);
                          }
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                          active
                            ? 'gold-gradient font-semibold text-navy'
                            : 'text-white/90 hover:bg-white/10'
                        }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                  {currentPage === 'account' && isLoggedIn && (
                    <button
                      onClick={() => handleNav('home')}
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-gold-light hover:bg-white/10"
                    >
                      <span>Visit Public Website →</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleNav('booking')}
                    className="mt-3 w-full rounded-lg border border-gold bg-gold/10 px-3.5 py-2.5 text-left text-sm font-semibold text-gold-light"
                  >
                    Book Free Consultation →
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" />
                <span>{COMPANY_INFO.city}</span>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-gold-light"
              >
                <Phone className="h-4 w-4" />
                <span>{COMPANY_INFO.phonePrimary}</span>
              </a>
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: {COMPANY_INFO.phoneSecondary}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
