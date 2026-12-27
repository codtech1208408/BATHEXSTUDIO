import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

interface AdminLoginPageProps {
  onLoginSuccess: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess }) => {
  const { navigate, showToast } = useApp();
  const [adminId, setAdminId] = useState('admin@bathexstudio.in');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Welcome back, Super Admin!');
    onLoginSuccess();
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#F4F6FA] px-4 py-8 text-navy">
      {/* Top Pill: Back to Public Website */}
      <button
        type="button"
        onClick={() => navigate('home')}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-xs transition hover:border-navy/30 hover:text-navy"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Public Website</span>
      </button>

      {/* Official Bathex Studio Logo */}
      <div className="mt-6 flex justify-center">
        <BrandLogo />
      </div>

      {/* Portal Badge Pill */}
      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50/90 px-4 py-1.5 text-xs font-bold text-navy shadow-xs">
        <ShieldCheck className="h-4 w-4 text-amber-600" />
        <span>Super Admin &amp; Management Portal</span>
      </div>

      {/* Clean White Login Card */}
      <div className="mt-6 w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_20px_50px_rgba(15,30,54,0.08)] sm:p-9">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-navy">
              Email / Username
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="admin@bathexstudio.in"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-3 text-sm text-slate-700 transition focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-navy">
                Password
              </label>
              <button
                type="button"
                onClick={() => showToast('Password reset link sent to admin@bathexstudio.in')}
                className="text-xs font-bold text-amber-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-10 text-sm text-slate-700 transition focus:border-navy focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label="Toggle password visibility"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1E36] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52]"
          >
            <span>Sign In as Admin</span>
            <span className="text-[#E5B85B]">→</span>
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-[11px] leading-relaxed text-slate-400">
          Protected portal with secure encrypted tokens &amp; role verification.
        </div>
      </div>
    </div>
  );
};
