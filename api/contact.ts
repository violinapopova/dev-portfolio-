import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const INQUIRY_LABELS: Record<string, string> = {
  project: 'Project Collaboration',
  speaking: 'Speaking Engagement',
  other: 'Other',
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'Email is not configured on the server.' });
  }

  let payload: Record<string, unknown>;
  if (typeof req.body === 'string') {
    try {
      payload = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return res.status(400).json({ error: 'Invalid request body.' });
    }
  } else {
    payload = (req.body ?? {}) as Record<string, unknown>;
  }

  const honeypot = typeof payload.website === 'string' ? payload.website.trim() : '';
  if (honeypot.length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const inquiryType = typeof payload.inquiryType === 'string' ? payload.inquiryType.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (!name || name.length > 120) {
    return res.status(400).json({ error: 'Please enter a valid name.' });
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!['project', 'speaking', 'other'].includes(inquiryType)) {
    return res.status(400).json({ error: 'Invalid inquiry type.' });
  }
  if (!message || message.length > 5000) {
    return res.status(400).json({ error: 'Please enter a message (max 5000 characters).' });
  }

  const to = process.env.CONTACT_TO_EMAIL ?? 'violipopova@gmail.com';
  const from =
    process.env.RESEND_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>';

  const resend = new Resend(key);
  const inquiryLabel = INQUIRY_LABELS[inquiryType] ?? inquiryType;

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Inquiry:</strong> ${escapeHtml(inquiryLabel)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
  `;

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `[Portfolio] ${inquiryLabel} — ${name}`,
    html,
  });

  if (error) {
    console.error('[contact]', error.message);
    return res.status(502).json({ error: 'Could not send message. Please try again later.' });
  }

  return res.status(200).json({ ok: true });
}
