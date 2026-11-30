/**
 * Flat registry of every module (anything with its own detail page).
 *
 * Each module gets a slug that drives the route `/module/<slug>`.
 * Overview pages (`/projects`, `/experience`, …) also read from this list.
 *
 * The data on each module is intentionally loose — enough to render the
 * detail page today, with slots the user can fill in later (gallery, clips,
 * long-form body copy).
 */

export type ModuleKind =
  | 'education'
  | 'research'
  | 'experience'
  | 'projects'
  | 'writing';

export interface ModuleClip {
  src: string;
  label?: string;
  poster?: string;
  aspect?: 'landscape' | 'portrait';
}

export interface Module {
  slug: string;
  kind: ModuleKind;
  title: string;
  /** Short display subtitle under the title (org, dates, whatever fits). */
  subtitle?: string;
  /** One-sentence hook / tagline. */
  hook: string;
  /** Hex accent color (inherited from the parent expertise section). */
  accent: string;
  /** Rich body — one longer paragraph or several. */
  body?: string[];
  /** Bulleted "what / why / result" list. */
  bullets?: string[];
  /** Tech stack line. */
  stack?: string;
  /** Primary CTA link (repo, report, paper). */
  link?: string;
  linkLabel?: string;
  /** Optional video clip (public path). */
  clip?: string;
  /** Optional poster image for the clip. */
  clipPoster?: string;
  /** Optional collection of video clips for multi-clip modules. */
  clips?: ModuleClip[];
  /** Optional YouTube video id (preferred over clip when both are set). */
  youtubeId?: string;
  /** Optional gallery of images (public paths). */
  images?: Array<{ src: string; caption?: string }>;
  /** Freeform key/value pairs shown in the sidebar. */
  meta?: Array<{ k: string; v: string }>;
}

const EDU_ACCENT = '#9ec1ff';
const RES_ACCENT = '#7fe9c8';
const EXP_ACCENT = '#ff7a9e';
const PROJ_ACCENT = '#b185ff';
const WRIT_ACCENT = '#00e5ff';

export const modules: Module[] = [
  /* ───────────── EDUCATION ───────────── */
  {
    slug: 'education',
    kind: 'education',
    title: 'Education',
    subtitle: 'Penn State · Schreyer Honors College',
    hook:
      'B.S. Computer Science · Minor in Mechatronics. Honors thesis on robot-guided group exercise for adults at risk for dementia.',
    accent: EDU_ACCENT,
    body: [
      "I'm a CS student at Penn State pairing CS theory (compilers, algorithms, machine learning) with the hardware stack I need for robotics (digital design, PLC labs, analog circuits).",
      "My honors thesis is a human-robot interaction pilot on the Pepper platform in Prof. Katie Fitzsimons' Human-Centered Robotics Lab — a multimodal robot-guided group exercise interface for adults at risk for dementia.",
    ],
    bullets: [
      'CMPSC 461 Compilers — Honors option: formal vs. learned tokenizers with LearnLib',
      'CMPSC 465 Algorithms (Honors conversion)',
      'CMPEN 270 Digital Design',
      'EE 210 Analog Circuits & Devices (tone-control karaoke circuit, breadboard + PCB)',
      'IE/ME 497 Industrial Automation (CODESYS ladder logic, sorting + punch + robotic arm)',
      'Linear Algebra + Machine Learning bootcamp + self-directed study',
    ],
    meta: [
      { k: 'DEGREE', v: 'B.S. Computer Science' },
      { k: 'MINOR', v: 'Mechatronics' },
      { k: 'HONORS', v: 'Schreyer Honors College' },
      { k: 'GRAD', v: 'May 2028' },
    ],
  },

  /* ───────────── RESEARCH ───────────── */
  {
    slug: 'research-miko',
    kind: 'research',
    title: 'Human-Video-to-VLA Data Pipeline',
    subtitle: 'Miko · Mumbai · May – July 2026',
    hook:
      'A 6-DoF wrist-tracking pipeline that turns human video into training data for vision-language-action models.',
    accent: RES_ACCENT,
    body: [
      'At Miko I built the perception half of a vision-language-action data pipeline. The team needed reliable 6-DoF wrist pose from a single camera so that human demonstrations could be converted into OpenVLA fine-tuning (OFT)-compatible training episodes.',
      "The core problem was planar pose ambiguity — a flat AprilTag viewed at a steep angle has two geometrically valid poses that look nearly identical in 2D. I root-caused the ambiguity mathematically, implemented a dual-solution PnP solver, and added a temporal + reprojection tie-breaker so the right solution is held across frames.",
    ],
    bullets: [
      '6-DoF wrist pose with AprilTag fiducials + custom dual-solution PnP — 90.6% frame detection (1,334 / 1,472 frames) on real footage',
      'Max frame-to-frame rotation error 15.6° with ZERO unresolved ambiguity flips',
      '5-stage downstream pipeline: coordinate transform → delta-pose → action-format export → episode chunking → 10-test automated verification suite',
    ],
    stack: 'Python · OpenCV · AprilTag · NumPy · MediaPipe',
    linkLabel: 'INTERNSHIP REPORT',
    meta: [
      { k: 'ROLE', v: 'Research Intern (under Simit)' },
      { k: 'LAB', v: 'Miko, Mumbai' },
      { k: 'DATES', v: 'May – July 2026' },
    ],
  },
  {
    slug: 'research-grace',
    kind: 'research',
    title: 'GRACE — Robot-Guided Group Exercise Pilot',
    subtitle: "Prof. Katie Fitzsimons' HCR Lab · Fall 2026 – present",
    hook:
      'A multimodal robot-guided group exercise interface on the Pepper platform, for adults at risk for dementia.',
    accent: RES_ACCENT,
    body: [
      "This is my Schreyer honors thesis. The question is not whether a robot can help, but when it should step in — how older adults with cognitive or mobility limitations perceive the interface's usability, accessibility, trustworthiness, and acceptability during a group exercise session.",
      'The preliminary build runs a jumping-jack behavior on Pepper with verbal exercise intros, a demo video, real-time heart rate streaming from four Polar sensors, and on-screen HR display.',
    ],
    bullets: [
      'Pepper jumping-jack behavior with verbal exercise intros + demo video',
      'Real-time HR from 4 Polar sensors + on-screen HR display',
      'Human-subjects pilot focused on usability, accessibility, trustworthiness, acceptability',
    ],
    meta: [
      { k: 'LAB', v: 'Human-Centered Robotics Lab' },
      { k: 'PI', v: 'Prof. Katie Fitzsimons' },
      { k: 'DATES', v: 'Fall 2026 – present' },
      { k: 'PLATFORM', v: 'Pepper + Polar HR sensors' },
    ],
  },

  /* ───────────── EXPERIENCE ───────────── */
  {
    slug: 'exp-miko',
    kind: 'experience',
    title: 'Robotics Research Intern',
    subtitle: 'Miko · Mumbai · May – July 2026',
    hook:
      'Built the 6-DoF wrist-tracking pipeline behind Miko’s human-video-to-VLA dataset.',
    accent: EXP_ACCENT,
    bullets: [
      '6-DoF wrist-tracking pipeline for a VLA model — 90.6% detection on real footage, zero unresolved ambiguity flips',
      'Root-caused planar pose ambiguity and shipped a dual-solution PnP tie-breaker',
      'Five-stage data pipeline with a 10-test automated suite, end-to-end round-trip verified',
    ],
    stack: 'Python · OpenCV · AprilTag · NumPy · MediaPipe',
    meta: [
      { k: 'TITLE', v: 'Robotics Research Intern' },
      { k: 'ORG', v: 'Miko' },
      { k: 'LOCATION', v: 'Mumbai' },
      { k: 'DATES', v: 'May – July 2026' },
    ],
  },
  {
    slug: 'exp-omrat',
    kind: 'experience',
    title: 'Perception Research Contributor',
    subtitle: 'OMRAT · Penn State · Oct 2025',
    hook:
      'Late-stage integration on a Raspberry Pi mobile robot — real-time vision and hardware debugging.',
    accent: EXP_ACCENT,
    bullets: [
      'Contributed to late-stage integration of a Raspberry Pi-based mobile robot',
      'Worked on real-time video streams and basic CV during integration',
      'Debugged hardware-software interactions with the team',
    ],
    stack: 'Python · Raspberry Pi · Linux',
    meta: [
      { k: 'ORG', v: 'OMRAT' },
      { k: 'LOCATION', v: 'Penn State' },
      { k: 'DATES', v: 'Oct 2025' },
    ],
  },
  {
    slug: 'exp-dining',
    kind: 'experience',
    title: 'Culinary Apprentice, Student Lead',
    subtitle: 'Penn State Dining · Sep 2025 – present',
    hook:
      "Fifteen hours a week leading a kitchen floor. It's how I pay for school and where I learned to call it under pressure.",
    accent: EXP_ACCENT,
    bullets: [
      'Lead student staff in a fast-paced kitchen, ~15 hours a week',
      'Make real-time triage decisions during volume spikes (tour arrivals, closing rushes)',
      'Built the habit of running a floor — delegation, fallback planning, calling it when a substitute is needed',
    ],
    meta: [
      { k: 'ORG', v: 'Penn State Dining' },
      { k: 'DATES', v: 'Sep 2025 – present' },
    ],
  },
  {
    slug: 'exp-proctor',
    kind: 'experience',
    title: 'Math Proctor',
    subtitle: 'Penn State · Sep 2025 – present',
    hook: 'Support academic assessment and exam integrity.',
    accent: EXP_ACCENT,
    bullets: ['Support academic assessment and exam integrity'],
    meta: [
      { k: 'ORG', v: 'Penn State' },
      { k: 'DATES', v: 'Sep 2025 – present' },
    ],
  },

  /* ───────────── PROJECTS ───────────── */
  {
    slug: 'proj-me497',
    kind: 'projects',
    title: 'IE/ME 497 — Factory Line Integration',
    subtitle: 'CODESYS · ProtoTwin · PLC hardware',
    hook:
      'Three PLC stations — a sorting conveyor, a punch, and a robotic arm — handing parts off to each other on one integrated line.',
    accent: PROJ_ACCENT,
    body: [
      "I wrote the ladder logic in CODESYS and tested it against a ProtoTwin simulation of the full line. The coordination between stations is the fun part — the sorter's output drives the punch, and the punched parts feed the arm's pick-and-place cycle.",
      "The sorting station also has a real-hardware phase with color sensors — noisy, requiring per-color threshold calibration on the bench.",
    ],
    bullets: [
      'CODESYS ladder logic for sorter, punch, and robotic arm on one line',
      'ProtoTwin simulation + real PLC hardware testbed',
      'Hardware phase with color sensors and per-color threshold calibration',
    ],
    stack: 'CODESYS · ProtoTwin · color sensors · PLC hardware',
    clip: '/videos/me497/sorting-conveyor.mp4',
    clips: [
      {
        src: '/videos/me497/sorting-conveyor.mp4',
        label: '01 · COLOR-SORTING CONVEYOR & PNEUMATIC EJECTORS',
        aspect: 'landscape',
      },
      {
        src: '/videos/me497/robotic-arm.mp4',
        label: '02 · UR ROBOTIC ARM PICK & PLACE',
        aspect: 'portrait',
      },
      {
        src: '/videos/me497/station-testbed.mp4',
        label: '03 · CONVEYOR & SENSOR TESTBED',
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'proj-argus',
    kind: 'projects',
    title: 'Argus — Polypharmacy Drug Interaction Platform',
    subtitle: 'HackPSU Grand Prize',
    hook:
      'AI reasoning pipeline that catches dangerous multi-drug interactions pharmacists might miss.',
    accent: PROJ_ACCENT,
    body: [
      'Built in 24 hours at HackPSU with a small team. The core idea is to combine rule-based collision detection with LLM inference so that multi-drug interactions get analyzed simultaneously rather than one pair at a time.',
      'The retrieval system is grounded in PharmGKB and FDA CYP450 data so the LLM has to cite real pharmacology rather than hallucinate in a safety-critical output.',
    ],
    bullets: [
      'Rule-based collision detection + LLM inference for simultaneous multi-drug analysis',
      'PharmGKB + FDA CYP450 grounding to reduce hallucination',
      'Grand Prize against 100+ participants, shipped as a full Next.js demo',
    ],
    stack: 'Next.js · LLM inference pipeline · PharmGKB / FDA CYP450 data',
    link: 'https://github.com/Palak-Ai-2006/Polypharmacy',
    linkLabel: 'REPO',
    youtubeId: '2FiFDBo0I9w',
  },
  {
    slug: 'proj-xerneas',
    kind: 'projects',
    title: 'Xerneas — Early Warning for Hidden Bleeding',
    subtitle: 'HackPSU Fall 2026 · solo · Python · scikit-learn · vanilla JS',
    hook:
      'A causal early-warning model that reads the last few minutes of heart rate and blood pressure to predict cardiovascular collapse — minutes before bedside monitors alarm.',
    accent: PROJ_ACCENT,
    body: [
      "When someone bleeds internally, blood pressure is the last thing to change. The body compensates — the heart speeds up and the gap between the two blood-pressure numbers narrows — while pressure itself still looks normal, then collapses quickly. Bedside monitors alarm on fixed limits like \"blood pressure below 65,\" so they fire at the collapse, not before it.",
      'Xerneas turns the last few minutes of HR + BP into a calibrated risk of collapse in the next 15 minutes. It never uses future data, and an automated test proves that. I evaluated it on real surgical patients from VitalDB (Seoul National University Hospital), against the standard alarm and a tuned BP threshold, at matched false-alarm rates.',
      "Real surgical data has no record of when bleeding starts, so I built a semi-synthetic test bed: simulated bleeds injected into real patients' calm recordings, keeping their real noise — four difficulty levels including blunted HR responses and confounders like pain spikes. The system ships with an offline, monitor-style web demo that shows the early alert, the standard alarm, and the minutes between them, with misses and false alarms on display.",
      'In simulation, the trend model warned a median 7.9 minutes before collapse vs. 3.4 for a BP cutoff, with fewer false alarms (0.63 vs. 1.04 / hr) and 96% of collapses caught. On real surgical data the trends did not beat BP alone — the shipped alert caught 57% of events a median 4.3 minutes early, about the same as a simple threshold, verified three ways on a fresh holdout. That gap between sim and real data is the real finding: it points to trauma data with real bleeding labels as the next step.',
      'Discipline: every evaluation rule was written down before training; the simulator was frozen by a fingerprint; each test set was evaluated once (the code refuses a second run); every number on the page and in the docs is generated from results files, never typed; and I removed two shortcuts that would have let the model cheat in simulation, even though they made scores look better.',
    ],
    bullets: [
      'Causal early-warning model on 5-min HR + BP trends → calibrated 15-min collapse risk (zero future-data leakage, automated test enforces it)',
      'Evaluated on VitalDB surgical patients + a semi-synthetic test bed with injected bleeds at four difficulty levels',
      'Sim: 7.9 min median early warning vs. 3.4 for BP cutoff, 0.63 vs. 1.04 false alarms/hr, 96% collapses caught',
      'Real surgical data: 57% caught, 4.3 min median early, verified three ways on a fresh holdout — the sim-vs-real gap is the finding',
      'Pre-registered evaluation + frozen simulator fingerprint + single-use test sets + results-file-generated numbers',
      'Offline monitor-style web demo with replay-a-real-patient mode and drivable-simulated-bleed mode',
    ],
    stack:
      'Python · scikit-learn · vanilla JavaScript · VitalDB · time-series feature engineering · model calibration',
    link: 'https://github.com/Palak-Ai-2006/Drift',
    linkLabel: 'REPO',
    youtubeId: 'gsFWUi8whqU',
    meta: [
      { k: 'EVENT', v: 'HackPSU Fall 2026' },
      { k: 'TEAM', v: 'Solo' },
      { k: 'DATA', v: 'VitalDB (Seoul National University Hospital)' },
      { k: 'SIM', v: '7.9 min early · 96% catch · 0.63 FA/hr' },
      { k: 'REAL', v: '4.3 min early · 57% catch' },
    ],
  },
  {
    slug: 'proj-lifeaid',
    kind: 'projects',
    title: 'LifeAid — Civilian Emergency Response Platform',
    subtitle: 'Nittany AI Challenge',
    hook:
      'A two-interface platform connecting 911 dispatchers with nearby verified civilian responders.',
    accent: PROJ_ACCENT,
    body: [
      'The platform splits the problem into two interfaces: one for the dispatcher handling the call, one for the civilian responder being paged. The point is to keep the human decision at the center while the system handles the matching.',
      'Call parsing goes through Gemini; responder ranking uses scikit-learn on synthetic data because real dispatch data was out of scope for a hackathon.',
    ],
    bullets: [
      'Two-interface system for human decision-making under time pressure',
      'Gemini for call parsing + scikit-learn for responder ranking',
      'Full-stack React + Firebase, deployed on Vercel',
    ],
    stack: 'Google Gemini API · scikit-learn · React · Firebase · Vercel',
    linkLabel: 'REPO',
  },
  {
    slug: 'proj-ros2',
    kind: 'projects',
    title: 'Vision-Based Robot Perception & HRI System',
    subtitle: 'Ongoing · self-directed',
    hook:
      'Webcam → MediaPipe Pose → ROS2 → a robot in Gazebo that responds to posture.',
    accent: PROJ_ACCENT,
    body: [
      "The full stack running on my laptop: a webcam picks up a full-body skeleton via MediaPipe, publishes it as a ROS2 topic, and a TurtleBot3 in Gazebo subscribes and reacts to specific postures.",
      "I'm adding a joint-angle classifier (knee + hip thresholds) to distinguish stable postures from ones that are about to fail — the groundwork for the HRI intervention-timing question in my thesis.",
    ],
    bullets: [
      'Full-body skeleton tracked on webcam and published as a ROS2 topic',
      'Robot in Gazebo subscribes and responds to specific postures',
      'Joint-angle classifier (knee + hip thresholds) in progress',
    ],
    stack: 'ROS2 Humble · MediaPipe · Gazebo · TurtleBot3 · Python',
    linkLabel: 'REPO',
  },
  {
    slug: 'proj-tokenizer',
    kind: 'projects',
    title: 'CMPSC 461 Honors — Tokenizer Comparison',
    subtitle: 'Honors option · Fall 2026',
    hook: 'What does a learned tokenizer learn that a formal one misses?',
    accent: PROJ_ACCENT,
    body: [
      'The Compilers honors option: compare formal/rule-based tokenizers against statistical/learned ones, built on LearnLib (a Java automata learning library) to reverse-engineer the implicit DFA.',
      'In progress through Fall 2026.',
    ],
    bullets: [
      'Formal vs. learned tokenizers on the same language fragment',
      'LearnLib-based automaton reconstruction of the learned tokenizer',
      'Honors option for CMPSC 461',
    ],
    stack: 'Java · LearnLib',
  },
  {
    slug: 'proj-ee210',
    kind: 'projects',
    title: 'EE 210 — Tone Control / Karaoke Audio Circuit',
    subtitle: 'EE 210 final · Spring 2026',
    hook:
      'Five-block analog audio circuit — mixer, Baxandall tone control, volume, 4-level LED display, buffered output.',
    accent: PROJ_ACCENT,
    body: [
      'Breadboard version ran on ±15 V from a myDAQ; the PCB version on ±9 V. The final project was worth 34% of the lab grade.',
      'A photo of the PCB would land well here once the images slot gets filled.',
    ],
    bullets: [
      '5-block topology: mixer → Baxandall tone control → volume → LED display → buffered output',
      'Breadboard (±15 V, myDAQ) + PCB (±9 V)',
      'Final project — 34% of the lab grade',
    ],
    stack: 'Analog electronics · PCB design',
  },

  /* ───────────── WRITING ───────────── */
  {
    slug: 'writing-second-before',
    kind: 'writing',
    title: 'The Second Before',
    subtitle: 'Essay (short fiction)',
    hook:
      'A short piece on the moment before a machine decides whether to help.',
    accent: WRIT_ACCENT,
    body: [
      'Written for the Joanne Pransky Celebration of Women in Robotics scholarship. Full text and link coming soon.',
    ],
    meta: [
      { k: 'TYPE', v: 'Essay (short fiction)' },
      { k: 'FOR', v: 'Joanne Pransky Celebration of Women in Robotics' },
    ],
  },
  {
    slug: 'writing-mpl',
    kind: 'writing',
    title: "Muslim Personal Law and Women's Rights in India",
    subtitle: 'Comparative academic review',
    hook:
      "A line-by-line comparison of three scholarly arguments about Muslim Personal Law and women's rights in India.",
    accent: WRIT_ACCENT,
    body: [
      'A comparative review of three scholarly arguments. Full piece and link coming soon.',
    ],
    meta: [{ k: 'TYPE', v: 'Comparative academic review' }],
  },
];

export function findModule(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}

export function modulesByKind(kind: ModuleKind): Module[] {
  return modules.filter((m) => m.kind === kind);
}
