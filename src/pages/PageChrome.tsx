import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

/**
 * Shared chrome for the non-home pages (overview + module detail). Keeps the
 * dark bg, dot-grid, scanlines, and a top nav strip with brand + back-to-home.
 * The accent color is passed through so a module detail can glow in its own
 * section color.
 */
export default function PageChrome({
  children,
  accent = '#00e5ff',
}: {
  children: ReactNode;
  accent?: string;
}) {
  return (
    <div className="relative min-h-screen w-full bg-bg text-ink">
      <div className="dot-grid fixed inset-0 z-0" />
      <div className="scanlines pointer-events-none fixed inset-0 z-20" />

      <TopNav accent={accent} />

      <main className="relative z-30 px-6 pt-20 md:px-16">{children}</main>

      <footer className="relative z-30 border-t border-ink/10 px-6 py-6 font-mono text-[10px] tracking-[0.3em] text-muted md:px-16">
        <div className="flex justify-between">
          <span>END OF SIGNAL · HAVE A GOOD ONE</span>
          <span>UNIT-01 · 2026</span>
        </div>
      </footer>
    </div>
  );
}

function TopNav({ accent }: { accent: string }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-ink/10 bg-bg/80 px-6 py-3 font-mono text-[11px] tracking-[0.25em] backdrop-blur md:px-16">
      <Link to="/" className="flex items-center gap-2">
        <span style={{ color: accent }}>PALAK</span>
        <span className="text-muted">// UNIT-01</span>
      </Link>
      <div className="hidden items-center gap-5 md:flex">
        <NavLink to="/projects">PROJECTS</NavLink>
        <NavLink to="/experience">EXPERIENCE</NavLink>
        <NavLink to="/research">RESEARCH</NavLink>
        <NavLink to="/writing">WRITING</NavLink>
        <NavLink to="/education">EDUCATION</NavLink>
        <Link to="/#contact" className="text-hud hover:underline">
          CONTACT ↗
        </Link>
      </div>
      <Link to="/" className="text-hud hover:underline md:hidden">
        ← HOME
      </Link>
    </nav>
  );
}

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-ink/70 hover:text-ink">
      {children}
    </Link>
  );
}
