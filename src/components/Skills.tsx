import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, skillCategories, type Skill } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

const HUES = ['#ff3d5a', '#ff8a5c', '#4cc9ff', '#46e3a8', '#b98bff', '#7ee0ff', '#ffb547'];

const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);

const stats = [
  { value: String(totalSkills), label: 'tools & platforms' },
  { value: String(skillCategories.length), label: 'areas of the work' },
  { value: String(projects.length), label: 'projects shipped' },
  { value: '39', label: 'checks in LOOK-DGC' },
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
            {totalSkills} tools and platforms in {skillCategories.length} areas. Open a group to see the tools
            and the line under each one says where I actually used it.
          </p>
        }
      />

      <div className="gutter">
        {/* count strip */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.06 }}
              className="relative overflow-hidden rounded-xl bg-ink-2 px-4 py-4 ring-1 ring-white/10"
            >
              <span className="block font-display text-3xl leading-none tracking-wide text-bone md:text-4xl">{s.value}</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-smoke">{s.label}</span>
            </motion.div>
          ))}
        </div>

        {/* expand / collapse all */}
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.26em] text-smoke">
            Tap a group to open it
          </span>
          <button
            type="button"
            onClick={toggleAll}
            className="rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-mist ring-1 ring-white/15 transition hover:text-bone hover:ring-white/35"
          >
            {everyOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="border-t border-white/10">
          {skillCategories.map((c, i) => (
            <SkillGroup
              key={c.id}
              index={i}
              id={c.id}
              title={c.title}
              subtitle={c.subtitle}
              skills={c.skills}
              hue={HUES[i % HUES.length]}
              open={!!open[c.id]}
              onToggle={() => toggle(c.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function SkillGroup({
  index,
  id,
  title,
  subtitle,
  skills,
  hue,
  open,
  onToggle,
}: {
  index: number;
  id: string;
  title: string;
  subtitle: string;
  skills: Skill[];
  hue: string;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `skill-panel-${id}`;
  const headId = `skill-head-${id}`;

  return (
    <div className="relative border-b border-white/10">
      {/* accent rail on the open row */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[2px] origin-top transition-transform duration-500"
        style={{ background: hue, transform: open ? 'scaleY(1)' : 'scaleY(0)' }}
      />

      <h3>
        <button
          type="button"
          id={headId}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center gap-3 py-5 pl-3 text-left transition-colors duration-300 hover:bg-white/[0.02] md:gap-5 md:py-6 md:pl-5"
        >
          <span
            className="font-display text-xl leading-none tracking-wide md:text-2xl"
            style={{ color: hue, opacity: open ? 1 : 0.75 }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block truncate font-display text-xl leading-none tracking-wide text-bone md:text-3xl">
              {title}
            </span>
            <span className="mt-1.5 block text-[10px] uppercase tracking-[0.22em] text-smoke md:hidden">
              {skills.length} tools
            </span>
          </span>

          <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.24em] text-smoke md:block">
            {subtitle}
          </span>

          <span className="ml-1 hidden shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-mist md:ml-4 md:inline-block">
            {skills.length}
          </span>

          <span
            aria-hidden
            className="ml-1 grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 md:ml-2"
            style={{ boxShadow: `inset 0 0 0 1px ${open ? hue + 'aa' : 'rgba(255,255,255,0.16)'}` }}
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke={hue} strokeWidth="1.7" strokeLinecap="round">
              <line x1="2.5" y1="8" x2="13.5" y2="8" />
              <line x1="8" y1="2.5" x2="8" y2="13.5" style={{ opacity: open ? 0 : 1, transition: 'opacity 200ms' }} />
            </svg>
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
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-3 pb-8 pl-3 pt-1 md:grid-cols-4 md:pl-5">
              {skills.map((s, j) => (
                <SkillCard key={s.name} skill={s} hue={hue} index={j} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SkillCard({ skill, hue, index }: { skill: Skill; hue: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE, delay: Math.min(index * 0.03, 0.2) }}
      className="group relative flex min-h-[150px] flex-col overflow-hidden rounded-2xl bg-ink-2 p-4 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-white/25 md:min-h-[172px] md:p-5"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
        style={{ background: hue }}
      />
      <span
        className="relative flex h-12 w-12 items-center justify-center rounded-xl font-display text-2xl tracking-wide md:h-14 md:w-14 md:text-3xl"
        style={{ background: `${hue}1f`, color: hue, boxShadow: `inset 0 0 0 1px ${hue}55` }}
        aria-hidden
      >
        {skill.mono}
      </span>
      <span className="relative mt-4 flex items-center gap-2 text-[15px] font-semibold leading-tight text-bone md:text-base">
        {skill.name}
        {skill.note && (
          <span className="rounded px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-ink" style={{ background: hue }}>
            {skill.note}
          </span>
        )}
      </span>
      <span className="relative mt-auto pt-3 text-[11px] leading-snug text-smoke transition-colors duration-300 group-hover:text-mist">
        {skill.where}
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ background: hue }}
      />
    </motion.div>
  );
}
