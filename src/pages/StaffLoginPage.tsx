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
  X,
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
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Welcome back, Rajesh!');
    onLoginSuccess();
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-navy text-navy">
      {/* Top White Bar matching reference */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white px-2 py-1.5 shadow-sm sm:px-6 sm:py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1">
          <div className="flex min-w-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="shrink-0 rounded-lg p-1 text-navy hover:bg-gray-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="min-w-0 origin-left scale-90 text-left focus:outline-none sm:scale-100"
            >
              <BrandLogo compact />
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => navigate('products')}
              aria-label="Search"
              className="rounded-full p-1 text-navy hover:bg-gray-100"
            >
              <Search className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-navy/30 bg-white px-2 py-1 text-[10px] font-semibold text-navy sm:px-2.5 sm:py-1.5 sm:text-xs">
              <User className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
              <span>Staff Login</span>
            </span>
          </div>
        </div>
      </header>

      {/* Slide-out Menu Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 flex-col justify-between bg-navy p-5 text-white shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <BrandLogo dark compact />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg p-1.5 text-white/80 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-1.5">
                <div className="gold-gradient rounded-lg px-3.5 py-2.5 text-sm font-bold text-navy">
                  Staff Login Portal
                </div>
                {[
                  { label: 'Home', route: 'home' as const },
                  { label: 'Products', route: 'products' as const },
                  { label: 'Packages', route: 'services' as const },
                  { label: 'How It Works', route: 'how-it-works' as const },
                  { label: 'Gallery', route: 'gallery' as const },
                  { label: 'About Us', route: 'about' as const },
                  { label: 'Contact Us', route: 'contact' as const },
                ].map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate(item.route);
                    }}
                    className="block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-white/90 transition hover:bg-white/10"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-white/10 pt-3 text-xs text-white/65">
              Bathex Studio • Staff Portal
            </div>
          </div>
        </div>
      )}

      {/* Main Luxury Bathroom Backdrop + Centered Staff Login Card */}
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-2 sm:py-4">
        <img
          src="/images/pkg-classic.png"
          alt="Bathex Studio Luxury Interior"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Dark navy top band only behind the centered logo, bright bathroom visible on sides */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy via-navy/85 to-transparent" />

        <div className="relative z-10 w-full max-w-[300px] sm:max-w-[350px]">
          {/* Centered Official BX Emblem (no white box) + Brand Title */}
          <div className="mb-2.5 flex flex-col items-center text-center sm:mb-3.5">
            <svg
              viewBox="0 0 80 48"
              className="mb-1 h-9 w-16 drop-shadow-md sm:h-11 sm:w-20"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bxGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F0D486" />
                  <stop offset="50%" stopColor="#C89B3C" />
                  <stop offset="100%" stopColor="#A67C23" />
                </linearGradient>
              </defs>
              {/* Water droplet above X */}
              <path
                d="M52,3 C52,3 46,10 46,14 C46,17.3 48.7,20 52,20 C55.3,20 58,17.3 58,14 C58,10 52,3 52,3 Z"
                fill="none"
                stroke="url(#bxGold)"
                strokeWidth="2"
              />
              {/* Stylized B */}
              <path
                d="M16,14 L32,14 C37,14 40,17 40,21 C40,24 38,26 35,27 C39,28 41,31 41,35 C41,40 37,43 31,43 L16,43 Z"
                fill="none"
                stroke="url(#bxGold)"
                strokeWidth="3.5"
              />
              {/* Stylized X */}
              <path
                d="M42,19 L62,43 M62,19 L42,43"
                stroke="url(#bxGold)"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
            <div className="text-base font-extrabold tracking-wide text-white sm:text-xl">
              BATHEX <span className="font-semibold text-gold-light">STUDIO</span>
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[9.5px] italic text-gold-light sm:text-[11px]">
              <span className="h-[1.5px] w-5 bg-gold" />
              <span>Where Luxury Meets Comfort</span>
              <span className="h-[1.5px] w-5 bg-gold" />
            </div>
          </div>

          {/* White Login Card with Gold Bottom Wave */}
          <div className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-soft text-gold-dark sm:h-11 sm:w-11">
                <Users className="h-5 w-5" />
              </div>
              <h1 className="mt-1.5 text-lg font-bold text-navy sm:text-2xl">
                Staff Login
              </h1>
              <p className="text-[11px] text-gray-500">
                Access your staff dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-3 space-y-2.5 pb-2 sm:mt-4 sm:space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type="text"
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  placeholder="Staff ID or Email"
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-3 text-xs text-navy placeholder:text-gray-400 focus:border-gold focus:outline-none sm:py-2.5 sm:text-sm"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-9 text-xs text-navy placeholder:text-gray-400 focus:border-gold focus:outline-none sm:py-2.5 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <label className="flex cursor-pointer items-center gap-1.5 text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-gray-300 accent-navy"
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-navy-light sm:py-3 sm:text-sm"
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
              className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-full"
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

      {/* Compact Navy Footer matching Staff Login reference */}
      <footer className="shrink-0 bg-navy-dark px-4 pb-3 pt-1.5 text-white">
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
              <div key={sec.key} className="py-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenFooterSection(isOpen ? null : sec.key)
                  }
                  className="flex w-full items-center justify-between text-xs font-semibold text-white"
                >
                  <span>{sec.title}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-white/70 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="mt-1 space-y-1 pl-1 text-[11px] text-white/75">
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

        <div className="mt-2.5 flex justify-center gap-2.5">
          {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
            <button
              key={i}
              type="button"
              onClick={() => showToast('Bathex Studio Social')}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-gold/50 bg-white/5 text-gold transition hover:bg-gold hover:text-navy"
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>

        <div className="mt-2 text-center text-[10px] text-white/70">
          <p>© 2026 Bathex Studio. All Rights Reserved.</p>
          <p className="text-white/60">
            Privacy Policy &nbsp;|&nbsp; Terms &amp; Conditions
          </p>
        </div>
      </footer>
    </div>
  );
};
