import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { Particles } from './fx';
import { SeriesMark } from './Poster';
import Contact from './Contact';

export default function FinalCTA({ onPlay }: { onPlay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.5em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(16px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden px-4 py-24 sm:py-28">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_20%,rgba(229,19,43,0.16),transparent_70%)]" />
      <Particles count={28} />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="text-center">
          <motion.p className="mb-5 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            The Next Episode
          </motion.p>
          <motion.h2
            className="font-display leading-[0.86] text-bone"
            style={{ fontSize: 'clamp(2.8rem, 10vw, 8rem)', letterSpacing: spacing, filter: blur, opacity }}
          >
            TO BE CONTINUED…
          </motion.h2>
          <p className="mt-4 text-xs font-semibold tracking-[0.36em] text-mist">
            {profile.displayName.toUpperCase()} · {profile.role.toUpperCase()}
          </p>
        </div>

        <div className="mt-14">
          <Contact />
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-mist">
          <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="hover:text-bone">
            ↺ BACK TO TOP
          </button>
          <button type="button" onClick={onPlay} className="hover:text-bone">
            ▶ PLAY INTRO
          </button>
        </div>

        <footer className="mt-16 border-t border-white/10 pt-6 text-center">
          <div className="mb-2 text-base">
            <SeriesMark />
          </div>
          <p className="text-[11px] leading-relaxed text-mist">
            © {new Date().getFullYear()} {profile.displayName}. A personal, streaming-inspired portfolio — not affiliated with any streaming service.
          </p>
        </footer>
      </div>
    </section>
  );
}
