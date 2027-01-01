import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

interface AdminLoginPageProps {
  onLoginSuccess: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess }) => {
  const { navigate, showToast } = useApp();
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [mode, setMode] = useState<'login' | 'forgot-request' | 'forgot-verify'>('login');
  const [resetEmail, setResetEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [otpExpiresAt, setOtpExpiresAt] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!adminId.trim() || !password) {
      setErrorMsg('Please enter your admin email and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/admin-reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          email: adminId.trim(),
          password,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Invalid admin email or password.');
        return;
      }
      showToast('Welcome back, Super Admin!');
      onLoginSuccess();
    } catch {
      setErrorMsg('Unable to verify credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin-reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send-otp', email: resetEmail }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        expiresAt?: number;
        sentTo?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token || !data.expiresAt) {
        setErrorMsg(data.error || 'Could not send reset OTP. Check SMTP configuration.');
        return;
      }
      setOtpToken(data.token);
      setOtpExpiresAt(data.expiresAt);
      setMode('forgot-verify');
      showToast(`OTP sent to ${data.sentTo || resetEmail}`);
    } catch {
      setErrorMsg('Unable to reach /api/admin-reset-password. Test on Vercel or vercel dev.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (newPassword.trim().length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/admin-reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify-reset',
          email: resetEmail,
          otp,
          newPassword,
          token: otpToken,
          expiresAt: otpExpiresAt,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Failed to verify OTP.');
        return;
      }
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('bathex_admin_password', newPassword);
      }
      setAdminId(resetEmail);
      setPassword('');
      setOtp('');
      setNewPassword('');
      setConfirmPassword('');
      setMode('login');
      showToast('Password reset successful! Sign in with your new password.');
    } catch {
      setErrorMsg('Unable to reach /api/admin-reset-password.');
    } finally {
      setLoading(false);
    }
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

      {/* Clean White Login / Reset Card */}
      <div className="mt-6 w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_20px_50px_rgba(15,30,54,0.08)] sm:p-9">
        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        {mode === 'login' && (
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
                  placeholder="Enter admin email"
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
                  onClick={() => {
                    setErrorMsg(null);
                    setResetEmail(adminId.includes('@') ? adminId : '');
                    setMode('forgot-request');
                  }}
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
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1E36] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52] disabled:opacity-60"
            >
              <span>{loading ? 'Signing In...' : 'Sign In as Admin'}</span>
              <span className="text-[#E5B85B]">→</span>
            </button>
          </form>
        )}

        {mode === 'forgot-request' && (
          <form onSubmit={handleSendOtp} className="space-y-5">
            <div>
              <h2 className="font-serif text-xl font-bold text-navy">Reset Admin Password</h2>
              <p className="mt-1 text-xs text-slate-500">
                We will send a 6-digit verification code via SMTP to your admin email.
              </p>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-navy">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-3 text-sm text-slate-700 transition focus:border-navy focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1E36] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52] disabled:opacity-60"
            >
              <span>{loading ? 'Sending OTP...' : 'Send Reset OTP'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setMode('login');
              }}
              className="w-full text-center text-xs font-bold text-slate-500 hover:text-navy"
            >
              ← Back to Sign In
            </button>
          </form>
        )}

        {mode === 'forgot-verify' && (
          <form onSubmit={handleVerifyAndReset} className="space-y-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-navy">Enter OTP &amp; New Password</h2>
              <p className="mt-1 text-xs text-slate-500">
                Enter the 6-digit code sent to <strong>{resetEmail}</strong>.
              </p>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-navy">
                6-Digit OTP
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-center text-lg font-bold tracking-[0.4em] text-navy focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-navy">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-700 focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-navy">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-700 focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1E36] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52] disabled:opacity-60"
            >
              <span>{loading ? 'Verifying...' : 'Verify & Update Password'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setMode('forgot-request');
              }}
              className="w-full text-center text-xs font-bold text-slate-500 hover:text-navy"
            >
              ← Resend OTP / Change Email
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-[11px] leading-relaxed text-slate-400">
          Protected portal with secure encrypted tokens &amp; role verification.
        </div>
      </div>
    </div>
  );
};
