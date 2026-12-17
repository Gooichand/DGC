import { motion } from 'framer-motion';
import { achievements, certifications } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

const GOLD = '#d9b46a';
const CRIMSON = '#ff3d5a';
const JADE = '#46e3a8';

const yearOf = (text: string) => {
  const found = text.match(/(?:19|20)\d{2}/g);
  return found ? found[found.length - 1] : '';
};

const withoutYear = (text: string) => text.replace(/\s*\((?:19|20)\d{2}\)\s*$/, '').trim();

type Entry = { id: string; title: string; issuer: string; year: string; kind: string };

/** every award and certification as one line of the log, oldest first */
const entries: Entry[] = [
  ...achievements.map((a) => ({
    id: a.id,
    title: a.title,
    issuer: a.org,
    year: yearOf(`${a.title} ${a.detail}`),
    kind: a.laurel,
  })),
  ...certifications.map((c) => ({
    id: c.name,
    title: withoutYear(c.name),
    issuer: c.issuer,
    year: yearOf(c.name),
    kind: 'Certification',
  })),
].sort((a, b) => Number(a.year || 0) - Number(b.year || 0));

const total = entries.length;

const issuerCount = new Set(entries.map((e) => e.issuer)).size;

const yearCounts = entries.reduce<Record<string, number>>((map, e) => {
  map[e.year] = (map[e.year] ?? 0) + 1;
  return map;
}, {});
const yearBars = Object.entries(yearCounts).sort((a, b) => a[0].localeCompare(b[0]));
const maxYear = Math.max(...yearBars.map(([, n]) => n));

export default function Achievements() {
  return (
    <>
      <SectionHeading
        kicker="Recognition"
        title="Recognition"
        aside={<p className="max-w-xs text-sm text-mist">Run the check yourself: every credential, its issuer, the year, and a pass on all fifteen.</p>}
      />

      <div className="gutter">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-2xl bg-[#07090b] ring-1 ring-white/10"
        >
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#0c0f12] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-smoke">attest — verification log</span>
            <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: JADE }}>
              {total}/{total} pass
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.65fr_1fr]">
            <div className="relative px-3 py-4 sm:px-5">
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px)' }} />
              <div aria-hidden className="pointer-events-none absolute -top-16 left-1/3 h-32 w-2/3 rounded-full blur-3xl" style={{ background: 'rgba(70,227,168,0.10)' }} />

              <div className="relative font-mono text-[10.5px] leading-[1.7] sm:text-[11px]">
                <p>
                  <span style={{ color: CRIMSON }}>gopi@dgc</span>
                  <span className="text-smoke">:</span>
                  <span className="text-bone">~</span>
                  <span className="text-smoke">$ </span>
                  <span className="text-bone">attest --all --portfolio ./recognition</span>
                </p>
                <p className="text-smoke/50">resolving {issuerCount} issuers, {total} credentials ...</p>

                <ul className="mt-1.5">
                  {entries.map((e, i) => (
                    <motion.li
                      key={e.id}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-20px' }}
                      transition={{ duration: 0.3, delay: Math.min(i, 14) * 0.055, ease: EASE }}
                      className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-baseline gap-x-2 sm:grid-cols-[auto_auto_minmax(0,1fr)_auto_auto]"
                    >
                      <span style={{ color: JADE }}>✓</span>
                      <span className="w-8 tabular-nums text-smoke/60">{e.year}</span>
                      <span className="min-w-0 truncate text-bone/85">{e.title}</span>
                      <span className="hidden text-[9px] uppercase tracking-[0.12em] text-smoke/55 sm:inline">{e.issuer}</span>
                      <span
                        className="hidden shrink-0 rounded-sm px-1 text-[8px] uppercase tracking-[0.12em] md:inline"
                        style={{ color: e.kind === 'Certification' ? GOLD : CRIMSON, background: e.kind === 'Certification' ? 'rgba(217,180,106,0.10)' : 'rgba(255,61,90,0.10)' }}
                      >
                        {e.kind === 'Certification' ? 'cert' : 'award'}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <p className="mt-2 text-smoke/30">────────────────────────────</p>
                <p>
                  <span style={{ color: JADE }}>{total}/{total}</span>
                  <span className="text-bone/70"> verified</span>
                  <span className="text-smoke/50"> · {issuerCount} issuers · 0 gaps</span>
                </p>
                <p>
                  <span style={{ color: CRIMSON }}>gopi@dgc</span>
                  <span className="text-smoke">:</span>
                  <span className="text-bone">~</span>
                  <span className="text-smoke">$ </span>
                  <span className="inline-block h-3 w-1.5 translate-y-[1px] animate-pulse" style={{ background: JADE }} />
                </p>
              </div>
            </div>

            {/* summary rail */}
            <div className="relative border-t border-white/10 px-4 py-4 lg:border-l lg:border-t-0 lg:pl-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-smoke/70">summary</p>

              <div className="mt-3 flex items-end gap-2">
                <span className="font-display text-[2.6rem] leading-none text-bone">{total}</span>
                <span className="pb-1 font-mono text-[9px] uppercase tracking-[0.18em]" style={{ color: JADE }}>
                  verified
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {yearBars.map(([year, n]) => (
                  <div key={year} className="flex items-center gap-2">
                    <span className="w-9 shrink-0 font-mono text-[9px] tabular-nums text-smoke/60">{year}</span>
                    <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.span
                        className="block h-full rounded-full"
                        style={{ background: JADE, opacity: 0.75 }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(n / maxYear) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                      />
                    </span>
                    <span className="w-4 shrink-0 text-right font-mono text-[9px] tabular-nums text-bone/70">{n}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-1 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-smoke/60">
                <p>{issuerCount} issuers</p>
                <p>
                  {achievements.length} awards · {certifications.length} certifications
                </p>
                <p style={{ color: JADE }}>0 gaps</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
