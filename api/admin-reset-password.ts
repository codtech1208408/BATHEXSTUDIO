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

  const { action, email, otp, newPassword, password, name, staffId, roleTitle, token, expiresAt, role = 'admin' } = (req.body || {}) as {
    action?: 'send-otp' | 'verify-otp' | 'verify-reset' | 'login' | 'register' | 'create-staff';
    email?: string;
    otp?: string;
    newPassword?: string;
    password?: string;
    name?: string;
    staffId?: string;
    roleTitle?: string;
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

  if (action === 'register') {
    if (!email || !password || password.trim().length < 6) {
      return res.status(400).json({ ok: false, error: 'Valid email and password (min 6 chars) required.' });
    }
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) {
      return res.status(500).json({ ok: false, error: 'Supabase is not configured.' });
    }
    const passwordHash = crypto.createHash('sha256').update(password).digest('hex');
    const regKey = `customer_credentials:${targetEmail}`;
    await fetch(`${supabaseUrl}/rest/v1/site_settings`, {
      method: 'POST',
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        key: regKey,
        value: { name: name || 'Customer', email: targetEmail, passwordHash, updatedAt: new Date().toISOString() },
      }),
    });
    return res.status(200).json({ ok: true });
  }

  if (action === 'create-staff') {
    if (!email || !password || password.trim().length < 6) {
      return res.status(400).json({ ok: false, error: 'Staff email and password (min 6 chars) required.' });
    }
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseKey) {
      const passwordHash = crypto.createHash('sha256').update(password).digest('hex');
      await fetch(`${supabaseUrl}/rest/v1/site_settings`, {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates',
        },
        body: JSON.stringify({
          key: `staff_credentials:${targetEmail}`,
          value: {
            staffId: staffId || '',
            name: name || 'Staff Member',
            email: targetEmail,
            passwordHash,
            updatedAt: new Date().toISOString(),
          },
        }),
      }).catch(() => {});

      if (staffId) {
        await fetch(`${supabaseUrl}/rest/v1/site_settings`, {
          method: 'POST',
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            'Content-Type': 'application/json',
            Prefer: 'resolution=merge-duplicates',
          },
          body: JSON.stringify({
            key: `staff_id_map:${staffId.trim().toLowerCase()}`,
            value: { email: targetEmail },
          }),
        }).catch(() => {});
      }
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: `"Bathex Studio Admin" <${smtpUser}>`,
        to: targetEmail,
        subject: 'Welcome to Bathex Studio — Your Staff Portal Credentials',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
            <div style="background: #0F1E36; padding: 20px 24px; color: #E5B85B; font-size: 20px; font-weight: bold;">
              BATHEX STUDIO — Staff Portal Access
            </div>
            <div style="padding: 24px; color: #1f2937;">
              <p style="margin: 0 0 12px;">Hello ${name || 'Team Member'},</p>
              <p style="margin: 0 0 16px;">Your Staff account${roleTitle ? ` (${roleTitle})` : ''} has been created by the Admin. Use the credentials below to sign in:</p>
              <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px 16px; font-size: 14px; line-height: 1.7;">
                <div><strong>Staff ID:</strong> ${staffId || 'Assigned'}</div>
                <div><strong>Email:</strong> ${targetEmail}</div>
                <div><strong>Temporary Password:</strong> <code style="background:#e2e8f0;padding:2px 6px;border-radius:4px;">${password}</code></div>
              </div>
              <p style="margin: 16px 0 0; font-size: 13px; color: #6b7280;">
                You can change your password anytime using <strong>Forgot Password?</strong> on the Staff Login page.
              </p>
            </div>
          </div>
        `,
      });
    } catch {
      // Credentials are still saved in Supabase even if email delivery fails
    }
    return res.status(200).json({ ok: true });
  }

  if (action === 'login') {
    if (!email || !password) {
      return res.status(400).json({ ok: false, error: 'Email and password are required.' });
    }
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseKey) {
      try {
        let lookupEmail = targetEmail;
        if (role === 'staff' && !lookupEmail.includes('@')) {
          const mapRes = await fetch(
            `${supabaseUrl}/rest/v1/site_settings?key=eq.${encodeURIComponent(`staff_id_map:${lookupEmail}`)}&select=value`,
            { headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` } }
          );
          const mapRows = (await mapRes.json()) as Array<{ value?: { email?: string } }>;
          if (mapRows?.[0]?.value?.email) {
            lookupEmail = mapRows[0].value.email.toLowerCase();
          }
        }

        const lookupKey =
          role === 'admin' ? 'admin_credentials' : `${role}_credentials:${lookupEmail}`;
        const r = await fetch(
          `${supabaseUrl}/rest/v1/site_settings?key=eq.${encodeURIComponent(lookupKey)}&select=value`,
          {
            headers: {
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
            },
          }
        );
        const rows = (await r.json()) as Array<{
          value?: { name?: string; email?: string; passwordHash?: string };
        }>;
        const creds = rows?.[0]?.value;
        if (!creds?.passwordHash) {
          const msg =
            role === 'customer'
              ? 'Account not found. Please Register or use Forgot Password?.'
              : role === 'staff'
              ? 'Staff account not found. Ask Admin to create your account or use Forgot Password?.'
              : 'No admin password set yet. Please use Forgot Password? to set your password via SMTP OTP.';
          return res.status(401).json({ ok: false, error: msg });
        }
        const inputHash = crypto.createHash('sha256').update(password).digest('hex');
        if (creds.email?.toLowerCase() !== lookupEmail || creds.passwordHash !== inputHash) {
          return res.status(401).json({ ok: false, error: `Invalid ${portalLabel.toLowerCase()} credentials.` });
        }
        return res.status(200).json({ ok: true, name: creds.name, email: creds.email });
      } catch {
        return res.status(500).json({ ok: false, error: 'Unable to verify credentials.' });
      }
    }
    return res.status(401).json({ ok: false, error: 'Please use Forgot Password? to set your password.' });
  }

  return res.status(400).json({ ok: false, error: 'Invalid action.' });
}
