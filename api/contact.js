'use strict';

import { Resend } from 'resend';
import { rateLimit, getClientIp } from './lib/rate-limit.js';

// Built lazily so importing this module never throws when the key is absent.
const resendClient = () => new Resend(process.env.RESEND_API_KEY);

// 5 messages per IP per 10 minutes: enough for a real conversation, useless for spam.
const CONTACT_RATE_LIMIT = { prefix: 'contact', limit: 5, windowSec: 600 };

const LIMITS = { name: 80, email: 160, message: 4000 };

// Where messages land. Defaults to the address the site publishes; the Resend
// testing sender can only deliver to the account owner until a domain is verified.
// Hard-coded on purpose: the Resend testing sender only delivers to the account
// owner, and this is the address the site publishes. Change both together.
const CONTACT_TO = 'Dandimenigopichand6@gmail.com';

const clean = (value, max) =>
  String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, max);

const esc = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'object') return body;
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const rl = await rateLimit({ ...CONTACT_RATE_LIMIT, key: getClientIp(req) });
  if (!rl.ok) {
    res.setHeader('Retry-After', rl.retryAfter);
    return res.status(429).json({ ok: false, error: 'Too many messages from this address. Try again in a few minutes, or email directly.' });
  }

  const body = parseBody(req.body);
  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const message = clean(body.message, LIMITS.message);

  if (name.length < 2) return res.status(400).json({ ok: false, error: 'Please add your name.' });
  if (!isEmail(email)) return res.status(400).json({ ok: false, error: 'That email address does not look right.' });
  if (message.length < 10) return res.status(400).json({ ok: false, error: 'Please write a little more in the message.' });

  if (!process.env.RESEND_API_KEY) {
    console.error('contact: RESEND_API_KEY is not set');
    return res.status(503).json({ ok: false, error: 'The form is offline right now. Please email me directly.' });
  }

  const subject = `Portfolio message from ${name}`;
  const text = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n');
  const html = `
    <h2>Portfolio message</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      <tr><th align="left">Name</th><td>${esc(name)}</td></tr>
      <tr><th align="left">Email</th><td>${esc(email)}</td></tr>
    </table>
    <pre style="white-space:pre-wrap;font-family:sans-serif;font-size:14px;margin-top:16px">${esc(message)}</pre>
  `;

  try {
    const result = await resendClient().emails.send({
      from: 'Portfolio contact <onboarding@resend.dev>',
      to: [CONTACT_TO],
      replyTo: email,
      subject,
      text,
      html,
    });
    if (result?.error) {
      console.error('contact: resend rejected the message', result.error);
      return res.status(502).json({ ok: false, error: 'The message could not be delivered. Please email me directly.', reason: result.error.message || String(result.error) });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('contact: send failed', error);
    return res.status(502).json({ ok: false, error: 'The message could not be delivered. Please email me directly.', reason: error?.message || String(error) });
  }
}
