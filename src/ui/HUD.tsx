import { useEffect, useRef, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { useScrollProgress } from '../state/useScrollState';
import { liveStats } from '../content/sections';

/**
 * Always-on chrome (top/bottom bars, corner brackets) + scroll-gated SYSTEM
 * INITIALIZATION panels that fade in during the hero (0.12–0.30) and fade out.
 */
export default function HUD() {
  const progress = useScrollProgress();
  const [uptime, setUptime] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [neuralSync, setNeuralSync] = useState(96.4);
  const [coreTemp, setCoreTemp] = useState(36.4);

  useEffect(() => {
    const start = Date.now();
    const tick = setInterval(() => setUptime(Math.floor((Date.now() - start) / 1000)), 1000);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.round((window.scrollY / h) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // Slowly drift the aesthetic numbers
    const drift = setInterval(() => {
      setNeuralSync((v) => Math.max(94.0, Math.min(99.4, v + (Math.random() - 0.5) * 0.8)));
      setCoreTemp((v) => Math.max(35.6, Math.min(37.3, v + (Math.random() - 0.5) * 0.08)));
    }, 1600);
    return () => {
      clearInterval(tick);
      clearInterval(drift);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const uptimeStr = `${String(Math.floor(uptime / 60)).padStart(2, '0')}:${String(uptime % 60).padStart(2, '0')}`;

  // Panels live for the whole Stats scroll range (0.087–0.174). Fade in as the
  // camera reaches the head zoom; fade out just before the About camera move begins.
  const panelOpacity = useTransform(progress, [0.055, 0.070, 0.112, 0.121], [0, 1, 1, 0]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 font-mono text-[11px] tracking-widest text-hud">
      {/* ===== Always-on top bar ===== */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <span className="font-display text-[14px] font-black tracking-[0.15em]">PALAK</span>
          <span className="text-muted">//</span>
          <span className="text-muted">UNIT-01</span>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <span className="text-muted">SYS</span>
          <span>ONLINE</span>
          <span className="text-muted">·</span>
          <span>{uptimeStr}</span>
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          <a href="#contact" className="border border-hud/40 px-2 py-1 hover:bg-hud/10">LOCK</a>
        </div>
      </div>

      {/* ===== Corner brackets ===== */}
      <CornerBracket className="top-10 left-4 md:left-8" corner="tl" />
      <CornerBracket className="top-10 right-4 md:right-8" corner="tr" />
      <CornerBracket className="bottom-8 left-4 md:left-8" corner="bl" />
      <CornerBracket className="bottom-8 right-4 md:right-8" corner="br" />

      {/* ===== Scroll-gated SYSTEM INITIALIZATION panels ===== */}
      <motion.div style={{ opacity: panelOpacity }} className="absolute inset-0">
        {/* Top-left: subsystem readouts */}
        <div className="absolute left-4 top-16 w-[260px] md:left-8 md:top-20">
          <div className="mb-3 flex items-center gap-3 text-hud">
            <span>SYSTEM INITIALIZATION</span>
            <span className="text-muted">&gt;&gt;</span>
            <span className="font-bold">COMPLETE</span>
            <div className="h-px flex-1 bg-hud/40" />
          </div>
          {[
            ['POWER CORE', 'ONLINE'],
            ['PYTORCH', 'LOADED'],
            ['ROS2', 'HUMBLE'],
            ['APRILTAG', 'LOCKED'],
            ['ARMOR SYSTEMS', 'NOMINAL'],
            ['OPENCV', 'READY'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-[10px] leading-6">
              <span className="text-muted">{k}</span>
              <span className="text-hud">&gt;&gt; {v}</span>
            </div>
          ))}
        </div>

        {/* Top-right: NEURAL SYNC + waveform */}
        <div className="absolute right-4 top-16 w-[220px] md:right-8 md:top-20">
          <div className="border border-hud/40 p-3">
            <div className="text-[10px] text-muted">NEURAL SYNC</div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="font-display text-2xl font-black text-hud tabular-nums">
                {neuralSync.toFixed(1)}%
              </span>
            </div>
            <Waveform />
            <div className="mt-2 flex justify-between text-[9px]">
              <span className="text-muted">SIGNAL QUALITY</span>
              <span>&gt;&gt; EXCELLENT</span>
            </div>
          </div>
        </div>

        {/* Center-right: UNIT identifier */}
        <div className="absolute right-4 top-[47%] hidden w-[200px] text-right md:right-8 md:block">
          <div className="text-hud">UNIT // PALAK-01</div>
          <div className="mt-1 text-[10px] text-muted">スキャン中</div>
          <div className="mt-3 text-[10px] text-muted">CLASS: PERCEPTION ENGINEER</div>
          <div className="mt-1 text-[10px]"><span className="text-muted">STATUS:</span> <span className="text-hud">ACTIVE</span></div>
        </div>

        {/* Bottom-left: POWER OUTPUT + CORE TEMP */}
        <div className="absolute bottom-16 left-4 w-[220px] md:left-8 md:bottom-20">
          <div className="mb-2 text-[10px] text-muted">POWER OUTPUT</div>
          <PowerBars />
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-xl font-black text-hud tabular-nums">99%</span>
            <span className="text-[9px] text-muted">STABLE / OK</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[10px] text-muted">CORE TEMP</span>
            <span className="font-display text-base font-black text-hud tabular-nums">
              {coreTemp.toFixed(1)}°C
            </span>
          </div>
          <div className="text-[9px] text-muted">OPTIMAL</div>
        </div>

        {/* Bottom-right: DIAGNOSTICS */}
        <div className="absolute bottom-16 right-4 w-[240px] md:right-8 md:bottom-20">
          <div className="mb-2 text-[10px] text-muted">DIAGNOSTICS</div>
          {[
            ['MOBILITY', 99],
            ['REACTORS', 100],
            ['SENSORS', 97],
            ['COMMS', 100],
            ['BALANCE', 95],
          ].map(([k, v]) => (
            <DiagBar key={k as string} name={k as string} value={v as number} />
          ))}
        </div>
      </motion.div>

      {/* ===== Always-on bottom bar: scan % + live stats ===== */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <span className="text-muted">SCAN</span>
          <span>{String(scrollPct).padStart(3, '0')}%</span>
          <span className="text-muted">·</span>
          <span className="text-muted">スキャン中</span>
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <div>
            <span className="text-muted">{liveStats.currentlyLabel}</span>&nbsp;·&nbsp;
            <span className="text-ink">{liveStats.currentlyValue}</span>
          </div>
          <div>
            <span className="text-muted">{liveStats.readingLabel}</span>&nbsp;·&nbsp;
            <span className="text-ink">{liveStats.readingValue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CornerBracket({ className, corner }: { className: string; corner: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rot = { tl: 'rotate-0', tr: 'rotate-90', br: 'rotate-180', bl: '-rotate-90' }[corner];
  return (
    <svg
      className={`absolute h-3.5 w-3.5 ${rot} ${className}`}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 7 L1 1 L7 1" />
    </svg>
  );
}

/** Live-animated NEURAL SYNC waveform. Points drift on a timer. */
function Waveform() {
  const [phase, setPhase] = useState(0);
  const idRef = useRef<number>();
  useEffect(() => {
    const loop = () => {
      setPhase((p) => (p + 0.05) % (Math.PI * 2));
      idRef.current = requestAnimationFrame(loop);
    };
    idRef.current = requestAnimationFrame(loop);
    return () => { if (idRef.current) cancelAnimationFrame(idRef.current); };
  }, []);
  const pts = Array.from({ length: 28 }, (_, i) => {
    const x = (i / 27) * 100;
    const y = 10 + Math.sin(phase + i * 0.5) * 4 + Math.sin(phase * 1.7 + i * 0.3) * 2;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 100 20" className="h-6 w-full" preserveAspectRatio="none">
      <polyline fill="none" stroke="currentColor" strokeWidth="0.8" points={pts} />
    </svg>
  );
}

/** POWER OUTPUT bar chart — vertical bars with slight jitter. */
function PowerBars() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((v) => v + 1), 400);
    return () => clearInterval(id);
  }, []);
  const bars = 16;
  return (
    <div className="flex h-10 items-end gap-[2px]">
      {Array.from({ length: bars }).map((_, i) => {
        const base = 60 + Math.sin(i * 0.9 + tick * 0.4) * 25 + Math.random() * 10;
        return <div key={i} style={{ height: `${Math.min(100, base)}%` }} className="flex-1 bg-hud" />;
      })}
    </div>
  );
}

function DiagBar({ name, value }: { name: string; value: number }) {
  return (
    <div className="mb-1 flex items-center gap-2 text-[10px]">
      <span className="w-20 text-muted">{name}</span>
      <div className="flex-1 border border-hud/30">
        <div className="h-1.5 bg-hud" style={{ width: `${value}%` }} />
      </div>
      <span className="w-10 text-right tabular-nums text-hud">{value}%</span>
    </div>
  );
}
