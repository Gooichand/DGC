import { motion } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import { EASE, RevealText } from './fx';
import ProjectCard from './ProjectCard';

/**
 * ORIGINALS — a plain grid. The old pinned sideways rail hijacked the wheel,
 * so the page scrolled you into the middle of a card. Three projects, no trap.
 */
export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="gutter">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div>
          <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" /> {projects.length} Originals
          </p>
          <RevealText as="h2" text="ORIGINALS" className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.85] text-bone" />
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-mist">
          Two forensic builds and one full-stack product. Open any title for the problem it solves, what shipped, and what is still missing.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
        ))}
      </div>

      <motion.a
        href={profile.links.github}
        target="_blank"
        rel="noreferrer"
        data-cursor="link"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
        className="group mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-white/15 px-6 py-5 transition hover:border-crimson-2/60"
      >
        <span className="font-display text-2xl tracking-wide text-bone">More repositories on GitHub</span>
        <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-mist transition group-hover:text-bone">
          github.com/Gooichand <span aria-hidden className="transition group-hover:translate-x-1">↗</span>
        </span>
      </motion.a>
    </div>
  );
}
