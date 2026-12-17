import { motion } from 'framer-motion';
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

export default function Skills() {
  return (
    <>
      <SectionHeading
        kicker="Toolkit"
        title="What I actually use"
        aside={
          <p className="max-w-sm text-sm text-mist">
            {totalSkills} tools and platforms, grouped by the work they do. Every one sits in a project, an
            internship or a lab — the line under each name says where.
          </p>
        }
      />

      <div className="gutter">
        {/* count strip */}
        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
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

        <div className="space-y-10 md:space-y-14">
          {skillCategories.map((c, i) => {
            const hue = HUES[i % HUES.length];
            return (
              <section key={c.id} aria-labelledby={`skill-${c.id}`}>
                <motion.header
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl leading-none tracking-wide md:text-3xl" style={{ color: hue }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 id={`skill-${c.id}`} className="font-display text-2xl tracking-wide text-bone md:text-4xl">
                      {c.title}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-smoke">
                    {c.subtitle} · {c.skills.length}
                  </span>
                </motion.header>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {c.skills.map((s, j) => (
                    <SkillCard key={s.name} skill={s} hue={hue} index={j} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}

function SkillCard({ skill, hue, index }: { skill: Skill; hue: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: EASE, delay: Math.min(index * 0.035, 0.25) }}
      className="group relative flex min-h-[164px] flex-col overflow-hidden rounded-2xl bg-ink-2 p-4 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-white/25 md:min-h-[176px] md:p-5"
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
