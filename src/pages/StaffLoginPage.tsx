import React, { useState } from 'react';
import {
  ChevronDown,
  Eye,
  EyeOff,
  Facebook,
  Instagram,
  Linkedin,
  Lock,
  LogIn,
  Mail,
  Menu,
  Search,
  User,
  Users,
  Youtube,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO } from '../data/siteData';

interface StaffLoginPageProps {
  onLoginSuccess: () => void;
}

export const StaffLoginPage: React.FC<StaffLoginPageProps> = ({
  onLoginSuccess,
}) => {
  const { navigate, showToast } = useApp();
  const [staffId, setStaffId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [openFooterSection, setOpenFooterSection] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Welcome back, Rajesh!');
    onLoginSuccess();
  };

  return (
    <div className="flex min-h-screen flex-col bg-navy text-navy">
      {/* Top White Bar matching reference */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white px-3 py-2 shadow-sm sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="Back to main website"
              className="rounded-lg p-1.5 text-navy hover:bg-gray-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-left focus:outline-none"
            >
              <BrandLogo compact />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('products')}
              aria-label="Search"
              className="rounded-full p-1.5 text-navy hover:bg-gray-100"
            >
              <Search className="h-5 w-5" />
            </button>
            <span className="flex items-center gap-1.5 rounded-lg border border-navy/30 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy">
              <User className="h-3.5 w-3.5" />
              <span>Staff Login</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Luxury Bathroom Backdrop + Centered Staff Login Card */}
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-10">
        <img
          src="/images/pkg-suite.png"
          alt="Bathex Studio Luxury Interior"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/75 to-navy/95" />

        <div className="relative z-10 w-full max-w-md">
          {/* Centered Official BX Emblem + Brand Title */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-2 h-14 w-20 overflow-hidden rounded-xl bg-white px-1.5 py-1 shadow-md">
              <img
                src="/images/logo.png"
                alt="BX Bathex Studio"
                className="h-[172%] w-full max-w-none object-cover object-top"
              />
            </div>
            <div className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
              BATHEX <span className="font-semibold text-gold-light">STUDIO</span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-[11px] italic text-gold-light">
              <span className="h-[1.5px] w-6 bg-gold" />
              <span>Where Luxury Meets Comfort</span>
              <span className="h-[1.5px] w-6 bg-gold" />
            </div>
          </div>

          {/* White Login Card with Gold Bottom Wave */}
          <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-soft text-gold-dark">
                <Users className="h-6 w-6" />
              </div>
              <h1 className="mt-3 text-2xl font-bold text-navy">Staff Login</h1>
              <p className="mt-1 text-xs text-gray-500">
                Access your staff dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 pb-4">
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type="text"
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  placeholder="Staff ID or Email"
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-navy placeholder:text-gray-400 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-10 text-sm text-navy placeholder:text-gray-400 focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-navy"
                  />
                  <span>Remember Me</span>
                </label>
                <button
                  type="button"
                  onClick={() => showToast('Contact admin at +91 9110664236 to reset staff password.')}
                  className="font-semibold text-gold-dark hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-navy-light"
              >
                <LogIn className="h-4 w-4" />
                <span>Login to Dashboard</span>
              </button>
            </form>

            {/* Subtle Gold Bottom Wave */}
            <svg
              viewBox="0 0 400 32"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-5 w-full"
            >
              <path
                d="M0,22 C110,4 260,36 400,12 L400,32 L0,32 Z"
                fill="#D4A94B"
                opacity="0.75"
              />
            </svg>
          </div>
        </div>
      </main>

      {/* Navy Footer matching Staff Login reference */}
      <footer className="bg-navy-dark px-4 pb-8 pt-4 text-white">
        <div className="mx-auto max-w-md divide-y divide-white/10">
          {[
            {
              key: 'quick',
              title: 'Quick Links',
              items: [
                { label: 'Home', action: () => navigate('home') },
                { label: 'Packages', action: () => navigate('services') },
                { label: 'Gallery', action: () => navigate('gallery') },
              ],
            },
            {
              key: 'categories',
              title: 'Categories',
              items: [
                { label: 'Wash Basins', action: () => navigate('products') },
                { label: 'Showers & Faucets', action: () => navigate('products') },
                { label: 'Bathroom Tiles', action: () => navigate('products') },
              ],
            },
            {
              key: 'contact',
              title: 'Contact Us',
              items: [
                { label: COMPANY_INFO.phonePrimary, action: () => navigate('contact') },
                { label: COMPANY_INFO.email, action: () => navigate('contact') },
                { label: COMPANY_INFO.city, action: () => navigate('contact') },
              ],
            },
          ].map((sec) => {
            const isOpen = openFooterSection === sec.key;
            return (
              <div key={sec.key} className="py-3">
                <button
                  type="button"
                  onClick={() =>
                    setOpenFooterSection(isOpen ? null : sec.key)
                  }
                  className="flex w-full items-center justify-between text-sm font-semibold text-white"
                >
                  <span>{sec.title}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-white/70 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="mt-2 space-y-1.5 pl-1 text-xs text-white/75">
                    {sec.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.action}
                        className="block hover:text-gold-light"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center gap-3">
          {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
            <button
              key={i}
              type="button"
              onClick={() => showToast('Bathex Studio Social')}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/50 bg-white/5 text-gold transition hover:bg-gold hover:text-navy"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>

        <div className="mt-5 text-center text-[11px] text-white/70">
          <p>© 2026 Bathex Studio. All Rights Reserved.</p>
          <p className="mt-1 text-white/60">
            Privacy Policy &nbsp;|&nbsp; Terms &amp; Conditions
          </p>
        </div>
      </footer>
    </div>
  );
};
