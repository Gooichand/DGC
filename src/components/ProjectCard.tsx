import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.article
      className="h-full"
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={4} className="group h-full rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative flex h-full min-h-[25rem] flex-col justify-end overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]">
              <ProjectArt project={project} />
            </div>
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              {project.own ? (
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="text-[9px] font-bold tracking-[0.22em] text-crimson-2 sm:text-[10px] sm:tracking-[0.3em]">SERIES</span>
                  <span className="text-[9px] font-bold tracking-[0.22em] text-bone/80 sm:text-[10px] sm:tracking-[0.3em]">ORIGINAL</span>
                </span>
              ) : (
                <span />
              )}
              <span className="rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-bone">{project.year}</span>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-mist">{project.genre}</p>
              <motion.h3 layoutId={`title-${project.id}`} className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.9] tracking-wide text-bone">
                {project.title}
              </motion.h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/80">{project.logline}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((t) => (
                  <span key={t} className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition group-hover:bg-white">▶ View Project</span>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
                  >
                    Live ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
