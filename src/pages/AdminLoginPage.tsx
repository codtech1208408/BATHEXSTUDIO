import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, LogIn, ShieldCheck, User } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

interface AdminLoginPageProps {
  onLoginSuccess: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess }) => {
  const { navigate, showToast } = useApp();
  const [adminId, setAdminId] = useState('admin@bathexstudio.in');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Welcome back, Super Admin!');
    onLoginSuccess();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0C182D]">
      {/* Background Bathroom Image with Navy Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/images/staff-bg.png')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C182D]/85 via-[#0C182D]/70 to-[#0C182D]/95" />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#0C182D]/75 px-4 py-3 backdrop-blur-md sm:px-8">
        <div className="origin-left scale-[0.85] sm:scale-100">
          <BrandLogo dark compact />
        </div>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-gold/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-navy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Public Website</span>
        </button>
      </header>

      {/* Center Login Card */}
      <main className="relative z-10 flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white p-6 shadow-2xl sm:p-8">
          <div className="text-center">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#0F1E36]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-navy">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
              <span>Admin Control Center</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold text-slate-900">Admin Login</h1>
            <p className="mt-1 text-xs text-slate-500">
              Sign in to access Bathex Studio Admin Dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
            <div>
              <label className="mb-1.5 block font-bold text-slate-700">Admin Email / ID</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="admin@bathexstudio.in"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3 text-sm text-slate-900 focus:border-navy focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-bold text-slate-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-slate-900 focus:border-navy focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 accent-navy"
                />
                <span>Keep me signed in</span>
              </label>
              <button
                type="button"
                onClick={() => navigate('staff')}
                className="font-bold text-navy hover:underline"
              >
                Staff Portal →
              </button>
            </div>

            <button
              type="submit"
              className="gold-gradient gold-gradient-hover flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold text-navy shadow-md transition"
            >
              <LogIn className="h-4 w-4" />
              <span>Login to Dashboard</span>
            </button>
          </form>
        </div>
      </main>

      <footer className="relative z-10 py-3 text-center text-[11px] text-slate-400">
        © 2026 Bathex Studio • Authorized Admin Access Only
      </footer>
    </div>
  );
};
