import { useEffect, useState } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useScrollProgress } from '../state/useScrollState';
import { sections, type Section } from '../content/sections';

/**
 * Core Expertise — Macaco layout.
 *
 * Expertise spacer lives at scroll 0.533 – 0.872 (700vh in doc flow). Robot
 * behind is safely visible while the spacer fills the viewport — roughly
 * 0.533 – 0.825.
 *
 * Camera arrives at each body part and HOLDS; the label appears ONLY during
 * that hold window so there is no mid-movement label swap. Each label sits for
 * ~0.030 of scroll (≈60vh at 700vh spacer) — plenty of time to read and tap.
 *
 * Scroll flow (whole page 0..1):
 *   0.533 – 0.555   ENTRY — bounding box fades in
 *   0.555 – 0.600   "CORE EXPERTISE" title shown (camera on OVER)
 *   0.600 – 0.610   Camera transitions OVER → EDU (no label)
 *   0.610 – 0.640   HOLD on head.          EDUCATION    label visible & tappable
 *   0.640 – 0.650   Camera transitions EDU → RES (no label)
 *   0.650 – 0.680   HOLD on chest.         RESEARCH     label visible & tappable
 *   0.680 – 0.690   Camera transitions RES → EXP (no label)
 *   0.690 – 0.720   HOLD on right hand.    EXPERIENCE   label visible & tappable
 *   0.720 – 0.730   Camera transitions EXP → PROJ (no label)
 *   0.730 – 0.760   HOLD on left waist.    PROJECTS     label visible & tappable
 *   0.760 – 0.770   Camera transitions PROJ → WRIT (no label)
 *   0.770 – 0.800   HOLD on left shoulder. WRITING      label visible & tappable
 *   0.800 – 0.825   Overlay fades out → BlackTransition becomes visible
 *
 * Range format: [fadeIn-start, full-start, full-end, fadeOut-end]
 */
const RANGES: Record<Section['key'], [number, number, number, number]> = {
  education:  [0.610, 0.615, 0.638, 0.642],
  research:   [0.650, 0.655, 0.678, 0.682],
  experience: [0.690, 0.695, 0.718, 0.722],
  projects:   [0.730, 0.735, 0.758, 0.762],
  writing:    [0.770, 0.775, 0.798, 0.802],
};

const PLACEMENT: Record<
  Section['key'],
  {
    pin: { x: string; y: string };
    labelOffset: { x: number; y: number };
    hoverSide: 'left' | 'right';
  }
> = {
  education:  { pin: { x: '50%', y: '32%' }, labelOffset: { x: 24, y: 20 },  hoverSide: 'right' },
  research:   { pin: { x: '50%', y: '52%' }, labelOffset: { x: 24, y: 20 },  hoverSide: 'right' },
  experience: { pin: { x: '58%', y: '55%' }, labelOffset: { x: 24, y: 20 },  hoverSide: 'left'  },
  projects:   { pin: { x: '52%', y: '50%' }, labelOffset: { x: -24, y: 20 }, hoverSide: 'right' },
  writing:    { pin: { x: '52%', y: '38%' }, labelOffset: { x: -24, y: 20 }, hoverSide: 'right' },
};

export default function CoreExpertise() {
  const progress = useScrollProgress();
  const [opened, setOpened] = useState<Section | null>(null);
  const [hovered, setHovered] = useState<Section['key'] | null>(null);

  // Overlay covers the active Expertise window and clears before BlackTransition
  // scrolls fully into view at 0.872.
  const layerOpacity = useTransform(progress, [0.528, 0.555, 0.810, 0.825], [0, 1, 1, 0]);
  // Bounding box draws in first — before anything else.
  const boxOpacity = useTransform(progress, [0.525, 0.555], [0, 1]);
  // Title fades in after the box and clears BEFORE the camera leaves OVER (0.600).
  const titleOpacity = useTransform(progress, [0.555, 0.567, 0.590, 0.600], [0, 1, 1, 0]);

  const [activeKey, setActiveKey] = useState<Section['key']>('education');
  useEffect(() => {
    const unsub = progress.on('change', (p) => {
      for (const s of sections) {
        const [a, , , d] = RANGES[s.key];
        if (p >= a && p < d) {
          setActiveKey(s.key);
          return;
        }
      }
    });
    return unsub;
  }, [progress]);

  return (
    <>
      {/* 700vh scroll spacer: enough room that the camera can ARRIVE at each body
          part, HOLD still while its label is up (so the user can read + tap), then
          glide to the next one — no mid-transition label swaps. */}
      <section id="expertise" aria-hidden className="pointer-events-none h-[700vh] w-full" />

      <motion.section
        aria-label="Core expertise"
        style={{ opacity: layerOpacity }}
        className="pointer-events-none fixed inset-0 z-[25]"
      >
        {/* Yellow bounding-box frame — fades in BEFORE the robot silhouette */}
        <motion.div
          style={{ opacity: boxOpacity }}
          className="absolute inset-12 border border-hud/70 md:inset-16"
        />

        {/* Top-left corner mark */}
        <motion.svg
          style={{ opacity: boxOpacity }}
          className="absolute left-16 top-16 h-8 w-8 md:left-20 md:top-20"
          viewBox="0 0 28 28"
          fill="none"
        >
          <path d="M2 14 L2 2 L14 2 L14 6 L6 6 L6 14 Z" fill="#ececec" />
        </motion.svg>

        {/* "CORE EXPERTISE" title */}
        <motion.div
          style={{ opacity: titleOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="font-display text-[8vw] font-black tracking-tight text-hud text-shadow-ink md:text-[7vw]">
            CORE&nbsp;EXPERTISE
          </span>
        </motion.div>

        {/* Vertical right-edge text */}
        <motion.div
          style={{ opacity: boxOpacity }}
          className="vert-text absolute right-8 top-1/2 -translate-y-1/2 font-mono text-[10px] text-hud/70 md:right-12"
        >
          initialize_core_analysis
        </motion.div>

        {/* system_ready bottom-left */}
        <motion.div
          style={{ opacity: boxOpacity }}
          className="absolute bottom-16 left-16 font-mono text-[10px] tracking-[0.25em] text-ink md:left-20"
        >
          system_ready
        </motion.div>

        {/* Mini-preview bottom-right */}
        <motion.div
          style={{ opacity: boxOpacity }}
          className="absolute bottom-16 right-16 md:right-20"
        >
          <MiniPreview />
        </motion.div>

        {/* Pin+label per body part — one visible at a time. pointer-events gated by
            layerOpacity so this container stops swallowing clicks over sections below
            (Featured, Contact) once the overlay has faded out. */}
        <motion.div
          className="absolute inset-0"
          style={{
            pointerEvents: useTransform(layerOpacity, (v) => (v > 0.05 ? 'auto' : 'none')),
          }}
        >
          {sections.map((s) => (
            <PinnedLabel
              key={s.key}
              section={s}
              active={activeKey === s.key}
              hovered={hovered === s.key}
              onHoverChange={(h) => setHovered(h ? s.key : null)}
              onOpen={() => setOpened(s)}
            />
          ))}
        </motion.div>

        {opened && <OpenedPanel section={opened} onClose={() => setOpened(null)} />}
      </motion.section>
    </>
  );
}

function PinnedLabel({
  section,
  active,
  hovered,
  onHoverChange,
  onOpen,
}: {
  section: Section;
  active: boolean;
  hovered: boolean;
  onHoverChange: (h: boolean) => void;
  onOpen: () => void;
}) {
  const progress = useScrollProgress();
  const place = PLACEMENT[section.key];
  const accent = section.accent;
  const op: MotionValue<number> = useTransform(progress, RANGES[section.key], [0, 1, 1, 0]);

  return (
    <motion.div
      aria-hidden={!active}
      style={{
        left: place.pin.x,
        top: place.pin.y,
        opacity: op,
        pointerEvents: active ? 'auto' : 'none',
      }}
      className="absolute"
    >
      {/* Pin dot at the body-part anchor */}
      <span
        className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: accent,
          boxShadow: `0 0 0 3px rgba(255,255,255,0.1), 0 0 10px ${accent}`,
        }}
      />

      {/* N INTERACT + NAME box — single CLICK opens the module page */}
      <div
        className="absolute flex flex-col gap-0.5 font-mono font-black uppercase"
        style={{
          left: place.labelOffset.x,
          top: place.labelOffset.y,
        }}
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
      >
        <div className="flex items-stretch gap-0.5">
          <span
            className="px-2 py-1 text-[10px] tracking-[0.15em] text-bg"
            style={{ background: accent }}
          >
            {section.n}
          </span>
          <span
            className="px-2 py-1 text-[10px] tracking-[0.15em] text-bg"
            style={{ background: accent }}
          >
            INTERACT
          </span>
        </div>
        <button
          onClick={onOpen}
          className="font-display text-xl font-black tracking-tight text-bg px-3 py-1.5 text-left transition hover:scale-[1.02] md:text-2xl"
          style={{ background: accent, cursor: 'pointer' }}
        >
          {section.title}
        </button>

        {/* Hover-only summary with dashed connector — forced solid black bg */}
        {hovered && (
          <div
            className="absolute top-0 w-72 p-4 text-left font-mono text-[12px] font-normal normal-case leading-relaxed text-ink"
            style={{
              borderLeft: `2px solid ${accent}`,
              backgroundColor: '#070709',
              boxShadow:
                '0 0 50px rgba(0,0,0,0.95), 0 4px 20px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(7,7,9,1)',
              [place.hoverSide === 'left' ? 'right' : 'left']: 'calc(100% + 28px)',
            }}
          >
            <div
              className="absolute top-3 h-px w-6"
              style={{
                [place.hoverSide === 'left' ? 'right' : 'left']: '-28px',
                borderTop: `1px dashed ${accent}`,
              }}
            />
            {section.summary}
            <div className="mt-3 text-[10px] tracking-[0.25em]" style={{ color: accent }}>
              ▸ CLICK TO OPEN
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function MiniPreview() {
  return (
    <div className="relative h-16 w-24 overflow-hidden border border-ink/30 bg-bg-2">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '3px 3px',
        }}
      />
      <span className="absolute left-1.5 top-1 font-mono text-[8px] tracking-[0.2em] text-ink/50">
        MAP_01
      </span>
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 border border-hud bg-hud/30" />
    </div>
  );
}

function OpenedPanel({ section, onClose }: { section: Section; onClose: () => void }) {
  return (
    <div
      className="pointer-events-auto fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-bg/90 py-10 backdrop-blur-sm md:py-16"
      onClick={onClose}
    >
      <div
        className="relative w-[92%] max-w-3xl border bg-bg-2 p-6 md:p-10"
        style={{ borderColor: section.accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em]">
          <span className="text-muted">MODULE</span>
          <span className="h-px flex-1 bg-hud/30" />
          <span style={{ color: section.accent }}>0{section.n}</span>
        </div>
        <h3
          className="mb-5 inline-block px-3 py-1 font-display text-3xl font-black tracking-tight text-bg md:text-5xl"
          style={{ background: section.accent }}
        >
          {section.title}
        </h3>
        <p className="mb-6 font-mono text-sm leading-relaxed text-ink/85">{section.summary}</p>

        <DetailsBlock section={section} />

        <button
          onClick={onClose}
          className="mt-8 border border-hud px-4 py-2 font-mono text-xs tracking-[0.25em] text-hud hover:bg-hud hover:text-bg"
        >
          CLOSE ↩
        </button>
      </div>
    </div>
  );
}

function DetailsBlock({ section }: { section: Section }) {
  const d = section.details;
  const accent = section.accent;

  if (d.kind === 'education') {
    return (
      <div className="space-y-5 font-mono text-[13px] leading-relaxed text-ink/85">
        <KeyRow k="DEGREE" v={d.degree} accent={accent} />
        <KeyRow k="SCHOOL" v={d.school} accent={accent} />
        <KeyRow k="HONORS" v={d.honorsProgram} accent={accent} />
        <KeyRow k="GRAD" v={d.expectedGrad} accent={accent} />
        <SubHeading accent={accent}>HONORS THESIS</SubHeading>
        <p className="text-ink">{d.thesis.title}</p>
        <p className="text-ink/70">{d.thesis.description}</p>
        <SubHeading accent={accent}>COURSEWORK</SubHeading>
        <ul className="space-y-2">
          {d.coursework.map((c) => (
            <li key={c.code} className="border-l-2 pl-3" style={{ borderColor: accent }}>
              <div className="text-ink">
                <span style={{ color: accent }}>{c.code}</span> · {c.name}
              </div>
              {c.note && <div className="text-ink/60">{c.note}</div>}
            </li>
          ))}
        </ul>
        <OpenFullPage to="/module/education" accent={accent} />
      </div>
    );
  }

  if (d.kind === 'research') {
    return (
      <div className="space-y-6 font-mono text-[13px] leading-relaxed text-ink/85">
        {d.items.map((item) => (
          <Link
            key={item.slug}
            to={`/module/${item.slug}`}
            className="block border-l-2 pl-4 transition hover:bg-ink/5"
            style={{ borderColor: accent }}
          >
            <div className="mb-1 flex items-center gap-2 text-ink">
              {item.title}
              <span className="text-[10px] tracking-[0.2em]" style={{ color: accent }}>
                ↗
              </span>
            </div>
            <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-ink/60">
              {item.role ? `${item.role} · ` : ''}
              {item.lab} · {item.dates}
            </div>
            <ul className="list-disc space-y-1 pl-5 text-ink/80">
              {item.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <div
              className="mt-2 text-[10px] tracking-[0.25em]"
              style={{ color: accent }}
            >
              OPEN FULL PAGE →
            </div>
          </Link>
        ))}
      </div>
    );
  }

  if (d.kind === 'experience') {
    return (
      <div className="space-y-5 font-mono text-[13px] leading-relaxed text-ink/85">
        {d.roles.map((r) => (
          <Link
            key={r.slug}
            to={`/module/${r.slug}`}
            className="block border-l-2 pl-4 transition hover:bg-ink/5"
            style={{ borderColor: accent }}
          >
            <div className="mb-1 flex items-center gap-2 text-ink">
              <span>
                {r.title} · <span style={{ color: accent }}>{r.org}</span>
              </span>
              <span className="text-[10px] tracking-[0.2em]" style={{ color: accent }}>
                ↗
              </span>
            </div>
            <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-ink/60">
              {r.location ? `${r.location} · ` : ''}
              {r.dates}
            </div>
            <ul className="list-disc space-y-1 pl-5 text-ink/80">
              {r.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            {r.stack && (
              <div className="mt-2 text-[11px] text-ink/50">STACK · {r.stack}</div>
            )}
            <div
              className="mt-2 text-[10px] tracking-[0.25em]"
              style={{ color: accent }}
            >
              OPEN FULL PAGE →
            </div>
          </Link>
        ))}
      </div>
    );
  }

  if (d.kind === 'projects') {
    return (
      <div className="space-y-6 font-mono text-[13px] leading-relaxed text-ink/85">
        {d.items.map((p) => (
          <Link
            key={p.slug}
            to={`/module/${p.slug}`}
            className="block border-l-2 pl-4 transition hover:bg-ink/5"
            style={{ borderColor: accent }}
          >
            <div className="mb-1 flex items-center gap-2 text-ink">
              {p.title}
              <span className="text-[10px] tracking-[0.2em]" style={{ color: accent }}>
                ↗
              </span>
            </div>
            <div className="mb-2 text-ink/70">{p.hook}</div>
            <ul className="list-disc space-y-1 pl-5 text-ink/80">
              {p.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <div className="mt-2 text-[11px] text-ink/50">STACK · {p.stack}</div>
            <div
              className="mt-2 text-[10px] tracking-[0.25em]"
              style={{ color: accent }}
            >
              OPEN FULL PAGE →
            </div>
          </Link>
        ))}
      </div>
    );
  }

  if (d.kind === 'writing') {
    return (
      <div className="space-y-5 font-mono text-[13px] leading-relaxed text-ink/85">
        {d.items.map((w) => (
          <Link
            key={w.slug}
            to={`/module/${w.slug}`}
            className="block border-l-2 pl-4 transition hover:bg-ink/5"
            style={{ borderColor: accent }}
          >
            <div className="mb-1 flex items-center gap-2 text-ink">
              {w.title}
              <span className="text-[10px] tracking-[0.2em]" style={{ color: accent }}>
                ↗
              </span>
            </div>
            <div className="mb-1 text-[11px] uppercase tracking-[0.2em] text-ink/60">
              {w.type}
              {w.forWhom ? ` · ${w.forWhom}` : ''}
            </div>
            <p className="text-ink/80">{w.hook}</p>
            <div
              className="mt-2 text-[10px] tracking-[0.25em]"
              style={{ color: accent }}
            >
              OPEN FULL PAGE →
            </div>
          </Link>
        ))}
      </div>
    );
  }

  return null;
}

function OpenFullPage({ to, accent }: { to: string; accent: string }) {
  return (
    <Link
      to={to}
      className="mt-4 inline-flex items-center gap-2 border px-4 py-2 text-[11px] tracking-[0.25em]"
      style={{ borderColor: accent, color: accent }}
    >
      OPEN FULL PAGE ↗
    </Link>
  );
}

function KeyRow({ k, v, accent }: { k: string; v: string; accent: string }) {
  return (
    <div className="flex gap-4">
      <span
        className="w-20 shrink-0 text-[11px] tracking-[0.2em]"
        style={{ color: accent }}
      >
        {k}
      </span>
      <span className="text-ink">{v}</span>
    </div>
  );
}

function SubHeading({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <div
      className="pt-2 text-[11px] font-bold tracking-[0.3em]"
      style={{ color: accent }}
    >
      {children}
    </div>
  );
}
