# Robotics Lab Portfolio — Build Handoff

Nov 18, 2026 · @Palak

## Vision

A visitor lands on what looks like a photograph of a robotics lab, lit softly by a warm desk lamp and the cool glow of a monitor. In the center of the frame, a sleek humanoid robot (XPeng Iron silhouette: white articulated panels, dark undersuit, visor face) stands at ease on the shop floor. The lab is explorable: the camera orbits around the robot on drag, and clickable stations draw the visitor closer to a workbench with a monitor and CPU, a Pepper robot in the corner, an oscilloscope, a wall-mounted PLC panel, and a notebook on the desk.

Hovering any part of the robot (head, chest LED, hands, visor, back) reveals a small tooltip; clicking opens a side panel that slides over the dimmed lab with the matching content. For visitors who would rather not hunt, the lab monitor is a full navigation hub: click it and a terminal-style interface opens with every section listed as files. On mobile, the lab collapses to a hero image and the monitor interface becomes the whole site.

The guiding feeling is that you walked into Palak's lab and the robot she built is the index to her work.

## Scene composition

The scene is a mid-sized robotics lab: concrete floor with a shop mat, acoustic panels and pegboard on the back wall, workbench along the right wall, shelving along the left wall, a window with cool daylight behind the robot. Default camera framing is a three-quarter view from eye height, standing about 2.5 meters from the robot.

**Robot placement.** Dead center, feet on the mat, facing the camera. The chest LED pulses gently every 3 seconds as a liveness cue. Soft-key light from the desk lamp above frame-left; cool rim light from the monitor and window behind.

**Hotspot inventory.**

| ID | Hotspot | Where it sits in the scene | Content it opens |
| --- | --- | --- | --- |
| h1 | Robot head | Robot center, top | About + education |
| h2 | Robot chest LED | Robot center, mid-torso | Experience + internships |
| h3 | Robot right hand | Robot right side | Personal projects |
| h4 | Robot left hand | Robot left side | Research (Miko VLA, thesis) |
| h5 | Robot visor | Robot face | Interests, writing, humanities |
| h6 | Robot back / shoulder | Robot back (visible when orbited) | Resume, contact, socials |
| l1 | Monitor + CPU on workbench | Right-side desk | Full site nav (terminal hub) |
| l2 | Pepper robot | Left-rear corner on a short pedestal | Thesis deep-dive (intervention timing) |
| l3 | Oscilloscope + soldering station | Workbench, far right | EE 210 + hardware work |
| l4 | PLC panel | Back wall, mounted | IE 497 PLC labs |
| l5 | Notebook on desk | Workbench, near monitor | Writing (sci-fi essays, reviews) |

Total: 6 robot parts + 5 lab objects = 11 hotspots at launch. Room for more later (whiteboard, coffee mug, sticky notes) without redesigning.

## Interaction spec

**Hover a hotspot.** Target glows softly (a warm outline or a subtle rim-light pulse, \~0.3s ease-in). A small tooltip card appears near the cursor with the section name only, no body ("Projects"). Cursor becomes a pointer.

**Click a hotspot.** Side panel slides in from the right over \~0.4s, occupying \~40% of the viewport width (full-screen on mobile). The lab scene dims to \~50% brightness but stays visible behind the panel. Panel has a close × in the top-right, prev/next arrows to cycle through sibling sections, and keyboard focus trapped inside while open.

**Monitor click (lab object l1).** Opens the terminal hub instead of a side panel: a full-screen overlay styled as a VS Code / Linux desktop. Left sidebar lists every section as files (`about/`, `education/`, `experience/`, `research/`, `projects/`, `writing/`, `contact/`). Clicking any file opens the same content panels the robot hotspots open. A terminal strip at the bottom shows a blinking cursor and a status line ("palak@lab:\~$ currently working on VLA data pipeline").

**Camera movement.**

- Default: drag to orbit the camera around the robot on a fixed-radius sphere. Vertical drag is clamped to ±15° so visitors can't flip the scene.
- Scroll wheel / pinch: gentle dolly in/out within tight limits.
- Clicking a distant lab object (Pepper, PLC panel) triggers a cinematic camera flight (\~1.2s eased) to a close-up station for that object, then opens the side panel. A small ← Back to lab control appears top-left to return.

**Keyboard shortcuts.**

- `1`–`6`: jump to robot parts h1–h6
- `M`: open the monitor terminal hub
- `Esc`: close whatever is open; return to the lab
- `←` / `→`: cycle siblings when a panel is open
- `?`: show the shortcuts overlay

**Mobile (<768px).** The orbit scene becomes a static hero image with the robot centered, tapping it opens the monitor hub view as a full-screen sheet. All hotspots are reachable through the hub. No camera drag on touch devices by default; a "tap to explore" hint on first load.

**Loading states.** A dark lab silhouette with a slow light sweep while the GLB and panorama load. Progress is shown only as a subtle bottom bar; no percentages. First paint target: under 2 seconds on a mid-range laptop.

## Tech stack

**Runtime:** Vite + React 18 + TypeScript. Static deploy to Vercel or Netlify. No backend.

**3D:** Three.js via `@react-three/fiber`. The scene is the 360° panorama pasted inside a large sphere (inverted normals), plus a single humanoid GLB in the center, plus small invisible meshes at hotspot positions for raycast hit targets. Lighting comes from `@react-three/drei`'s `<Environment>` with an HDRI, no direct lights needed.

**Post-processing:** `@react-three/postprocessing` with `Bloom`, `SSAO`, `Vignette`, and `ToneMapping (ACESFilmic)`. This is the stack that kills the cartoon look.

**Camera & controls:** `@react-three/drei` `<OrbitControls>` with azimuth free, polar clamped ±15°, dolly min/max set tight. Camera flights to stations use `@react-three/drei`'s `<CameraControls>` or a custom `useFrame` ease on a tween library (TWEEN.js is fine).

**UI layer (not inside the canvas):** React components overlaid on top of the canvas for panels, the monitor terminal hub, tooltips, and the loading screen. `framer-motion` handles panel slide-in and dim overlay. `zustand` for global state: active panel, hover target, camera target station.

**Styling:** Tailwind CSS. Dark theme by default; the lab color palette is warm amber + cool cyan on near-black.

**File structure.**

```
/public
  /models/humanoid.glb
  /panoramas/lab-equirect.hdr   // or .jpg at 4k
  /hdris/lab-env.hdr
  /renders/station-*.jpg        // optional close-ups
/src
  /scene
    LabScene.tsx                // the R3F <Canvas> and all 3D
    Panorama.tsx                // sphere + equirect texture
    Robot.tsx                   // GLB + hotspot meshes
    Hotspot.tsx                 // raycast target + hover glow
    Stations.tsx                // camera-flight presets
    Postprocessing.tsx
  /ui
    Panel.tsx                   // the slide-in side panel
    MonitorHub.tsx              // the full-screen terminal
    Tooltip.tsx
    LoadingScreen.tsx
    ShortcutsOverlay.tsx
  /content
    sections.ts                 // single source of truth: id → { title, body, siblings }
  /state
    useAppStore.ts              // zustand
  App.tsx
  main.tsx
```

**Why this stack.** React Three Fiber lets Claude Code write the 3D scene as JSX, which is far easier to reason about than imperative Three.js. Drei and postprocessing give photoreal lighting with \~5 lines of config. Zustand keeps state out of prop-drilling across the canvas / UI boundary. Framer Motion covers every animation that is not the camera. Everything on this list is maintained, well-documented, and known to Claude Code.

## Asset manifest

Four assets decide whether the site looks photoreal or cartoonish. Palak sources them before handing the brief to Claude Code and drops them in `/public/` as named below.

### 1. Humanoid robot GLB (`/public/models/humanoid.glb`)

**Spec:** GLB or GLTF, PBR materials (baseColor + metallicRoughness + normal maps minimum), rigged optional, under \~10 MB and under \~60k triangles for web. T-pose or neutral standing pose. Commercial-use license (CC0, CC-BY, or paid royalty-free).

**Primary source — Sketchfab.** Search terms to try, in this order:

1. `xpeng iron humanoid robot`
2. `humanoid robot white panels rigged`
3. `figure 01 humanoid robot` (or `optimus tesla`, `atlas boston dynamics`, `unitree h1`, `agility digit`)
4. `service humanoid robot pbr`

Filters to enable: `Downloadable`, `Formats: glTF`, `Animated` optional, `License: CC-BY or free`. Sort by `Relevance` then `Likes`. Open the model preview and check: does it have visible articulated joints at shoulders/elbows/knees? Does metal read as metal and plastic as plastic (good roughness maps)? Skip anything that looks like a cartoon mascot or a low-poly game asset.

**Backup source — Meshy.ai (text-to-3D).** If Sketchfab has nothing close to the XPeng Iron silhouette:

> Sleek humanoid robot in the style of XPeng Iron. Matte white articulated panels covering the torso, arms, and legs, with visible mechanical joint seams at shoulders, elbows, knees, and hips. Dark grey undersuit fabric showing through at the neck, midsection, and joint gaps. Slim athletic proportions, roughly 1.75 meters tall. Smooth visor-style face with no visible eyes, slightly reflective dark surface. Small blue LED on chest. Standing in a neutral upright pose with arms at sides. Clean product-shot aesthetic, PBR materials, subsurface detailing, photorealistic. Game-ready, under 60k triangles.

Export as GLB with textures embedded.

**Backup source — Spline.** Import a base humanoid from Spline's library, adjust proportions and materials to match the brief above, export as GLB. Good if Palak wants to tweak the look herself.

### 1b. Actual robot asset and shading (what Claude Code builds against)

The robot GLB at `/public/models/humanoid.glb` is a **bare white mesh, no textures, no baked color**. It was produced by this pipeline: (1) Meshy text-to-image generated a front-view concept PNG of the XPeng Iron style humanoid, (2) that PNG was fed to Hunyuan3D-2 on Hugging Face Spaces, (3) the Space returned geometry only. Rather than pay for a texture pass, the look is built in Three.js with PBR materials and small overlay primitives. This is deliberate — the XPeng Iron aesthetic is essentially monochrome white with dark accents, which Three.js can render cleanly with HDRI reflections alone.

**Material assignments.**

- **Main body:** a single `MeshStandardMaterial` applied to the whole mesh. Parameters: `color: '#ececec'`, `roughness: 0.35`, `metalness: 0.1`, `envMapIntensity: 1.0`. The HDRI environment (from milestone 3) provides the reflections that sell it as a real material.
- **Visor overlay:** a small ellipsoid or flat disc mesh placed at the face position, parented to the robot root. Material: `color: '#0a0a0a'`, `roughness: 0.08`, `metalness: 0.4`, `envMapIntensity: 1.5`. The low roughness + environment reflection gives it the glossy dark-glass look from the reference image.
- **Chest LED:** a small sphere (\~0.015 m radius) placed at chest position. Material: `MeshBasicMaterial` with `color: '#3b82f6'` and `emissive: '#3b82f6'`, `emissiveIntensity: 2.0`. Bloom post-processing will make it glow softly. Pulse `emissiveIntensity` between 1.5 and 2.5 on a 3-second sine wave as the liveness cue.
- **Undersuit (optional):** if Palak wants the darker grey undersuit visible at the joints (as in the reference image), skip it for v1 — the pure-white robot still reads as the XPeng Iron silhouette, and adding grey requires either a texture or splitting the mesh by region in Blender.

**Hotspot overlay meshes on the robot.** Because the mesh has no named submeshes, hotspots cannot be raycast directly against "the head" or "the right hand." Instead, place small invisible sphere meshes (`transparent: true, opacity: 0`) at each hotspot's world position, parented to the robot root, with a slight scale increase on hover. These are the raycast targets. Positions to tune in `sections.ts`:

```ts
hotspots: {
  h1_head:        { position: [ 0.00, 1.65, 0.12], radius: 0.18 },
  h2_chest_led:   { position: [ 0.00, 1.30, 0.18], radius: 0.10 },
  h3_right_hand:  { position: [ 0.35, 0.80, 0.05], radius: 0.12 },
  h4_left_hand:   { position: [-0.35, 0.80, 0.05], radius: 0.12 },
  h5_visor:       { position: [ 0.00, 1.65, 0.22], radius: 0.10 },
  h6_back:        { position: [ 0.00, 1.30,-0.18], radius: 0.14 },
}
```

These coordinates assume the GLB is scaled so the robot is roughly 1.75 m tall with feet at y=0. If the imported GLB is at a different scale, scale the whole robot group to match before placing the hotspots — do not re-tune every coordinate.

**Hover glow on the robot itself.** When a hotspot is hovered, add an emissive tint to the main body material in the region near the hotspot. Easiest implementation: a subtle `Outline` effect from `@react-three/postprocessing` applied to the whole robot mesh, with `edgeStrength` modulated by hover state. More targeted implementation (nice-to-have): a radial gradient mask on the body material that brightens around the hotspot position.

**What to skip.** Do not attempt to generate a texture pass for the robot in v1. Do not try to retexture the Hunyuan mesh with a paid service. Do not split the mesh into sub-regions in Blender. The flat-white shading with HDRI reflections and emissive accents is the final look — get that right and the robot carries the whole scene.

### 2a. Final panorama and robot placement (what Claude Code builds against)

**Final panorama asset.** Generated with **Cinevva's free Skybox Generator** using the 348-character tight prompt. Output: 8K equirectangular JPG. Before shipping, downsize to **4096×2048** JPG at \~85% quality (or convert to WebP for \~30% smaller files) and save as `/public/panoramas/lab-equirect.jpg`. The 8K source stays in the repo under `/public/panoramas/_source/` as archive. No HDR, cubemap, or depth map is needed; environment lighting for the robot comes from a separate Poly Haven HDRI at `/public/hdris/lab-env.hdr`.

**Scene content delivered by the panorama.** Central workbench with an industrial robot arm and three monitors (becomes hotspot `l1`), warm amber under-light on the workbench, shelving on the left with components and tools, secondary workbench on the right with equipment, a window into another lab area on the far right, clean concrete floor. The panorama does *not* contain a Pepper robot or a PLC panel — those were in the original brief but can be added later as separate 3D meshes positioned in the scene if desired. For v1, drop the Pepper (`l2`) and PLC (`l4`) hotspots or repurpose them to other objects already in the panorama (e.g., the tool shelf on the left, the secondary workbench on the right).

**Robot placement in the final panorama.** Position the humanoid GLB **in front of the central workbench** with the industrial robot arm, facing the camera, standing on the gray floor. Default camera faces this composition dead-on. This creates a strong hero shot: humanoid in foreground, industrial arm and multi-monitor workstation framing it from behind, which also puts the `l1` monitor hotspot directly behind/beside the humanoid — a natural eye-line from the hero asset to the primary secondary CTA. Suggested transform: `position: [0, 0, 1.2]` (1.2 m forward of panorama center), `rotation: [0, 0, 0]` (facing camera). Tune against the panorama after loading.

### 2. Lab 360° panorama (`/public/panoramas/lab-equirect.jpg`)

**Spec:** Equirectangular projection, 4096×2048 minimum, JPG or HDR. The horizontal center of the image is where the camera faces by default, so **leave the center floor empty** — that is where the robot GLB slots in.

**Primary source — Skybox AI by Blockade Labs** (built for 360° panoramas, outputs equirectangular directly). Prompt:

> Modern robotics research lab interior, 360 panorama, photorealistic. Workbench along the right wall with a computer monitor, CPU tower, mechanical keyboard, oscilloscope, and soldering station. Pegboard with hand tools and cable organizers on the back wall. Tall shelving along the left wall holding electronics components, parts bins, and a few hardcover technical books. A Pepper humanoid robot standing on a short white pedestal in the left-rear corner. Industrial PLC control panel mounted on the back wall with status LEDs. Concrete floor with a large gray rubber shop mat in the center — keep the center floor empty, no objects. Large window at the back with soft cool daylight pouring in. Warm amber desk lamp glow mixing with the cool window light and monitor glow. Cinematic lighting, shallow ambient haze, 8k, octane render, architectural photography.

Style preset: `Photoreal` or `Realistic`. If Skybox AI offers a depth / HDR export, take it — it will carry better into Three.js.

**Backup source — Midjourney.** Midjourney does not natively output equirectangular, so this is a weaker backup, but the prompt:

> Photorealistic robotics research lab interior, equirectangular 360 panorama projection, seamless horizontal wrap. Workbench right side, pegboard back wall, tall electronics shelving left side, Pepper humanoid robot on pedestal in left corner, PLC panel on back wall, empty center floor, large window with cool daylight, warm desk lamp, cinematic lighting, octane render, 8k --ar 2:1 --v 6 --style raw

Expect to regenerate several times and stitch / clone-stamp the seam in Photoshop or Krita.

**Nuclear option — Blender.** Build a rough lab in Blender (assets from BlenderKit, Poly Haven, or Kitbash3D), add an equirectangular camera, render at 4096×2048 with Cycles. Full control over lighting and composition. 1–2 days of work for a strong result.

### 3. HDRI environment lighting (`/public/hdris/lab-env.hdr`)

**Spec:** 2k or 4k `.hdr` file. This is what makes the robot's metal reflect something believable instead of looking plastic. Separate from the panorama — the panorama is what the visitor sees; the HDRI is what the robot's surface reflects.

**Source — Poly Haven** (free, CC0). Search terms:

- `studio small` (clean studio lighting with neutral reflections)
- `industrial workshop` (warm, industrial, reads as a workspace)
- `garage` (similar vibe)
- `modern interior` (soft, mixed light)

Recommended starting points: `studio_small_09`, `industrial_workshop_foundry_02`, `small_empty_room_3`. Download the 2k `.hdr` version.

Alternatively, if Skybox AI exported an HDR panorama, that same file can double as the HDRI.

### 4. Optional close-up renders (`/public/renders/station-*.jpg`)

Only needed if Palak wants the camera flights to land on crisp close-ups instead of zooming into the panorama (which will get blurry up close). Skip for v1; add later.

**Midjourney prompts, one per station:**

- *Monitor station:* `Close-up of a vintage-modern CRT-style computer monitor on a cluttered electronics workbench, terminal interface glowing green on screen, mechanical keyboard with warm amber backlight, soldering iron and components scattered nearby, photorealistic, cinematic lighting, shallow depth of field --ar 16:9 --v 6 --style raw`
- *Pepper robot station:* `Close-up of a Pepper humanoid robot (SoftBank) standing on a small white pedestal in a robotics lab corner, soft rim light, shallow depth of field, photorealistic --ar 16:9 --v 6 --style raw`
- *Oscilloscope station:* `Close-up of a modern digital oscilloscope displaying a waveform on a cluttered electronics workbench, probes and cables, soldering iron, warm task lighting, photorealistic, shallow depth of field --ar 16:9 --v 6 --style raw`
- *PLC panel station:* `Industrial PLC control panel mounted on a lab wall, Siemens Simatic style, cable channels, status LEDs glowing green and amber, warm overhead light, photorealistic --ar 16:9 --v 6 --style raw`
- *Notebook station:* `Open leather-bound notebook on a wooden desk with handwritten engineering notes, circuit diagrams, and sketches of humanoid robots, warm desk lamp light, shallow depth of field, photorealistic --ar 16:9 --v 6 --style raw`

## Content map

These are the panels each hotspot opens. All content lives in `src/content/sections.ts` as a single typed object so Palak can edit without touching the 3D code. Blanks are for Palak to fill in; the structure is the brief Claude Code builds against.

### h1 — Robot head: About + education

- One-paragraph bio (student, robotics/CV/AI focus, what drives the work)
- Current institution and program
- Any honors programs (Schreyer application)
- Relevant coursework highlight reel (CMPSC 461, EE 210, IE/ME 497)
- A small photo (optional)

### h2 — Robot chest LED: Experience

- Research internship under Simit — role, dates, one-line description of the lab's focus
- Any prior internships / TA work / lab assistant roles
- Shown as a vertical timeline (newest on top)
- A "download resume (PDF)" button at the bottom

### h3 — Robot right hand: Personal projects

- Grid of project cards, 2 per row on desktop
- Each card: name, one-sentence pitch, stack chips, link to GitHub / demo / writeup
- Hackathon projects from the Hackathon project folder
- Side builds and experiments
- Order by recency; pin a top 2 as featured

### h4 — Robot left hand: Research

- **Miko VLA pipeline** — the research internship project. Short description of the human-video to VLA training-data pipeline, status, what she contributed.
- **Thesis: intervention timing with Pepper** — research question, approach, current progress.
- **CMPSC 461 honors project** — formal vs learned tokenizer comparison with LearnLib. Link to writeup when done.
- Any papers or posters as they exist.
- Linked from here: the Pepper hotspot (l2) and the notebook hotspot (l5) for deeper dives.

### h5 — Robot visor: Interests + writing

- The humanities side: science fiction essays, article reviews.
- A short list of pieces with title + 1-line hook, each clicking into the full essay in the same side panel.
- Reading list / influences (optional).
- What she thinks about outside work: the things that make her the kind of engineer she is.

### h6 — Robot back / shoulder: Contact

- Email, GitHub, LinkedIn, Twitter/X, Scholar if any
- Resume PDF download
- A one-line "best way to reach me" note
- Small, utilitarian — this is the business-card hotspot

### l1 — Monitor + CPU: Terminal navigation hub

Not a content panel — a full navigation surface. Left sidebar lists every section as a file tree:

```
~/palak/
  about/
  education/
  experience/
  research/
    miko-vla/
    thesis-intervention-timing/
    cmpsc461-honors/
  projects/
  coursework/
    ee210-tone-control/
    ie497-plc-labs/
  writing/
  contact/
```

Clicking any node opens the matching side panel (same panels the robot hotspots open; the extra leaves here get their own panels). A terminal strip at the bottom shows `palak@lab:~$` + a rotating status line pulled from a simple array in `sections.ts`.

**Interaction upgrade chosen for v1: Level 2 — in-scene monitor.** The monitor hotspot is NOT a bare click-to-open-full-screen trigger. Instead:

1. Position a small flat plane in 3D space at the exact location of the central workbench's main monitor in the panorama. Align its corners precisely with the panorama's monitor pixels from the default camera angle (tune in `LabScene.tsx` by eye).
2. Texture that plane with a live HTML/CSS element using `@react-three/drei`'s `<Html transform occlude>` component. The HTML renders a mini terminal: `palak@lab:~$` prompt, a blinking cursor, and a rotating status line pulled from an array in `sections.ts`. This makes the panorama's monitor appear *actually on and running*, not a dead image.
3. On hover of the monitor region: subtle outline glow around the screen plane, cursor becomes a pointer, tooltip reads "Open terminal".
4. On click: camera flies toward the monitor over \~0.8s (short dolly-in, not a full teleport) while the in-scene terminal content fades out and the full-screen `MonitorHub.tsx` overlay fades in on top. The transition should feel like "sitting down at the computer."
5. On close (Esc or ×): reverse — full-screen overlay fades out, camera pulls back to default orbit position, in-scene terminal content fades back in.

Why this over Level 1: the in-scene live monitor is the single highest-impact detail on the whole site. Visitors see the monitor is "on" before they know anything is clickable, which teaches them the scene is interactive without a tutorial. Budget this as its own mini-milestone between milestones 5 and 6.

### l2 — Pepper robot: Thesis deep-dive

Longer-form panel just for the intervention-timing thesis. Problem statement, approach, early results, references. This is where a visitor who cares about her research actually gets the goods.

### l3 — Oscilloscope: EE 210 + hardware

- EE 210 final project: tone-control / karaoke audio circuit — short writeup with schematic, photos, what she learned
- Any other hardware projects (soldering builds, breadboards, PCB designs)
- Photos > words here

### l4 — PLC panel: IE 497 PLC labs

- IE/ME 497 multi-part PLC ladder logic labs in CODESYS, tested in ProtoTwin
- Sorting station lab + punch station lab
- Short writeups per lab; GIFs of ProtoTwin simulations if she can capture them

### l5 — Notebook: Writing

- Science fiction essays (full text or links)
- Article reviews / analyses
- Reading notes if she wants
- This is where her humanities voice lives; styled more editorially than the technical panels

## Build sequence

Ten milestones. Claude Code should finish each before starting the next, and should stop and show Palak after each milestone that renders something visible (3, 5, 6, 8). Do not skip milestone 3 — that is the one that prevents the cartoon look.

**1. Scaffold.** `npm create vite@latest` with the React + TS template. Install `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `zustand`, `framer-motion`, `tailwindcss`. Configure Tailwind. Set up the `/src` directory per the file structure in Tech stack. Create an empty `sections.ts` with the hotspot ids as keys.

**2. Static scene.** `LabScene.tsx` with an R3F `<Canvas>`. Load `/public/panoramas/lab-equirect.jpg` onto a large inverted sphere (radius \~50). Load `/public/models/humanoid.glb` with `useGLTF` and place at origin. Add `<OrbitControls>` with azimuth free, polar clamped `[π/2 - 0.26, π/2 + 0.26]` (that is ±15°), minDistance 2, maxDistance 5. *Acceptance:* visitor can drag to orbit around the robot, the lab is visible in the background. Apply the material setup from section 1b (Actual robot asset and shading) to the GLB in this milestone, and parent the invisible hotspot overlay meshes to the robot group so milestone 4 can raycast against them.

**3. Lighting + post-processing (the anti-cartoon milestone).** Add `<Environment files="/hdris/lab-env.hdr" />` from `@react-three/drei`. Add an `<EffectComposer>` with `Bloom` (intensity 0.5, luminanceThreshold 0.8), `SSAO` (default settings), `Vignette` (offset 0.3, darkness 0.6), and set the canvas's `gl.toneMapping = THREE.ACESFilmicToneMapping`. Set `gl.outputColorSpace = THREE.SRGBColorSpace`. *Acceptance:* the robot's metal panels show believable reflections; shadows pool under its feet; the scene no longer looks "flat / plasticky." If it still does, compare screenshots side-by-side with the Risks section.

**4. Hotspots.** `Hotspot.tsx` component: a small invisible mesh at a given 3D position, with hover state driving a soft glow on a nearby `<Outline>` or emissive plane. Use `@react-three/drei`'s `<Html>` to render a React tooltip positioned in screen space when hovered. Place 6 hotspots on the robot (positions picked by hand, written in `sections.ts` as `position: [x, y, z]`) and 5 on the lab objects. *Acceptance:* hover any hotspot → glow + tooltip. Click → `useAppStore` sets `activePanel: <id>`.

**5. Side panel.** `Panel.tsx` outside the canvas, driven by `useAppStore.activePanel`. Animates in from the right with Framer Motion. Renders the content from `sections.ts[activePanel]`. Prev/next arrows cycle between siblings. Close × and `Esc` close it. Dim overlay on the canvas (CSS filter: brightness(0.5)). *Acceptance:* clicking each robot hotspot opens the matching panel with its content.

**6. Monitor terminal hub.** `MonitorHub.tsx` full-screen overlay styled as a VS Code / Linux desktop. File-tree sidebar built from `sections.ts`. Clicking a file dispatches the same `setActivePanel`. Terminal strip at the bottom renders a rotating status line. `M` keyboard shortcut toggles it. *Acceptance:* clicking the monitor hotspot (`l1`) opens this surface; every section is reachable from here.

**7. Camera flights to stations.** Add station camera presets for the Pepper (`l2`) and PLC (`l4`) hotspots in `Stations.tsx`. On click of those hotspots, tween the camera position + target over 1.2s with an ease curve before opening the panel. Add a ← Back to lab control that returns the camera to the default orbit position. *Acceptance:* clicking Pepper flies the camera to the left-rear corner, feels cinematic.

**8. Mobile layout.** At `< 768px`: hide the canvas drag controls, render the panorama + robot as a static centered image, open the MonitorHub as a full-screen sheet on first interaction. Side panels become full-screen sheets. Test on a real phone, not just dev tools. *Acceptance:* site is navigable and looks good on an iPhone-size viewport.

**9. Polish.** `LoadingScreen.tsx` with a dark lab silhouette + slow light sweep during initial GLB/panorama load. `ShortcutsOverlay.tsx` triggered by `?`. SEO meta tags, OpenGraph image (a crop of the hero scene), favicon. Preload the GLB and panorama with `<link rel="preload">`. Audit Lighthouse — target 90+ on performance desktop.

**10. Deploy.** Push to GitHub, connect to Vercel, add a custom domain. Set cache headers on `/public/` assets. Share the URL.

## Risks and how to avoid them

**The cartoon-look risk (the one that killed last time).** The scene looks "video-gamey" when any of these is missing: an HDRI environment map, PBR materials on the GLB, ACES filmic tone mapping, bloom + SSAO post-processing, and a model with actual roughness/metalness variation. The fix is to treat milestone 3 as non-negotiable and to compare a screenshot of the scene against a reference (XPeng's own product photography or the Skybox panorama itself). If the robot's chest panels look matte-flat rather than subtly glossy with a dim reflection of the window, the HDRI is not loading or is not being used as the environment. Debug there before anything else.

**Robot lighting does not match the background.** The robot GLB is lit by the HDRI; the panorama is a static image. If the HDRI has a window on one side and the panorama has a window on the other, the robot's highlights will point the wrong way and the composite looks fake. Mitigation: use the same scene's HDRI as the panorama when possible (Skybox AI can export both), or orient the robot so its facing matches the HDRI's dominant light direction.

**Mobile performance.** The GLB plus the panorama plus post-processing can tank a mid-range phone. Mitigations: compress the GLB with Draco (`gltf-transform optimize`), downsize the panorama to 2048×1024 for mobile, disable SSAO on mobile (keep bloom and tone mapping), and respect `prefers-reduced-motion` by skipping camera flights.

**Hotspots are undiscoverable.** A visitor who doesn't know hovering does anything just sees a pretty picture. Mitigations: a 3-second "hover to explore" hint on first load (dismissed on first hover), subtle persistent pulse on the robot's chest LED, and the monitor hub as a visible fallback nav.

**Content ages and goes stale.** `sections.ts` as the single source of truth means Palak can update any panel by editing one typed object, no 3D touching required. The status line on the terminal strip pulls from an array in the same file so it feels current.

**Accessibility.** The site is visually dense; make sure the monitor hub is fully keyboard navigable (tab order, visible focus rings) and that every section is reachable without touching the 3D canvas. Honor `prefers-reduced-motion`. Add `aria-label`s on hotspots so screen readers can announce them.

**Scope creep during the build.** Any lab object not on the hotspot inventory (whiteboard, coffee mug, sticky notes) is out of scope for v1. Ship the 11 hotspots first, then add more.
