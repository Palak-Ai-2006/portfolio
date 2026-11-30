export type SectionKey =
  | 'education'
  | 'research'
  | 'experience'
  | 'projects'
  | 'writing';

/* ─── Per-module deep content (rendered in the Opened overlay) ───────── */

export interface EducationDetails {
  kind: 'education';
  degree: string;
  school: string;
  honorsProgram: string;
  expectedGrad: string;
  thesis: { title: string; description: string };
  coursework: Array<{ code: string; name: string; note?: string }>;
}

export interface ResearchItem {
  slug: string;
  title: string;
  role?: string;
  lab: string;
  dates: string;
  bullets: string[];
  link?: string;
}
export interface ResearchDetails {
  kind: 'research';
  items: ResearchItem[];
}

export interface ExperienceRole {
  slug: string;
  title: string;
  org: string;
  location?: string;
  dates: string;
  bullets: string[];
  stack?: string;
}
export interface ExperienceDetails {
  kind: 'experience';
  roles: ExperienceRole[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  hook: string;
  bullets: string[];
  stack: string;
  repo?: string;
  clip?: string;
  screenshot?: string;
}
export interface ProjectsDetails {
  kind: 'projects';
  items: ProjectItem[];
}

export interface WritingItem {
  slug: string;
  title: string;
  type: string;
  hook: string;
  forWhom?: string;
  link?: string;
}
export interface WritingDetails {
  kind: 'writing';
  items: WritingItem[];
}

export type SectionDetails =
  | EducationDetails
  | ResearchDetails
  | ExperienceDetails
  | ProjectsDetails
  | WritingDetails;

export interface Section {
  key: SectionKey;
  n: string;
  title: string;
  accent: string;
  teaser: string;
  summary: string;
  /** Normalized body-part anchor in the robot SVG (0..1 on x,y). */
  anchor: { x: number; y: number };
  details: SectionDetails;
}

export const sections: Section[] = [
  {
    key: 'education',
    n: '1',
    title: 'EDUCATION',
    accent: '#9ec1ff',
    teaser: 'Penn State · Schreyer Honors · CS + Mechatronics',
    summary:
      'B.S. in Computer Science with a Mechatronics minor at Penn State, in the Schreyer Honors College. My coursework pairs CS theory (compilers, algorithms, machine learning) with the hardware stack I need for robotics (digital design, PLC labs, analog circuits). My honors thesis is a human-robot interaction study on the Pepper platform.',
    anchor: { x: 0.55, y: 0.18 },
    details: {
      kind: 'education',
      degree: 'B.S. Computer Science · Minor in Mechatronics',
      school: 'The Pennsylvania State University, University Park',
      honorsProgram: 'Schreyer Honors College',
      expectedGrad: 'May 2028',
      thesis: {
        title:
          'Pilot Evaluation of a Robot-Guided Group Exercise Interface for Adults at Risk for Dementia',
        description:
          "Embedded design + human-subjects pilot on the Pepper platform, in collaboration with Prof. Katie Fitzsimons' Human-Centered Robotics Lab.",
      },
      coursework: [
        {
          code: 'CMPSC 461',
          name: 'Compilers',
          note: 'Honors option — comparing formal vs. learned tokenizers with LearnLib',
        },
        { code: 'CMPSC 465', name: 'Algorithms', note: 'Honors conversion' },
        { code: 'CMPEN 270', name: 'Digital Design' },
        {
          code: 'EE 210',
          name: 'Analog Circuits & Devices',
          note: 'Final project: tone-control / karaoke audio circuit, breadboard + PCB',
        },
        {
          code: 'IE/ME 497',
          name: 'Industrial Automation',
          note: 'PLC ladder logic in CODESYS, sorting + punch stations',
        },
        {
          code: 'MATH/ML',
          name: 'Linear Algebra + Machine Learning',
          note: 'Bootcamp + self-directed',
        },
      ],
    },
  },
  {
    key: 'research',
    n: '2',
    title: 'RESEARCH LAB',
    accent: '#7fe9c8',
    teaser: 'Robot perception · HRI · 2 active threads',
    summary:
      'My research trajectory moves from perception into human-robot interaction. The Miko internship built the perception half — reliable 6-DoF tracking from a single camera. The GRACE pilot and thesis work push into the HRI half — what a robot should do with what it sees.',
    anchor: { x: 0.52, y: 0.42 },
    details: {
      kind: 'research',
      items: [
        {
          slug: 'research-miko',
          title: 'Human-Video-to-VLA Data Pipeline',
          role: 'Robotics Research Intern (under Simit)',
          lab: 'Miko, Mumbai',
          dates: 'May 2026 – July 2026',
          bullets: [
            'Built a 6-DoF wrist-pose tracking pipeline using AprilTag fiducials and a custom dual-solution PnP solver — 90.6% frame detection (1,334 / 1,472 frames) on real footage',
            'Root-caused planar pose ambiguity mathematically and implemented a temporal/reprojection tie-breaker that reduced max frame-to-frame rotation error to 15.6° with zero unresolved ambiguity flips',
            'Built the five-stage downstream pipeline (coordinate transform, delta-pose computation, action-format export, episode chunking, 10-test automated suite) that converts raw tracked poses into OpenVLA fine-tuning (OFT)-compatible training data',
          ],
          link: undefined,
        },
        {
          slug: 'research-grace',
          title: 'GRACE — Robot-Guided Group Exercise Pilot',
          lab: "Prof. Katie Fitzsimons' Human-Centered Robotics Lab, Penn State",
          dates: 'Fall 2026 – present',
          bullets: [
            'Designing and evaluating a multimodal robot-guided group exercise interface on the Pepper platform, for adults at risk for dementia',
            'Research question: how older adults with cognitive or mobility limitations perceive the interface\'s usability, accessibility, trustworthiness, and acceptability',
            'Preliminary build: Pepper jumping-jack behavior, verbal exercise intros with demo video, real-time HR from 4 Polar sensors, on-screen HR display',
          ],
        },
      ],
    },
  },
  {
    key: 'experience',
    n: '3',
    title: 'EXPERIENCE',
    accent: '#ff7a9e',
    teaser: 'Research, hackathons, dining-hall shifts',
    summary:
      "Three strands run in parallel: research internships, hackathon team wins, and fifteen hours a week in a campus kitchen. The dining hall isn't a footnote — it's how I pay for school, and some of the sharpest decisions I make all week happen at the griddle when a tour bus unloads with fifteen minutes' notice.",
    anchor: { x: 0.68, y: 0.6 },
    details: {
      kind: 'experience',
      roles: [
        {
          slug: 'exp-miko',
          title: 'Robotics Research Intern',
          org: 'Miko',
          location: 'Mumbai',
          dates: 'May 2026 – July 2026',
          bullets: [
            'Built a 6-DoF wrist-tracking pipeline for a vision-language-action model, 90.6% detection on real footage, zero unresolved ambiguity flips',
            'Root-caused planar pose ambiguity and shipped a dual-solution PnP tie-breaker',
            'Built a five-stage data pipeline with a 10-test automated suite, end-to-end round-trip verified',
          ],
          stack: 'Python, OpenCV, AprilTag, NumPy, MediaPipe',
        },
        {
          slug: 'exp-omrat',
          title: 'Perception Research Contributor',
          org: 'OMRAT',
          location: 'Penn State',
          dates: 'Oct 2025',
          bullets: [
            'Contributed to late-stage integration of a Raspberry Pi-based mobile robot',
            'Worked on real-time video streams and basic CV during integration',
            'Debugged hardware-software interactions with the team',
          ],
          stack: 'Python, Raspberry Pi, Linux',
        },
        {
          slug: 'exp-dining',
          title: 'Culinary Apprentice, Student Lead',
          org: 'Penn State Dining',
          dates: 'Sep 2025 – present',
          bullets: [
            'Lead student staff in a fast-paced kitchen, ~15 hours a week',
            'Make real-time triage decisions during volume spikes (tour arrivals, closing rushes)',
            'Built the habit of running a floor — delegation, fallback planning, calling it when a substitute is needed',
          ],
        },
        {
          slug: 'exp-proctor',
          title: 'Math Proctor',
          org: 'Penn State',
          dates: 'Sep 2025 – present',
          bullets: ['Support academic assessment and exam integrity'],
        },
      ],
    },
  },
  {
    key: 'projects',
    n: '4',
    title: 'PROJECTS',
    accent: '#b185ff',
    teaser: 'Hackathon wins, factory lines, lab robots, class builds',
    summary:
      "The projects that didn't start as coursework — things I built because the problem was interesting, the deadline was 24 hours, or the honors option asked for one. Two hackathon wins, a full PLC factory line, a humanoid-pose demo running on my laptop, and a tokenizer-comparison project built on LearnLib.",
    anchor: { x: 0.2, y: 0.56 },
    details: {
      kind: 'projects',
      items: [
        {
          slug: 'proj-me497',
          title: 'IE/ME 497 — Factory Line Integration',
          hook:
            'Three PLC stations — a sorting conveyor, a punch, and a robotic arm — handing parts off to each other on one integrated line.',
          bullets: [
            'Wrote the ladder logic in CODESYS and tested it against a ProtoTwin simulation of the full line',
            "Coordinated the handoffs between stations so the sorter's output drives the punch, and the punched parts feed the arm's pick-and-place cycle",
            "Includes the sorting station's hardware phase with real color sensors — noisy, requiring per-color threshold calibration on the bench",
          ],
          stack: 'CODESYS (ladder logic), ProtoTwin, color sensors, PLC hardware',
          clip: '/videos/me497/sorting-conveyor.mp4',
        },
        {
          slug: 'proj-argus',
          title: 'Argus — Polypharmacy Drug Interaction Platform',
          hook:
            'AI reasoning pipeline that catches dangerous multi-drug interactions pharmacists might miss. HackPSU Grand Prize.',
          bullets: [
            'Combined rule-based collision detection with LLM inference to analyze multi-drug interactions simultaneously',
            'Grounded the retrieval system in PharmGKB and FDA CYP450 data to reduce hallucination in a safety-critical output',
            'Won Grand Prize against 100+ participants with a full Next.js demo shipped in 24 hours',
          ],
          stack: 'Next.js, LLM inference pipeline, PharmGKB / FDA CYP450 data',
        },
        {
          slug: 'proj-lifeaid',
          title: 'LifeAid — Civilian Emergency Response Platform',
          hook:
            'A two-interface platform connecting 911 dispatchers with nearby verified civilian responders. Nittany AI Challenge.',
          bullets: [
            'Built a two-interface system for human decision-making under time-critical conditions',
            'Used Gemini for call parsing, scikit-learn for responder ranking on synthetic data',
            'Shipped a full-stack React + Firebase app deployed on Vercel',
          ],
          stack: 'Google Gemini API, scikit-learn, React, Firebase, Vercel',
        },
        {
          slug: 'proj-ros2',
          title: 'Vision-Based Robot Perception & HRI System',
          hook:
            'Webcam → MediaPipe Pose → ROS2 → a robot in Gazebo that responds to posture. Ongoing self-directed.',
          bullets: [
            'Full-body skeleton tracked on webcam, published as a ROS2 topic',
            'Robot in Gazebo simulation subscribes and responds to specific postures',
            'Adding a joint-angle classifier (knee + hip thresholds) to distinguish stable postures from ones about to fail',
          ],
          stack: 'ROS2 Humble, MediaPipe, Gazebo, TurtleBot3, Python',
        },
        {
          slug: 'proj-tokenizer',
          title: 'CMPSC 461 Honors — Tokenizer Comparison',
          hook:
            'What does a learned tokenizer learn that a formal one misses?',
          bullets: [
            'Compare formal/rule-based tokenizers against statistical/learned ones',
            'Built on LearnLib (Java automata learning library) to reverse-engineer the implicit DFA',
            'In progress, Fall 2026',
          ],
          stack: 'Java, LearnLib',
        },
        {
          slug: 'proj-ee210',
          title: 'EE 210 Tone Control / Karaoke Audio Circuit',
          hook:
            'Five-block analog audio circuit — mixer, Baxandall tone control, volume, 4-level LED display, buffered output.',
          bullets: [
            'Breadboard version on ±15 V (myDAQ), PCB version on ±9 V',
            'Final project, worth 34% of the lab grade',
          ],
          stack: 'Analog electronics, PCB design',
        },
      ],
    },
  },
  {
    key: 'writing',
    n: '5',
    title: 'WRITING',
    accent: '#00e5ff',
    teaser: 'Science fiction · academic analysis',
    summary:
      'The writing is not separate from the engineering. Science fiction is where I think about what the technology is for, and comparative legal analysis is where I practice reading an argument carefully. Both are part of the same job.',
    anchor: { x: 0.25, y: 0.28 },
    details: {
      kind: 'writing',
      items: [
        {
          slug: 'writing-second-before',
          title: 'The Second Before',
          type: 'Essay (short fiction)',
          hook:
            'A short piece on the moment before a machine decides whether to help.',
          forWhom: 'Joanne Pransky Celebration of Women in Robotics scholarship',
        },
        {
          slug: 'writing-mpl',
          title: "Muslim Personal Law and Women's Rights in India",
          type: 'Comparative academic review',
          hook:
            "A line-by-line comparison of three scholarly arguments about Muslim Personal Law and women's rights in India.",
        },
      ],
    },
  },
];

export const liveStats = {
  currentlyLabel: 'CURRENTLY',
  currentlyValue: 'GRACE PILOT',
  currentlySub: 'Pepper · robot-guided exercise study',
  readingLabel: 'READING',
  readingValue: 'LE GUIN',
  readingSub: 'The Dispossessed',
};

export const contact = {
  email: 'palakchauhan.niyati@gmail.com',
  github: '@Palak-Ai-2006',
  githubUrl: 'https://github.com/Palak-Ai-2006',
  linkedin: '/in/palak-chauhan-126978318',
  linkedinUrl: 'https://www.linkedin.com/in/palak-chauhan-126978318',
  resume: '/resume.pdf',
};
