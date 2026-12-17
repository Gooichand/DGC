import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE } from './fx';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-[15px] text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none';

/** A real contact route: posts to /api/contact, which emails him. No mail client needed. */
export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: data.get('name'), email: data.get('email'), message: data.get('message') }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || 'The form could not send. Use the email address instead.');
      form.reset();
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-8 text-left lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
      <div>
        <p className="font-serif text-3xl italic leading-tight text-bone sm:text-4xl">Hiring, mentoring, or curious?</p>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mist">
          The fastest route is the form. It lands in my inbox and I reply from {profile.email}. No mail client needed.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="glass flex min-h-12 items-center justify-between gap-3 rounded-lg px-5 text-left text-sm font-semibold text-bone transition hover:bg-white/10"
          >
            <span className="truncate">{profile.email}</span>
            <span className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-mist">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              className="glass flex min-h-12 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-bone transition hover:bg-white/10"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              className="glass flex min-h-12 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-bone transition hover:bg-white/10"
            >
              GitHub ↗
            </a>
          </div>
          <a
            href={profile.resumePdf}
            download="Gopichand_Dandimeni_Resume.pdf"
            data-cursor="link"
            className="glass flex min-h-12 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-bone transition hover:bg-white/10"
          >
            ⤓ Download CV (PDF)
          </a>
        </div>
      </div>

      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="rounded-2xl border border-white/10 bg-ink-2/80 p-5 sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">Name</span>
            <input name="name" required maxLength={80} autoComplete="name" className={field} placeholder="Your name" />
          </label>
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">Email</span>
            <input name="email" type="email" required maxLength={160} autoComplete="email" className={field} placeholder="you@company.com" />
          </label>
        </div>
        <label className="mt-4 block">
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">Message</span>
          <textarea name="message" required maxLength={4000} rows={5} className={`${field} resize-y`} placeholder="Role, team, or what you want to talk about" />
        </label>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.1em] text-white shadow-[0_0_40px_rgba(229,19,43,0.35)] transition hover:bg-crimson-2 disabled:opacity-60"
          >
            {status === 'sending' ? 'SENDING…' : status === 'sent' ? 'SENT ✓' : 'SEND MESSAGE'}
          </button>
          <span role="status" aria-live="polite" className="text-xs leading-snug text-mist">
            {status === 'sent' && 'Thank you — it is in my inbox.'}
            {status === 'error' && error}
          </span>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-smoke">
          Your name, email and message are sent to {profile.email} and used only to reply.
        </p>
      </motion.form>
    </div>
  );
}
