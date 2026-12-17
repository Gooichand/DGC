import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE } from './fx';

type Status = 'idle' | 'sent';

const field =
  'w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-[15px] text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none';

/** A real contact route: posts to /api/contact, which emails him. No mail client needed. */
export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  /** No server needed: the button opens the visitor's mail app with the message ready to send. */
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '');
    const from = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n—\n${name}\n${from}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('sent');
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
          Email is the fastest route: copy the address, or write below and the button opens the message ready to send.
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
            className="flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.1em] text-white shadow-[0_0_40px_rgba(229,19,43,0.35)] transition hover:bg-crimson-2 disabled:opacity-60"
          >
            EMAIL ME
          </button>
          <span role="status" aria-live="polite" className="text-xs leading-snug text-mist">
            {status === 'sent' && 'Your mail app should be open with the message ready — press send there.'}

          </span>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-smoke">
          Nothing is stored on this site. Your message goes straight to {profile.email}.
        </p>
      </motion.form>
    </div>
  );
}
