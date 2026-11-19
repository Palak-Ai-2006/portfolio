import { Link } from 'react-router-dom';
import { modulesByKind, type Module, type ModuleKind } from '../content/modules';
import PageChrome from './PageChrome';

const KIND_META: Record<
  ModuleKind,
  { label: string; blurb: string; accent: string }
> = {
  education: {
    label: 'EDUCATION',
    blurb: 'Degree, honors thesis, coursework.',
    accent: '#9ec1ff',
  },
  research: {
    label: 'RESEARCH',
    blurb: 'Active threads in robot perception and human-robot interaction.',
    accent: '#7fe9c8',
  },
  experience: {
    label: 'EXPERIENCE',
    blurb: 'Research internships, hackathon team wins, dining-hall shifts.',
    accent: '#ff7a9e',
  },
  projects: {
    label: 'PROJECTS',
    blurb:
      'Hackathon wins, a PLC factory line, lab robots, honors-option class builds.',
    accent: '#b185ff',
  },
  writing: {
    label: 'WRITING',
    blurb: 'Science fiction and comparative academic analysis.',
    accent: '#00e5ff',
  },
};

export default function OverviewPage({ kind }: { kind: ModuleKind }) {
  const meta = KIND_META[kind];
  const items = modulesByKind(kind);

  return (
    <PageChrome accent={meta.accent}>
      <div className="mx-auto max-w-5xl pb-24 pt-10 md:pt-16">
        {/* Header */}
        <div className="mb-10 flex items-end justify-between border-b border-ink/10 pb-6">
          <div>
            <div
              className="mb-3 font-mono text-[11px] tracking-[0.3em]"
              style={{ color: meta.accent }}
            >
              SECTION · {String(Object.keys(KIND_META).indexOf(kind) + 1).padStart(2, '0')}
            </div>
            <h1 className="font-display text-5xl font-black tracking-tight text-ink md:text-7xl">
              {meta.label}
            </h1>
            <p className="mt-3 max-w-2xl font-mono text-sm leading-relaxed text-ink/70">
              {meta.blurb}
            </p>
          </div>
          <div className="hidden font-mono text-[11px] tracking-[0.3em] text-muted md:block">
            {items.length} MODULE{items.length === 1 ? '' : 'S'}
          </div>
        </div>

        {/* Card grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((m) => (
            <ModuleCard key={m.slug} mod={m} accent={meta.accent} />
          ))}
        </div>

        <div className="mt-12 font-mono text-[11px] tracking-[0.3em]">
          <Link to="/" className="text-hud hover:underline">
            ← BACK TO HOME
          </Link>
        </div>
      </div>
    </PageChrome>
  );
}

function ModuleCard({ mod, accent }: { mod: Module; accent: string }) {
  return (
    <Link
      to={`/module/${mod.slug}`}
      className="group relative flex flex-col justify-between border border-ink/15 p-5 transition hover:border-ink/40"
      style={{ borderTop: `2px solid ${accent}` }}
    >
      <div>
        <div
          className="mb-2 font-mono text-[10px] tracking-[0.3em]"
          style={{ color: accent }}
        >
          {mod.slug.toUpperCase()}
        </div>
        <div className="mb-2 font-display text-xl font-black leading-tight tracking-tight text-ink">
          {mod.title}
        </div>
        {mod.subtitle && (
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
            {mod.subtitle}
          </div>
        )}
        <p className="font-mono text-[12.5px] leading-relaxed text-ink/80">
          {mod.hook}
        </p>
      </div>

      <div
        className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.3em] transition group-hover:translate-x-0.5"
        style={{ color: accent }}
      >
        OPEN MODULE ↗
      </div>
    </Link>
  );
}
