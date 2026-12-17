import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, skillCategories, type Skill } from '../data/portfolio';
import { toolLogos } from '../data/toolLogos';
import { EASE, SectionHeading } from './fx';

const HUES = ['#ff3d5a', '#ff8a5c', '#4cc9ff', '#46e3a8', '#b98bff', '#7ee0ff', '#ffb547'];

const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);

const meta = [
  `${totalSkills} tools`,
  `${skillCategories.length} branches`,
  `${projects.length} projects`,
  '39 checks in LOOK-DGC',
];

const allIds = skillCategories.map((c) => c.id);

export default function Skills() {
  const [open, setOpen] = useState<Record<string, boolean>>({ [skillCategories[0].id]: true });
  const everyOpen = allIds.every((id) => open[id]);

  const toggle = (id: string) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleAll = () =>
    setOpen(everyOpen ? {} : Object.fromEntries(allIds.map((id) => [id, true])));

  return (
    <>
      <SectionHeading
        kicker="Toolkit"
        title="What I actually use"
        aside={
          <p className="max-w-sm text-sm text-mist">
            One tree, {totalSkills} tools, {skillCategories.length} branches. Open a branch to see the tools in it,
            the line beside each one says where I actually used it, and the keywords underneath say what I used it for.
          </p>
        }
      />

      <div className="gutter">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10"
        >
          {/* tree header */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 bg-ink-3/70 px-3 py-3 md:px-5">
            <span className="font-mono text-[11px] leading-none tracking-tight">
              <span className="text-crimson-2">gopichand@dgc</span>
              <span className="text-smoke">:</span>
              <span className="text-bone">~/toolkit</span>
              <span className="text-smoke">$ tree</span>
            </span>

            <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-smoke lg:flex">
              {meta.map((m) => (
                <span key={m} className="rounded-full bg-white/5 px-2 py-0.5">
                  {m}
                </span>
              ))}
            </span>

            <button
              type="button"
              onClick={toggleAll}
              className="ml-auto rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mist ring-1 ring-white/15 transition hover:text-bone hover:ring-white/35"
            >
              {everyOpen ? 'collapse all' : 'expand all'}
            </button>
          </div>

          <div className="px-2 py-3 md:px-3 md:py-4">
            <ul className="ml-2 border-l border-white/[0.09] pl-3 md:ml-3 md:pl-4">
              {skillCategories.map((c, i) => (
                <Branch
                  key={c.id}
                  index={i}
                  id={c.id}
                  title={c.title}
                  subtitle={c.subtitle}
                  skills={c.skills}
                  hue={HUES[i % HUES.length]}
                  open={!!open[c.id]}
                  last={i === skillCategories.length - 1}
                  onToggle={() => toggle(c.id)}
                />
              ))}
            </ul>

            <p className="mt-1 pl-6 font-mono text-[10px] tracking-wide text-smoke/70 md:pl-8">
              <span className="text-smoke/50">{skillCategories.length} directories, </span>
              {totalSkills} files
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}

function Branch({
  index,
  id,
  title,
  subtitle,
  skills,
  hue,
  open,
  last,
  onToggle,
}: {
  index: number;
  id: string;
  title: string;
  subtitle: string;
  skills: Skill[];
  hue: string;
  open: boolean;
  last: boolean;
  onToggle: () => void;
}) {
  const panelId = `skill-panel-${id}`;
  const headId = `skill-head-${id}`;

  return (
    <li className="relative">
      {/* root elbow */}
      <span aria-hidden className="pointer-events-none absolute -left-3 top-[24px] h-px w-3 bg-white/15" />
      {last && <span aria-hidden className="pointer-events-none absolute -left-3 top-[25px] bottom-0 w-px bg-ink-2" />}

      <h3>
        <button
          type="button"
          id={headId}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center gap-3 rounded-lg px-1 py-2.5 text-left transition-colors duration-300 hover:bg-white/[0.035] md:py-3"
          style={{ background: open ? `${hue}0a` : undefined }}
        >
          <span
            className="w-5 shrink-0 font-mono text-[11px] leading-none tabular-nums"
            style={{ color: hue, opacity: open ? 1 : 0.7 }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <span
            aria-hidden
            className="grid h-4 w-4 shrink-0 place-items-center transition-transform duration-300"
            style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', color: open ? hue : 'var(--color-smoke)' }}
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3.5 10.5 8 6 12.5" />
            </svg>
          </span>

          <span className="min-w-0 flex-1 truncate font-display text-lg leading-none tracking-wide md:text-2xl">
            <span className="text-bone/85 transition-colors duration-300 group-hover:text-bone">{title}</span>
          </span>

          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-smoke md:block">
            {subtitle}
          </span>

          <span
            className="shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] tabular-nums"
            style={{ background: `${hue}1a`, color: hue }}
          >
            {skills.length}
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            id={panelId}
            role="region"
            aria-labelledby={headId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <ul className="ml-7 border-l border-white/10">
              {skills.map((s, j) => (
                <Leaf key={s.name} skill={s} hue={hue} index={j} last={j === skills.length - 1} />
              ))}
            </ul>
            <div className="h-2" />
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function Leaf({ skill, hue, index, last }: { skill: Skill; hue: string; index: number; last: boolean }) {
  const logo = toolLogos[skill.name];
  const tint = logo?.color ?? hue;

  return (
    <li className="relative">
      {/* elbow into the branch trunk */}
      <span aria-hidden className="pointer-events-none absolute -left-4 top-[26px] h-px w-4" style={{ background: `${hue}40` }} />
      {last && <span aria-hidden className="pointer-events-none absolute -left-4 top-[27px] bottom-0 w-px bg-ink-2" />}

      <motion.div
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: EASE, delay: Math.min(index * 0.025, 0.25) }}
        className="group flex items-start gap-3 rounded-lg py-2 pl-4 pr-2 transition-colors duration-300 hover:bg-white/[0.035] md:py-2.5 md:pl-5"
      >
        <span
          aria-hidden
          className="mt-px grid h-8 w-8 shrink-0 place-items-center rounded-[10px] transition-transform duration-300 group-hover:scale-[1.06]"
          style={{ background: `${tint}1a`, boxShadow: `inset 0 0 0 1px ${tint}33` }}
        >
          {logo ? (
            <svg
              viewBox={logo.vb}
              className="h-[17px] w-[17px]"
              style={{ color: tint }}
              role="img"
              aria-label={`${skill.name} logo`}
            >
              {logo.d ? (
                <path d={logo.d} fill="currentColor" />
              ) : (
                <g dangerouslySetInnerHTML={{ __html: logo.raw ?? '' }} />
              )}
            </svg>
          ) : (
            <span className="font-mono text-[10px] leading-none" style={{ color: tint }}>
              {skill.mono}
            </span>
          )}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-2 text-[13.5px] font-semibold leading-tight text-bone/90 transition-colors duration-300 group-hover:text-bone md:text-sm">
              {skill.name}
              {skill.note && (
                <span
                  className="rounded px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-ink"
                  style={{ background: hue }}
                >
                  {skill.note}
                </span>
              )}
            </span>

            <span aria-hidden className="mx-1 hidden h-px flex-1 self-center border-b border-dotted border-white/25 md:block" />

            <span className="w-full text-[11px] leading-snug text-smoke transition-colors duration-300 group-hover:text-mist md:w-auto md:max-w-[46%] md:shrink-0 md:text-right">
              {skill.where}
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            {skill.tags.map((tag, i) => (
              <span
                key={tag}
                className="whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.13em] text-smoke/70 transition-colors duration-300 group-hover:text-smoke"
              >
                {tag}
                {i < skill.tags.length - 1 && (
                  <span aria-hidden className="pl-1.5 text-white/20">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </li>
  );
}
