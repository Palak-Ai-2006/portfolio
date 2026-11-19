# Palak Chouhan — Portfolio

A scroll-driven portfolio site: fixed 3D humanoid (R3F + Three.js) behind a
MACACO-style scroll experience, framer-motion for the timing, Tailwind for the
look, React Router for the deep-link module pages.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS (cyber-blue HUD color system driven by CSS variables)
- Three.js + @react-three/fiber + @react-three/drei
- framer-motion (Lenis-backed smooth scroll)
- react-router-dom (SPA routes: `/projects`, `/experience`, `/research`,
  `/writing`, `/education`, `/module/:slug`)

## Local

```bash
npm install
npm run dev     # http://127.0.0.1:5173
npm run build   # production build → dist/
npm run preview # serve the built dist/ locally
```

## Content

- Scroll sections and 5 expertise modules live in
  [`src/content/sections.ts`](src/content/sections.ts).
- Per-module deep content (the `/module/:slug` pages) lives in
  [`src/content/modules.ts`](src/content/modules.ts). Each entry supports a
  YouTube embed (`youtubeId`), a local clip (`clip`), bullets, body paragraphs,
  stack line, sidebar `meta` rows, and a primary CTA link.

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
3. Vercel detects Vite automatically. The included `vercel.json` handles the
   SPA rewrite so client-side routes survive page refresh.
4. Click **Deploy**. Vercel runs `npm install` + `npm run build` and serves
   `dist/`. You get a `*.vercel.app` URL immediately.

### Environment

Nothing to configure — the site has no server-side secrets. Every clip and
image lives in `public/`, every piece of copy lives in `src/content/`.

## Housekeeping

Unused model backups (`public/models/humanoid.glb`,
`public/models/humanoid.rodin.glb.bak`, ~84 MB total) are gitignored. Only the
13 MB draco-compressed `humanoid.draco.glb` ships to production. You can delete
those `.bak` files from disk whenever you want.
