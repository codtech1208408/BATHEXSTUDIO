import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';

interface ForgotPasswordFlowProps {
  role: 'admin' | 'customer' | 'staff';
  initialEmail?: string;
  onSuccess: (email: string, newPassword: string) => void;
  onBack: () => void;
  onToast?: (msg: string) => void;
  compact?: boolean;
}

export const ForgotPasswordFlow: React.FC<ForgotPasswordFlowProps> = ({
  role,
  initialEmail = '',
  onSuccess,
  onBack,
  onToast,
  compact = false,
}) => {
  const [step, setStep] = useState<'request' | 'verify-otp' | 'new-password'>('request');
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpToken, setOtpToken] = useState('');
  const [otpExpiresAt, setOtpExpiresAt] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const portalLabel =
    role === 'admin' ? 'Admin' : role === 'staff' ? 'Staff' : 'Customer';

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin-reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send-otp', email, role }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        expiresAt?: number;
        sentTo?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token || !data.expiresAt) {
        setErrorMsg(data.error || 'Could not send reset OTP.');
        return;
      }
      setOtpToken(data.token);
      setOtpExpiresAt(data.expiresAt);
      setStep('verify-otp');
      onToast?.(`OTP sent to ${data.sentTo || email}`);
    } catch {
      setErrorMsg('Unable to reach reset service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (otp.trim().length !== 6) {
      setErrorMsg('Please enter the 6-digit OTP.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/admin-reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify-otp',
          email,
          otp,
          token: otpToken,
          expiresAt: otpExpiresAt,
          role,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Invalid OTP code.');
        return;
      }
      setStep('new-password');
      onToast?.('OTP verified! Please set your new password.');
    } catch {
      setErrorMsg('Unable to verify OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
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
          email,
          otp,
          newPassword,
          token: otpToken,
          expiresAt: otpExpiresAt,
          role,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Failed to update password.');
        return;
      }
      onSuccess(email, newPassword);
    } catch {
      setErrorMsg('Unable to update password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      {step === 'request' && (
        <form onSubmit={handleSendOtp} className="space-y-3.5">
          <div>
            <h2 className={`font-serif font-bold text-navy ${compact ? 'text-base' : 'text-xl'}`}>
              Reset {portalLabel} Password
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Enter your email to receive a 6-digit verification code.
            </p>
          </div>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={`Enter ${portalLabel.toLowerCase()} email`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3 text-sm text-slate-700 focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0F1E36] py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52] disabled:opacity-60"
          >
            {loading ? 'Sending OTP...' : 'Send Reset OTP'}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-full text-center text-xs font-bold text-slate-500 hover:text-navy"
          >
            ← Back to Sign In
          </button>
        </form>
      )}

      {step === 'verify-otp' && (
        <form onSubmit={handleVerifyOtp} className="space-y-3.5">
          <div>
            <h2 className={`font-serif font-bold text-navy ${compact ? 'text-base' : 'text-xl'}`}>
              Verify OTP
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Enter the 6-digit code sent to <strong>{email}</strong>.
            </p>
          </div>
          <input
            type="text"
            required
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            placeholder="000000"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-center text-lg font-bold tracking-[0.4em] text-navy focus:border-navy focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0F1E36] py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52] disabled:opacity-60"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setStep('request');
            }}
            className="w-full text-center text-xs font-bold text-slate-500 hover:text-navy"
          >
            ← Resend OTP / Change Email
          </button>
        </form>
      )}

      {step === 'new-password' && (
        <form onSubmit={handleUpdatePassword} className="space-y-3.5">
          <div>
            <h2 className={`font-serif font-bold text-navy ${compact ? 'text-base' : 'text-xl'}`}>
              Set New Password
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              OTP verified. Enter your new password below.
            </p>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showNewPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password (min 6 chars)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-10 text-sm text-slate-700 focus:border-navy focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword((v) => !v)}
              aria-label="Toggle new password visibility"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
            >
              {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm New Password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-10 text-sm text-slate-700 focus:border-navy focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((v) => !v)}
              aria-label="Toggle confirm password visibility"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0F1E36] py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1a2f52] disabled:opacity-60"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      )}
    </div>
  );
};
