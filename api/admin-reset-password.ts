import crypto from 'crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

function signOtpToken(email: string, otp: string, expiresAt: number, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(`${email.toLowerCase()}:${otp}:${expiresAt}`)
    .digest('hex');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 587);

  if (!smtpUser || !smtpPass) {
    return res.status(500).json({
      ok: false,
      error: 'SMTP credentials (SMTP_USER / SMTP_PASS) are not configured on the server.',
    });
  }

  const { action, email, otp, newPassword, password, token, expiresAt, role = 'admin' } = (req.body || {}) as {
    action?: 'send-otp' | 'verify-otp' | 'verify-reset' | 'login';
    email?: string;
    otp?: string;
    newPassword?: string;
    password?: string;
    token?: string;
    expiresAt?: number;
    role?: 'admin' | 'customer' | 'staff';
  };

  const portalLabel =
    role === 'admin' ? 'Admin' : role === 'staff' ? 'Staff' : 'Customer';
  const settingsKey =
    role === 'admin'
      ? 'admin_credentials'
      : `${role}_credentials:${(email || smtpUser).trim().toLowerCase()}`;

  const targetEmail = (email || smtpUser).trim().toLowerCase();

  if (action === 'send-otp') {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const exp = Date.now() + 10 * 60 * 1000; // 10 minutes
    const signedToken = signOtpToken(targetEmail, code, exp, smtpPass);

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Bathex Studio ${portalLabel}" <${smtpUser}>`,
        to: targetEmail,
        subject: `Bathex Studio — ${portalLabel} Password Reset OTP`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
            <div style="background: #0F1E36; padding: 20px 24px; color: #E5B85B; font-size: 20px; font-weight: bold;">
              BATHEX STUDIO — ${portalLabel} Security
            </div>
            <div style="padding: 24px; color: #1f2937;">
              <p style="margin: 0 0 12px;">Hello ${portalLabel},</p>
              <p style="margin: 0 0 16px;">Use the following 6-digit verification code to reset your Bathex Studio ${portalLabel} password:</p>
              <div style="background: #f8fafc; border: 1px dashed #0F1E36; border-radius: 10px; padding: 16px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #0F1E36;">
                ${code}
              </div>
              <p style="margin: 16px 0 0; font-size: 13px; color: #6b7280;">
                This code expires in <strong>10 minutes</strong>. If you did not request a password reset, you can safely ignore this email.
              </p>
            </div>
          </div>
        `,
      });

      return res.status(200).json({
        ok: true,
        token: signedToken,
        expiresAt: exp,
        sentTo: targetEmail,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send email';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  if (action === 'verify-otp') {
    if (!otp || !token || !expiresAt) {
      return res.status(400).json({ ok: false, error: 'Missing OTP verification fields.' });
    }
    if (Date.now() > Number(expiresAt)) {
      return res.status(400).json({ ok: false, error: 'OTP has expired. Please request a new code.' });
    }
    const expectedToken = signOtpToken(targetEmail, otp.trim(), Number(expiresAt), smtpPass);
    if (expectedToken !== token) {
      return res.status(400).json({ ok: false, error: 'Invalid OTP code. Please check your email and try again.' });
    }
    return res.status(200).json({ ok: true });
  }

  if (action === 'verify-reset') {
    if (!otp || !newPassword || !token || !expiresAt) {
      return res.status(400).json({ ok: false, error: 'Missing required fields.' });
    }
    if (Date.now() > Number(expiresAt)) {
      return res.status(400).json({ ok: false, error: 'OTP has expired. Please request a new code.' });
    }
    if (newPassword.trim().length < 6) {
      return res.status(400).json({ ok: false, error: 'Password must be at least 6 characters.' });
    }

    const expectedToken = signOtpToken(targetEmail, otp.trim(), Number(expiresAt), smtpPass);
    if (expectedToken !== token) {
      return res.status(400).json({ ok: false, error: 'Invalid OTP code. Please check your email and try again.' });
    }

    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseKey) {
      const passwordHash = crypto.createHash('sha256').update(newPassword).digest('hex');
      await fetch(`${supabaseUrl}/rest/v1/site_settings`, {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates',
        },
        body: JSON.stringify({
          key: settingsKey,
          value: { email: targetEmail, passwordHash, updatedAt: new Date().toISOString() },
        }),
      }).catch(() => {});
    }

    return res.status(200).json({
      ok: true,
      message: 'Admin password has been reset successfully.',
    });
  }

  if (action === 'login') {
    if (!email || !password) {
      return res.status(400).json({ ok: false, error: 'Email and password are required.' });
    }
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseKey) {
      try {
        const r = await fetch(
          `${supabaseUrl}/rest/v1/site_settings?key=eq.${encodeURIComponent(settingsKey)}&select=value`,
          {
            headers: {
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
            },
          }
        );
        const rows = (await r.json()) as Array<{ value?: { email?: string; passwordHash?: string } }>;
        const creds = rows?.[0]?.value;
        if (!creds?.passwordHash) {
          return res.status(401).json({
            ok: false,
            error: 'No admin password set yet. Please use Forgot Password? to set your password via SMTP OTP.',
          });
        }
        const inputHash = crypto.createHash('sha256').update(password).digest('hex');
        if (creds.email?.toLowerCase() !== targetEmail || creds.passwordHash !== inputHash) {
          return res.status(401).json({ ok: false, error: 'Invalid admin email or password.' });
        }
        return res.status(200).json({ ok: true });
      } catch {
        return res.status(500).json({ ok: false, error: 'Unable to verify credentials.' });
      }
    }
    return res.status(401).json({ ok: false, error: 'Please use Forgot Password? to set your password.' });
  }

  return res.status(400).json({ ok: false, error: 'Invalid action.' });
}
