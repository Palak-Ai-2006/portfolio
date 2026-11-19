import { motion, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useScrollProgress } from '../state/useScrollState';

/**
 * First panel — the Macaco-style hero.
 *
 * The 3D robot is rendered in the fixed canvas BEHIND this UI (z below the canvas
 * for the wordmark layer, z above for the typography/scroll CTA). Scroll drives the
 * camera from dim side-profile → full-body reveal.
 */
export default function Hero() {
  const progress = useScrollProgress();

  // Big wordmark: visible through Hero (0.01 – 0.08). Clears before the camera
  // zooms to the robot's head for Stats so it never overlaps the HUD panels.
  const wordmarkOpacity = useTransform(progress, [0.004, 0.016, 0.038, 0.048], [0, 1, 1, 0]);
  // Intro name block (visible only in the first beat)
  const introOpacity = useTransform(progress, [0, 0.02, 0.04], [1, 1, 0]);
  const introX = useTransform(progress, [0, 0.04], ['0%', '-10%']);

  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-end pb-24 md:pb-32">
      {/* ===== Top navigation — jumps to overview pages ===== */}
      <nav className="absolute left-1/2 top-16 z-30 flex -translate-x-1/2 items-center gap-4 border border-hud/40 bg-bg/70 px-4 py-2 font-mono text-[10px] tracking-[0.3em] backdrop-blur md:top-20 md:gap-6 md:text-[11px]">
        <Link to="/projects" className="text-ink/80 transition hover:text-hud">
          PROJECTS
        </Link>
        <span className="text-muted">·</span>
        <Link to="/experience" className="text-ink/80 transition hover:text-hud">
          EXPERIENCE
        </Link>
        <span className="text-muted">·</span>
        <Link to="/research" className="hidden text-ink/80 transition hover:text-hud sm:inline">
          RESEARCH
        </Link>
        <span className="hidden text-muted sm:inline">·</span>
        <Link to="/writing" className="hidden text-ink/80 transition hover:text-hud sm:inline">
          WRITING
        </Link>
        <span className="hidden text-muted sm:inline">·</span>
        <a href="#contact" className="text-hud transition hover:underline">
          CONTACT
        </a>
      </nav>

      {/* ===== Big wordmark layer BEHIND the robot — sits on top of the hero section ===== */}
      <motion.div
        aria-hidden
        style={{ opacity: wordmarkOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative w-full text-center">
          <div className="caution-stripes absolute left-0 right-0 top-[34%] h-20 opacity-50" />
          <div className="relative flex flex-col items-center leading-none">
            <span className="font-display text-[14vw] font-black tracking-tight wordmark-outline">
              PALAK
            </span>
            <span className="font-display text-[14vw] font-black tracking-tight text-ink text-shadow-ink">
              CHOUHAN
            </span>
          </div>
        </div>
      </motion.div>

      {/* ===== Intro name block — visible during the first beat, drifts off-screen ===== */}
      <motion.div
        style={{ opacity: introOpacity, x: introX }}
        className="absolute left-8 top-[42%] z-10 md:left-16"
      >
        <div className="mb-4 font-mono text-[11px] tracking-[0.3em] text-muted">
          CS · ROBOTICS · WRITING
        </div>
        <h1 className="font-display font-black leading-[0.9] tracking-tight text-ink text-shadow-ink text-5xl md:text-7xl">
          PALAK<br />
          <span className="text-hud">·</span> CHOUHAN
        </h1>
        <div className="mt-4 font-mono text-xs text-muted md:text-sm">
          {'{ building things that move, see, and think }'}
        </div>
      </motion.div>

      {/* ===== Vertical rotated side text ===== */}
      <div className="vert-text absolute left-4 top-1/2 z-15 -translate-y-1/2 font-mono text-[10px] text-muted md:left-8">
        SYSTEMS&nbsp;ON&nbsp;&nbsp;//&nbsp;&nbsp;_BOOT_COMPLETE_
      </div>
      <div className="vert-text absolute right-4 top-1/2 z-15 -translate-y-1/2 font-mono text-[10px] text-muted md:right-8">
        READY&nbsp;TO&nbsp;BUILD&nbsp;&nbsp;//&nbsp;&nbsp;(SOMETHING_INTERESTING?)
      </div>

      {/* ===== SCROLL CTA ===== */}
      <a
        href="#statement"
        className="group relative z-20 inline-flex items-center gap-3 border border-hud bg-hud/10 px-5 py-2 font-mono text-xs tracking-[0.25em] text-hud transition hover:bg-hud hover:text-bg"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="transition group-hover:translate-y-0.5">↓</span>
      </a>
    </section>
  );
}
