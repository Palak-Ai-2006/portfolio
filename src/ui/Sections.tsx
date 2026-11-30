import { useMemo, useState } from 'react';
import { motion, useTransform, useMotionTemplate } from 'framer-motion';
import { useScrollProgress } from '../state/useScrollState';
import CoreExpertise from './CoreExpertise';
import { contact } from '../content/sections';

/**
 * Page flow after Hero. Each section has an explicit scroll range so camera / HUD /
 * postprocessing in the scene can line up.
 *
 *   StatsBeat         150vh   HUD panels appear; camera holds on head zoom
 *   StatementSection  300vh   sticky content — robot arrives on LEFT and holds
 *   YellowIn          100vh   cyber-blue pixelated grid wipe — blocks pop on in waves
 *   VideoPlaceholder  300vh   particles converge → video holds → particles disperse
 *   YellowOut         100vh   cyber-blue pixelated grid wipe — blocks pop off in waves
 *   BlackScreen        50vh   pure black buffer before Expertise opens
 *   CoreExpertise     700vh   box → silhouette → title → arrive-and-hold per body part
 *   BlackTransition   100vh   END OF SIGNAL CHAIN
 *   FeaturedProjects  100vh   no robot
 *   ContactSection    100vh   no robot
 */
export default function Sections() {
  return (
    <div className="relative">
      <StatsBeat />
      <StatementSection />
      <YellowIn />
      <VideoPlaceholder />
      <YellowOut />
      <BlackScreen />
      <CoreExpertise />
      <BlackTransition />
      <FeaturedProjects />
      <ContactSection />
    </div>
  );
}

function StatsBeat() {
  return (
    <section
      id="stats"
      aria-hidden
      className="pointer-events-none relative h-[150vh] w-full"
    />
  );
}

function StatementSection() {
  const progress = useScrollProgress();
  // Text appears once the robot has settled in its ABOUT pose (~0.145) and clears
  // before YellowIn kicks in at 0.266.
  const textOpacity = useTransform(progress, [0.145, 0.170, 0.245, 0.260], [0, 1, 1, 0]);

  return (
    <section id="about" className="relative h-[300vh] w-full">
      <div className="sticky top-0 flex h-screen w-full items-center justify-end px-6 md:px-16">
        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-10 w-full max-w-xl space-y-5 border-l-2 border-hud bg-bg p-6 shadow-[0_0_40px_rgba(0,0,0,0.85)] md:mr-4 md:w-[46%] md:p-8"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-hud">
            <span className="h-px w-10 bg-hud" />
            <span>MISSION BRIEF · 001</span>
          </div>
          <h2 className="font-display text-4xl font-black leading-[0.95] tracking-tight text-ink md:text-5xl lg:text-6xl">
            I give <span className="text-hud">shape</span><br />
            to things that move,<br />
            see, and think.
          </h2>
          <p className="font-mono text-sm leading-relaxed text-ink/80 md:text-[15px]">
            I'm a CS student at Penn State in the Schreyer Honors College, working on
            vision-based human-robot interaction. This past summer at Miko in Mumbai, I
            built a 6-DoF wrist-tracking pipeline that turns human video into training
            data for vision-language-action models. My thesis now asks a harder question
            — not whether a robot can help, but when it should step in. The problem I
            care about is engineering that has never been pointed at the people who need
            it most.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * YellowIn — Pixelated Grid Wipe / Block Dissolve. A 32×18 grid of cyber-blue
 * blocks each pop ON at a pseudo-random staggered scroll delay, filling the
 * viewport with cyber blue in a scattered pixel-wipe pattern. Section is a
 * full viewport so the grid covers the whole screen while the wipe runs.
 */
function YellowIn() {
  return <GridWipe direction="in" start={0.266} end={0.315} />;
}

/** YellowOut — mirror of YellowIn. Each block pops OFF at a random stagger. */
function YellowOut() {
  return <GridWipe direction="out" start={0.460} end={0.509} />;
}

const GRID_COLS = 32;
const GRID_ROWS = 18;

function GridWipe({
  direction, start, end,
}: {
  direction: 'in' | 'out';
  start: number;
  end: number;
}) {
  const progress = useScrollProgress();
  // Random delays per cell, memoized so they're stable across renders.
  const delays = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < GRID_COLS * GRID_ROWS; i++) {
      arr.push(Math.random());
    }
    return arr;
  }, []);

  return (
    <section
      aria-hidden
      className="relative z-[50] h-screen w-full overflow-hidden"
      style={{
        backgroundColor: '#070709',
        display: 'grid',
        gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
        gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
        gap: 0,
      }}
    >
      {delays.map((d, i) => (
        <GridBlock
          key={i}
          delay={d}
          progress={progress}
          start={start}
          end={end}
          direction={direction}
        />
      ))}
    </section>
  );
}

function GridBlock({
  delay, progress, start, end, direction,
}: {
  delay: number;
  progress: ReturnType<typeof useScrollProgress>;
  start: number;
  end: number;
  direction: 'in' | 'out';
}) {
  const total = end - start;
  // Each block "snaps" over ~8% of the total scroll range — short pop so the
  // staggered wave reads clearly rather than cross-fading.
  const perBlock = total * 0.08;
  const blockStart = start + delay * (total - perBlock);
  const blockEnd = blockStart + perBlock;
  const from = direction === 'in' ? 0 : 1;
  const to = direction === 'in' ? 1 : 0;
  const op = useTransform(progress, [blockStart, blockEnd], [from, to]);
  return <motion.div style={{ opacity: op, backgroundColor: '#00e5ff' }} />;
}

/**
 * VideoPlaceholder — Colored pixels fly IN from scattered positions toward the
 * center, forming the video frame. Video sits for a long hold. On further scroll
 * the pixels fly OUT from the center back to their starting positions.
 *
 * 300vh section. Section occupies scroll 0.315–0.460; viewport is FULLY filled
 * by it over 0.315 – 0.412, so the reveal/hold/exit happens there.
 *
 *   0.315 – 0.345   Pixels fly in and converge toward the video rect
 *   0.345 – 0.415   Video FULLY visible — the long hold
 *   0.415 – 0.450   Video fades and pixels fly out
 */
const ME497_CLIPS = [
  {
    id: 'sorter',
    shortLabel: '01 / SORTER',
    caption: 'ME 497 · COLOR-SORTING CONVEYOR · 2026',
    src: '/videos/me497/sorting-conveyor.mp4',
    portrait: false,
  },
  {
    id: 'cobot',
    shortLabel: '02 / COBOT',
    caption: 'ME 497 · UR ROBOTIC ARM · 2026',
    src: '/videos/me497/robotic-arm.mp4',
    portrait: true,
  },
  {
    id: 'station',
    shortLabel: '03 / STATION',
    caption: 'ME 497 · CONVEYOR TESTBED · 2026',
    src: '/videos/me497/station-testbed.mp4',
    portrait: true,
  },
] as const;

function VideoPlaceholder() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeClip = ME497_CLIPS[activeIdx];

  const particles = useMemo(() => {
    const colors = ['#ff3344', '#2fd47a', '#3377ff', '#ff33aa', '#00e5ff', '#38d4d4'];
    const arr: Array<{
      farX: number; farY: number; nearX: number; nearY: number;
      color: string; size: number;
    }> = [];
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distX = 45 + Math.random() * 40;
      const distY = 30 + Math.random() * 30;
      arr.push({
        farX: 50 + Math.cos(angle) * distX,
        farY: 50 + Math.sin(angle) * distY,
        // Converge to roughly the video rect (~40–60% x, ~42–58% y)
        nearX: 40 + Math.random() * 20,
        nearY: 42 + Math.random() * 16,
        color: colors[i % colors.length],
        size: 4 + Math.floor(Math.random() * 5),
      });
    }
    return arr;
  }, []);

  const progress = useScrollProgress();
  // Video appears only AFTER the user has scrolled into the section and the
  // particles have converged. Fully visible 0.345 → 0.415 (long hold), then
  // fades back out before the pixels disperse.
  const videoOp = useTransform(progress, [0.340, 0.350, 0.410, 0.420], [0, 1, 1, 0]);
  const videoScale = useTransform(progress, [0.340, 0.350], [0.94, 1]);

  return (
    <section
      className="relative z-[50] h-[300vh] w-full"
      style={{ backgroundColor: '#00e5ff' }}
    >
      {/* Sticky viewport: pins the particles + video rect in the middle of the
          viewport while the 300vh section scrolls past. */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Vertical left-edge text */}
        <div className="vert-text absolute left-8 top-1/2 -translate-y-1/2 font-display text-5xl font-black tracking-tight text-bg opacity-70 md:text-7xl">
          ACTIONS&nbsp;·&nbsp;SPEAK&nbsp;LOUDER
        </div>

        {/* Colored particles — fly in, then fly out */}
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}

        {/* Video — fades in once particles converge, out before they disperse. */}
        <motion.div
          style={{ opacity: videoOp, scale: videoScale }}
          className="relative w-[84%] max-w-[820px] md:w-[64%]"
        >
          <div className="relative aspect-video w-full overflow-hidden border-2 border-bg bg-bg">
            <video
              key={activeClip.src}
              className={`absolute inset-0 h-full w-full ${
                activeClip.portrait ? 'object-contain' : 'object-cover'
              }`}
              src={activeClip.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            {/* Halftone fallback shown through transparent areas while the clip loads */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                backgroundColor: '#c2c2b8',
                backgroundImage:
                  'radial-gradient(#070709 42%, transparent 44%), radial-gradient(#070709 30%, transparent 32%)',
                backgroundSize: '5px 5px, 11px 11px',
                backgroundPosition: '0 0, 2px 2px',
                imageRendering: 'pixelated',
              }}
            />
            <div className="pointer-events-none absolute left-3 bottom-3 bg-bg/75 px-2 py-0.5 font-mono text-[9px] tracking-[0.3em] text-hud">
              {activeClip.caption}
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {ME497_CLIPS.map((c, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.22em] transition ${
                      active
                        ? 'border-bg bg-bg text-hud'
                        : 'border-bg/60 bg-transparent text-bg hover:bg-bg/15'
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[9px] tracking-[0.25em] text-bg/80">
              {activeIdx + 1} / {ME497_CLIPS.length} CLIPS
            </span>
          </div>
        </motion.div>

        <div className="absolute bottom-6 right-6 h-14 w-20 overflow-hidden border border-bg/40">
          <div
            className="h-full w-full"
            style={{
              backgroundColor: '#c2c2b8',
              backgroundImage: 'radial-gradient(#070709 40%, transparent 42%)',
              backgroundSize: '3px 3px',
            }}
          />
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
          <div className="mb-1 font-mono text-[10px] font-bold tracking-[0.3em] text-bg">SCROLL</div>
          <div className="relative mx-auto h-5 w-5 rotate-45 border-2 border-bg">
            <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-bg" />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A single colored pixel. Flies from `far` → `near` as scroll moves 0.315 → 0.345;
 * hidden while the video is visible 0.350 – 0.410; reappears and flies back out
 * 0.420 → 0.450. Each particle computes its own motion values from the shared
 * scroll.
 */
function Particle({
  farX, farY, nearX, nearY, color, size,
}: {
  farX: number; farY: number; nearX: number; nearY: number; color: string; size: number;
}) {
  const progress = useScrollProgress();
  // Pixels fly in 0.315 → 0.345 (converge), fade out 0.345 → 0.350 as the video
  // fades in. Hidden during the long video hold 0.350 – 0.410. Reappear 0.410 →
  // 0.420 as video fades out; fly back out 0.420 → 0.450.
  const x = useTransform(
    progress,
    [0.315, 0.345, 0.420, 0.450],
    [farX, nearX, nearX, farX],
  );
  const y = useTransform(
    progress,
    [0.315, 0.345, 0.420, 0.450],
    [farY, nearY, nearY, farY],
  );
  const op = useTransform(
    progress,
    [0.315, 0.330, 0.345, 0.350, 0.410, 0.420, 0.445, 0.450],
    [0, 1, 1, 0, 0, 1, 1, 0],
  );
  const left = useMotionTemplate`${x}%`;
  const top = useMotionTemplate`${y}%`;

  return (
    <motion.div
      className="pointer-events-none absolute"
      style={{
        left,
        top,
        width: size,
        height: size,
        backgroundColor: color,
        opacity: op,
      }}
    />
  );
}


/**
 * Plain black screen between the yellow out-wipe and the Core Expertise entry. Gives
 * breathing room so the Expertise box and robot silhouette can fade in cleanly.
 */
function BlackScreen() {
  return (
    <section
      aria-hidden
      className="relative z-[50] min-h-[50vh] w-full"
      style={{ backgroundColor: '#070709' }}
    />
  );
}

/**
 * Black full-screen transition BETWEEN Expertise and Projects/Contact. Canvas is
 * hidden here, so this is the first time the page shows no robot.
 */
function BlackTransition() {
  const progress = useScrollProgress();
  // Content hidden until scroll reaches the Black Transition range (0.83),
  // so it can't bleed up through the Expertise overlay while WRITING is still on.
  const contentOpacity = useTransform(progress, [0.83, 0.86], [0, 1]);

  return (
    <section
      aria-hidden
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-bg"
    >
      <div className="dot-grid absolute inset-0 opacity-40" />
      <div className="scanlines absolute inset-0 opacity-50" />
      <CornerBracket pos="tl" />
      <CornerBracket pos="tr" />
      <CornerBracket pos="bl" />
      <CornerBracket pos="br" />

      <motion.div style={{ opacity: contentOpacity }} className="relative text-center">
        <div className="mb-4 font-mono text-[11px] tracking-[0.3em] text-hud">
          SYSTEM OFFLINE&nbsp;//&nbsp;AWAITING_CONTACT
        </div>
        <div className="font-display text-5xl font-black tracking-tight text-ink md:text-7xl">
          END OF<br /><span className="text-hud">SIGNAL CHAIN.</span>
        </div>
        <div className="mt-6 font-mono text-[10px] tracking-[0.25em] text-muted">
          _{'{ time to talk }'}_
        </div>
      </motion.div>
    </section>
  );
}

function CornerBracket({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rot = { tl: 'rotate-0', tr: 'rotate-90', br: 'rotate-180', bl: '-rotate-90' }[pos];
  const anchor = {
    tl: 'top-8 left-8',
    tr: 'top-8 right-8',
    br: 'bottom-8 right-8',
    bl: 'bottom-8 left-8',
  }[pos];
  return (
    <svg
      className={`absolute h-4 w-4 ${rot} ${anchor} text-hud`}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 7 L1 1 L7 1" />
    </svg>
  );
}

function FeaturedProjects() {
  return (
    <section id="projects" className="relative min-h-screen w-full bg-bg px-6 py-24 md:px-16">
      <h2 className="mb-12 font-display text-5xl font-black tracking-tight text-hud md:text-7xl lg:text-8xl">
        FEATURED<br />MODULES
      </h2>
      <div className="mx-auto max-w-4xl border border-hud/30 p-6 md:p-8">
        <div className="mb-5 flex items-center justify-between font-mono text-[11px] tracking-[0.25em]">
          <span className="text-ink/70">Vision-Language Model · Robotics · Research</span>
          <span className="text-hud">ACTIVE</span>
        </div>
        <div className="relative mb-6 aspect-video overflow-hidden border border-ink/10 bg-gradient-to-br from-[#1a2a4a] to-[#0d1424]">
          <div className="absolute inset-x-0 top-0 h-1 bg-[repeating-linear-gradient(90deg,#cfe6ff_0_20px,transparent_20px_30px)] opacity-40" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(0, 229, 255,0.3) 1px, transparent 1px)',
              backgroundSize: '6px 6px',
              maskImage: 'linear-gradient(135deg, transparent 40%, black 100%)',
              WebkitMaskImage: 'linear-gradient(135deg, transparent 40%, black 100%)',
            }}
          />
          <div className="absolute left-5 bottom-5 font-mono text-[10px] tracking-[0.3em] text-[#cfe6ff]">
            MIKO ROBOTICS · 2026
          </div>
        </div>
        <h3 className="mb-3 font-display text-3xl font-black leading-[0.95] tracking-tight text-ink md:text-5xl">
          MIKO VLA<br />PIPELINE
        </h3>
        <p className="max-w-prose font-mono text-sm leading-relaxed text-ink/80">
          At Miko in Mumbai, I built a 6-DoF wrist-tracking pipeline that turns human
          video into training data for vision-language-action models. The core problem
          was planar pose ambiguity — a flat AprilTag viewed at a steep angle has two
          geometrically valid poses that look nearly identical in 2D — which I
          root-caused mathematically and fixed with a custom dual-solution PnP solver
          and a temporal tie-breaker. On real footage, the tracker hit 90.6% frame
          detection with zero unresolved ambiguity flips.
        </p>
        <a
          href="#contact"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-hud px-6 py-3 font-mono text-[11px] font-bold tracking-[0.3em] text-bg"
        >
          SEE THE MODULE ↗
        </a>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="relative flex min-h-screen w-full items-center bg-bg px-6 py-24 md:px-16">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-6 font-mono text-[11px] tracking-[0.3em] text-hud">
          COMMS CHANNEL · OPEN · LATENCY &lt; 48H
        </div>
        <h2 className="mb-10 font-display text-5xl font-black leading-[0.9] tracking-tight text-ink md:text-8xl">
          LET'S BUILD<br />
          <span className="text-hud">SOMETHING.</span>
        </h2>
        <div className="grid grid-cols-1 gap-6 border-y border-hud/30 py-6 md:grid-cols-2">
          <ChannelRow label="EMAIL" value={contact.email} href={`mailto:${contact.email}`} />
          <ChannelRow label="GITHUB" value={contact.github} href={contact.githubUrl} external />
          <ChannelRow label="LINKEDIN" value={contact.linkedin} href={contact.linkedinUrl} external />
          <ChannelRow label="RÉSUMÉ" value="UNIT-01.PDF ↗" href={contact.resume} external />
        </div>
        <div className="mt-12 flex justify-between font-mono text-[10px] tracking-[0.3em] text-muted">
          <span>END OF SIGNAL · HAVE A GOOD ONE</span>
          <span>UNIT-01 · 2026</span>
        </div>
      </div>
    </section>
  );
}

function ChannelRow({
  label,
  value,
  href,
  external = false,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group flex items-center justify-between font-mono text-sm tracking-wide text-hud transition hover:translate-x-1"
    >
      <span className="text-[10px] tracking-[0.3em] text-muted">{label}</span>
      <span>{value}</span>
    </a>
  );
}
