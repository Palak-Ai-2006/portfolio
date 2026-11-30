import { Link, useParams } from 'react-router-dom';
import {
  findModule,
  modulesByKind,
  type ModuleClip,
  type ModuleKind,
} from '../content/modules';
import PageChrome from './PageChrome';

const KIND_LABEL: Record<ModuleKind, string> = {
  education: 'EDUCATION',
  research: 'RESEARCH',
  experience: 'EXPERIENCE',
  projects: 'PROJECTS',
  writing: 'WRITING',
};

const KIND_OVERVIEW: Record<ModuleKind, string> = {
  education: '/education',
  research: '/research',
  experience: '/experience',
  projects: '/projects',
  writing: '/writing',
};

export default function ModulePage() {
  const { slug = '' } = useParams();
  const mod = findModule(slug);

  if (!mod) {
    return (
      <PageChrome>
        <div className="mx-auto max-w-2xl py-24">
          <div className="mb-4 font-mono text-[11px] tracking-[0.3em] text-muted">
            404 · MODULE NOT FOUND
          </div>
          <h1 className="mb-6 font-display text-5xl font-black tracking-tight text-ink">
            Lost in the archive.
          </h1>
          <Link to="/" className="font-mono text-sm tracking-[0.2em] text-hud hover:underline">
            ← BACK TO HOME
          </Link>
        </div>
      </PageChrome>
    );
  }

  const siblings = modulesByKind(mod.kind).filter((m) => m.slug !== mod.slug);

  return (
    <PageChrome accent={mod.accent}>
      <article className="mx-auto max-w-3xl pb-24 pt-10 md:pt-16">
        {/* Breadcrumbs */}
        <div className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em]">
          <Link to="/" className="text-muted hover:text-ink">
            HOME
          </Link>
          <span className="text-muted">/</span>
          <Link
            to={KIND_OVERVIEW[mod.kind]}
            className="text-muted hover:text-ink"
          >
            {KIND_LABEL[mod.kind]}
          </Link>
          <span className="text-muted">/</span>
          <span style={{ color: mod.accent }}>{mod.slug.toUpperCase()}</span>
        </div>

        {/* Title block */}
        <div
          className="mb-8 border-l-2 pl-5"
          style={{ borderColor: mod.accent }}
        >
          <h1 className="mb-2 font-display text-4xl font-black leading-[0.95] tracking-tight text-ink md:text-6xl">
            {mod.title}
          </h1>
          {mod.subtitle && (
            <div className="font-mono text-[12px] uppercase tracking-[0.25em] text-ink/60">
              {mod.subtitle}
            </div>
          )}
        </div>

        {/* Hook */}
        <p className="mb-10 font-mono text-base leading-relaxed text-ink/90 md:text-lg">
          {mod.hook}
        </p>

        {/* Video — YouTube embed takes priority, then multi-clip list, then single local clip */}
        {mod.youtubeId ? (
          <div className="mb-10 overflow-hidden border border-ink/15">
            <iframe
              className="aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${mod.youtubeId}?rel=0`}
              title={mod.title}
              frameBorder={0}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : mod.clips && mod.clips.length > 0 ? (
          <ClipsSection clips={mod.clips} accent={mod.accent} />
        ) : mod.clip ? (
          <div className="mb-10">
            <ClipFrame
              clip={{ src: mod.clip, poster: mod.clipPoster }}
              accent={mod.accent}
              autoPlay
            />
          </div>
        ) : null}

        {/* Body paragraphs */}
        {mod.body && mod.body.length > 0 && (
          <div className="mb-10 space-y-4 font-mono text-[14px] leading-relaxed text-ink/85">
            {mod.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}

        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            {mod.bullets && mod.bullets.length > 0 && (
              <>
                <SubHead accent={mod.accent}>WHAT / WHY / RESULT</SubHead>
                <ul className="mt-3 space-y-2 font-mono text-[13.5px] leading-relaxed text-ink/85">
                  {mod.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="border-l-2 pl-3"
                      style={{ borderColor: mod.accent }}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* Image gallery slot */}
            {mod.images && mod.images.length > 0 && (
              <>
                <SubHead accent={mod.accent} className="mt-10">
                  GALLERY
                </SubHead>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {mod.images.map((img, i) => (
                    <figure key={i} className="border border-ink/15">
                      <img src={img.src} alt={img.caption ?? ''} className="w-full" />
                      {img.caption && (
                        <figcaption className="px-3 py-2 font-mono text-[11px] text-ink/60">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </>
            )}
          </div>

          <aside className="font-mono text-[12px] leading-relaxed text-ink/80">
            {mod.stack && (
              <div className="mb-6">
                <SubHead accent={mod.accent}>STACK</SubHead>
                <div className="mt-2">{mod.stack}</div>
              </div>
            )}

            {mod.meta && mod.meta.length > 0 && (
              <div className="mb-6">
                <SubHead accent={mod.accent}>DETAILS</SubHead>
                <dl className="mt-2 space-y-2">
                  {mod.meta.map((kv) => (
                    <div key={kv.k}>
                      <dt
                        className="text-[10px] tracking-[0.25em]"
                        style={{ color: mod.accent }}
                      >
                        {kv.k}
                      </dt>
                      <dd className="text-ink">{kv.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {mod.link && (
              <a
                href={mod.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border px-4 py-2 text-[11px] tracking-[0.25em]"
                style={{ borderColor: mod.accent, color: mod.accent }}
              >
                {mod.linkLabel ?? 'OPEN'} ↗
              </a>
            )}
          </aside>
        </div>

        {/* Siblings — jump to other modules in the same kind */}
        {siblings.length > 0 && (
          <div className="mt-16 border-t border-ink/10 pt-10">
            <SubHead accent={mod.accent}>MORE IN {KIND_LABEL[mod.kind]}</SubHead>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {siblings.map((s) => (
                <Link
                  key={s.slug}
                  to={`/module/${s.slug}`}
                  className="block border border-ink/15 p-4 transition hover:border-ink/40"
                >
                  <div className="font-display text-lg font-black tracking-tight text-ink">
                    {s.title}
                  </div>
                  {s.subtitle && (
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
                      {s.subtitle}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex items-center justify-between font-mono text-[11px] tracking-[0.3em]">
          <Link to="/" className="text-hud hover:underline">
            ← HOME
          </Link>
          <Link to={KIND_OVERVIEW[mod.kind]} className="text-hud hover:underline">
            ALL {KIND_LABEL[mod.kind]} →
          </Link>
        </div>
      </article>
    </PageChrome>
  );
}

function ClipsSection({
  clips,
  accent,
}: {
  clips: ModuleClip[];
  accent: string;
}) {
  const landscape = clips.filter((c) => c.aspect !== 'portrait');
  const portrait = clips.filter((c) => c.aspect === 'portrait');

  return (
    <div className="mb-10 space-y-4">
      {landscape.map((clip, i) => (
        <ClipFrame
          key={clip.src}
          clip={clip}
          accent={accent}
          autoPlay={i === 0}
        />
      ))}
      {portrait.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {portrait.map((clip, i) => (
            <ClipFrame
              key={clip.src}
              clip={clip}
              accent={accent}
              autoPlay={landscape.length === 0 && i === 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ClipFrame({
  clip,
  accent,
  autoPlay = false,
}: {
  clip: ModuleClip;
  accent: string;
  autoPlay?: boolean;
}) {
  const isPortrait = clip.aspect === 'portrait';
  return (
    <figure className="overflow-hidden border border-ink/15 bg-bg">
      {clip.label && (
        <figcaption
          className="border-b border-ink/10 px-3 py-2 font-mono text-[10px] tracking-[0.25em]"
          style={{ color: accent }}
        >
          {clip.label}
        </figcaption>
      )}
      <video
        className={
          isPortrait
            ? 'aspect-[9/16] max-h-[480px] w-full bg-bg object-contain'
            : 'aspect-video w-full bg-bg object-cover'
        }
        src={clip.src}
        autoPlay={autoPlay}
        controls
        muted
        loop
        playsInline
        preload={autoPlay ? 'auto' : 'metadata'}
        poster={clip.poster}
      />
    </figure>
  );
}

function SubHead({
  children,
  accent,
  className = '',
}: {
  children: React.ReactNode;
  accent: string;
  className?: string;
}) {
  return (
    <div
      className={`text-[11px] font-bold tracking-[0.3em] ${className}`}
      style={{ color: accent }}
    >
      {children}
    </div>
  );
}
