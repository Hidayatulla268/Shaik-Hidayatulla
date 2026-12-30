export type ProjectArtId =
  | 'rescuelink'
  | 'cybertrace'
  | 'dharanidrishti'
  | 'silentmic'
  | 'contentiq'
  | 'finpulse'
  | 'originflow'
  | 'collegeportal';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  category: 'AI & ML' | 'Full-Stack' | 'Hackathon' | 'Android';
  role: string;
  year: string;
  summary: string;
  commentary: string;
  impactHeadline: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  art: ProjectArtId;
}

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'rescuelink',
    index: '01',
    title: 'RescuELINK',
    subtitle: 'Autonomous Emergency Dispatch & Urban Resilience Command System',
    badge: 'Flagship · India Edition',
    category: 'AI & ML',
    role: 'Lead Full-Stack & AI Architect',
    year: '2026',
    summary:
      'Smart-city emergency response command center uniting India’s 112/108/101/100 helpline grid, Gemini 3.8 Flash vision triage, IoT telemetry, and corridor signal preemption.',
    commentary:
      'My flagship systems build — coordinating real-time multimodal triage with live urban corridor dispatch across Bengaluru.',
    impactHeadline: 'Unified 112 · 108 · 101 · 100 dispatch grid',
    problem:
      'Fragmented municipal emergency helplines, slow manual incident triage, and gridlocked urban intersections routinely cost critical golden-hour minutes for trauma and fire response.',
    solution:
      'Engineered an async FastAPI + React 19 command platform integrating Gemini 3.8 Flash multimodal vision, live IoT environmental telemetry, ISRO satellite GIS mapping, and automated traffic signal preemption logic across Silk Board, Koramangala, Indiranagar, ORR, and Hebbal.',
    highlights: [
      'Unified routing across 112 (Emergency), 108 (Trauma), 101 (Fire), and 100 (Police).',
      'Multimodal Gemini vision incident triage paired with real-time IoT telemetry streams.',
      'Containerized production deployment with Docker Compose, FastAPI async backend, and React 19 UI.',
    ],
    stack: ['TypeScript', 'React 19', 'FastAPI', 'Python', 'Gemini 3.8', 'Tailwind', 'Docker'],
    liveUrl: 'https://rescu-elink.vercel.app',
    githubUrl: 'https://github.com/Hidayatulla268/RescuElink',
    art: 'rescuelink',
  },
  {
    id: 'cybertrace',
    index: '02',
    title: 'CyberTrace',
    subtitle: 'Enterprise Crypto & UPI Banking Forensics Platform',
    badge: 'SIH 2026 · PS-26183',
    category: 'Hackathon',
    role: 'Forensics & Security Engineer',
    year: '2026',
    summary:
      'Real-time forensics platform built for the Ministry of Home Affairs / I4C challenge to identify fraud-linked crypto exchanges and UPI banking rails.',
    commentary:
      'Built for MHA / I4C — tracing suspect identifiers across crypto exchanges and UPI rails with a 15-layer defense shield.',
    impactHeadline: '15-layer forensic security shield active',
    problem:
      'Cyber-crime investigators face complex multi-hop money trails spanning UPI handles, mule bank accounts, and cryptocurrency exchanges where manual tracing lags behind active fraud.',
    solution:
      'Designed a multi-engine automated forensics analytics platform with victim-reported identifier tracing, risk correlation, a 15-layer client security shield, and scripted architecture/code PDF documentation generators.',
    highlights: [
      'Addresses Smart India Hackathon 2026 PS-26183 (Ministry of Home Affairs / I4C).',
      'Multi-engine forensics pipeline protected by a 15-layer client defense architecture.',
      'Includes automated PDF guides covering system architecture, shortcuts, and complete source reference.',
    ],
    stack: ['JavaScript', 'Python', 'Forensics Analytics', 'HTML5/CSS3', 'PDF Engine'],
    liveUrl: 'https://hidayatulla268.github.io/CyberTrace/',
    githubUrl: 'https://github.com/Hidayatulla268/CyberTrace',
    art: 'cybertrace',
  },
  {
    id: 'dharanidrishti',
    index: '03',
    title: 'DharaniDrishti AI',
    subtitle: 'Predictive Analytics for Land Acquisition Delay Detection',
    badge: 'PS-26017 · Explainable AI',
    category: 'AI & ML',
    role: 'ML & Frontend Systems Engineer',
    year: '2026',
    summary:
      'Ensemble ML and SHAP Explainable AI platform forecasting statutory land acquisition delays across highway, rail, metro, and airport corridors.',
    commentary:
      'Pairs ensemble forecasting (XGBoost, LightGBM, RF) with transparent SHAP waterfalls and interactive GIS corridors.',
    impactHeadline: 'SHAP Waterfall root-cause XAI engine',
    problem:
      'National infrastructure corridors suffer costly overruns when legal, financial, and administrative land-acquisition bottlenecks go undetected until schedules slip.',
    solution:
      'Built an enterprise decision-support dashboard combining XGBoost, LightGBM, and Random Forest delay forecasting with transparent SHAP feature-attribution waterfalls and interactive Leaflet / Google Maps GIS visualization.',
    highlights: [
      'Multi-stage delay probability and statutory overrun forecasting across mega corridors.',
      'Explainable AI (SHAP Waterfall) transparently attributes risk drivers per parcel/project.',
      'Production-ready deployment configs for Docker, Vercel, and Netlify with full engineering manual.',
    ],
    stack: ['TypeScript', 'React 19', 'Python', 'XGBoost', 'LightGBM', 'SHAP', 'Leaflet GIS', 'Docker'],
    githubUrl: 'https://github.com/Hidayatulla268/Dharanidrishti_Ai',
    art: 'dharanidrishti',
  },
  {
    id: 'silentmic',
    index: '04',
    title: 'SilentMic',
    subtitle: 'Live Auditorium Q&A & Polling Google Meet Add-on',
    badge: 'Google Meet SDK · PWA',
    category: 'Full-Stack',
    role: 'Full-Stack Product Engineer',
    year: '2026',
    summary:
      'Turns every attendee’s phone into a zero-login microphone connected live to the speaker’s Google Meet side panel and draggable QR widget.',
    commentary:
      'Eliminates physical mic bottlenecks in 100+ seat seminars with a 320px host side panel and PostgreSQL-backed live sync.',
    impactHeadline: 'Zero-login mobile PWA + Meet side panel',
    problem:
      'Passing a single handheld microphone in 100+ seat auditoriums wastes minutes per question, discourages quieter students, and leaves remote Google Meet speakers disconnected from the room.',
    solution:
      'Shipped a TypeScript monorepo Google Meet Add-on (`@googleworkspace/meet-addons`) with a 320px moderator side panel, floating draggable QR code widget, identity policy toggle, slow mode, live MCQ/text polls, and CSV/JSON exports.',
    highlights: [
      'Native Google Meet Add-on host panel paired with zero-login mobile attendee PWA.',
      'Supports anonymous vs. verified roll-number identity policy, slow mode, and pinned Q&A.',
      'PostgreSQL / PL/pgSQL migrations, Docker Compose setup, and automated client/server checks.',
    ],
    stack: ['TypeScript', 'Meet SDK', 'PWA', 'PostgreSQL', 'PL/pgSQL', 'Docker'],
    liveUrl: 'https://silentmic.vercel.app',
    githubUrl: 'https://github.com/Hidayatulla268/Silentmic',
    art: 'silentmic',
  },
  {
    id: 'contentiq',
    index: '05',
    title: 'ContentIQ',
    subtitle: 'AI Content Strategy Agent With Persistent Memory',
    badge: 'HackwithHyderabad 3.0',
    category: 'Hackathon',
    role: 'Agentic AI & Backend Engineer',
    year: '2026',
    summary:
      'An AI content strategist powered by Hindsight persistent memory and Groq Llama 3.3 70B that recalls past campaign ROI, voice, and failed angles.',
    commentary:
      'Solves stateless LLM amnesia — Hindsight lets this agent learn from past campaign outcomes instead of repeating generic copy.',
    impactHeadline: 'Stateful memory loop via Hindsight',
    problem:
      'Conventional AI content generators are completely amnesic: they forget previously covered topics, repeat underperforming angles, and lose brand context between prompts.',
    solution:
      'Integrated Hindsight as a persistent semantic memory layer beneath Groq Llama 3.3 70B inside a FastAPI + Next.js 16 architecture, continuously retrieving campaign benchmarks and refining strategy from real feedback.',
    highlights: [
      'Built for the HackwithHyderabad 3.0 official challenge on AI agents that learn with Hindsight.',
      'FastAPI backend orchestrates memory retention, historical retrieval, and trend detection.',
      'Modern Next.js 16 frontend packaged with Docker Compose for reproducible deployment.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'FastAPI', 'Python', 'Hindsight', 'Groq Llama 3.3', 'Docker'],
    liveUrl: 'https://content-iq-kappa.vercel.app',
    githubUrl: 'https://github.com/Hidayatulla268/contentIQ',
    art: 'contentiq',
  },
  {
    id: 'finpulse',
    index: '06',
    title: 'FinPulse',
    subtitle: 'Real-Time Daily Budgeting & UPI Intelligence for India',
    badge: 'Web + Android APK',
    category: 'Full-Stack',
    role: 'Creator & Full-Stack Engineer',
    year: '2026',
    summary:
      'Converts monthly salary into live daily and hourly spending allowances, parses Indian bank/UPI statements, and flags quick-commerce impulse leaks.',
    commentary:
      'Ships both as a web app and a Capacitor Android APK — built specifically around HDFC, ICICI, SBI, Axis, GPay & PhonePe.',
    impactHeadline: 'Live daily burn-pace + Android APK',
    problem:
      'Generic budgeting trackers fail to capture India’s high-frequency UPI ecosystem — micro-spends on Chai, Zepto, Blinkit, and Swiggy silently erode monthly savings before people notice.',
    solution:
      'Built a Next.js 16 + Capacitor Android application that converts in-hand salary into live daily/hourly allowances, auto-parses major Indian bank and UPI CSV statements, categorizes impulse leaks, and ships unit-tested AI and security modules.',
    highlights: [
      'CSV parser supports HDFC, ICICI, SBI, Axis Bank, Google Pay, Paytm, and PhonePe exports.',
      'Real-time burn-pace gauge, Chart.js spending breakdowns, and automated 9 PM nightly digests.',
      'Cross-platform web app compiled into an installable Capacitor Android APK (`finpulse.apk`).',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Capacitor', 'Tailwind 4', 'Chart.js'],
    liveUrl: 'https://hidayatulla268.github.io/FinPulse/',
    githubUrl: 'https://github.com/Hidayatulla268/FinPulse',
    art: 'finpulse',
  },
  {
    id: 'originflow',
    index: '07',
    title: 'Origin-Flow',
    subtitle: 'Spatial Multi-App Context Engine for Android',
    badge: 'Native Kotlin · Overlay',
    category: 'Android',
    role: 'Android Systems Engineer',
    year: '2026',
    summary:
      'System-level Android utility summoning a physics-animated radial Intent-Wheel and floating workspace stack directly over any running app.',
    commentary:
      'Deep Android engineering — custom OverlayLifecycleOwner runs Jetpack Compose inside an AccessibilityService with no Activity host.',
    impactHeadline: 'Service-hosted Jetpack Compose overlays',
    problem:
      'Switching back and forth between Gmail, Slack, Chrome, and AI apps just to summarize text, extract answers, or schedule dates constantly breaks mobile focus.',
    solution:
      'Built an Android AccessibilityService hook paired with WindowManager `TYPE_APPLICATION_OVERLAY` and a custom `OverlayLifecycleOwner` hosting a spring-animated Jetpack Compose radial Intent-Wheel and collapsible floating context stack.',
    highlights: [
      'Four instant radial actions: Summarize, Auto-Schedule, Solve/Extract, and Save to Stack.',
      'Runs full Jetpack Compose UI directly from a background service without launching an Activity.',
      'Accompanied by a browser-based interactive smartphone simulator for rapid evaluation.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'AccessibilityService', 'WindowManager', 'Android SDK'],
    githubUrl: 'https://github.com/Hidayatulla268/Origin-Flow',
    art: 'originflow',
  },
  {
    id: 'collegeportal',
    index: '08',
    title: 'College Portal',
    subtitle: 'Production Multi-Role University ERP System',
    badge: '5-Role RBAC ERP',
    category: 'Full-Stack',
    role: 'Backend & ERP Engineer',
    year: '2026',
    summary:
      'Django + PostgreSQL university ERP serving Students, Faculty, HODs, DEOs, and Admins with AI attendance prediction and emergency leave routing.',
    commentary:
      'A real-world campus operating system — granular RBAC across 5 roles, syllabus milestone tracking, and automated cloud seeding.',
    impactHeadline: '5 governance roles · ERP architecture',
    problem:
      'Academic institutions struggle with disconnected spreadsheets for attendance alerts, faculty leave quotas, syllabus completion tracking, and administrative approvals.',
    solution:
      'Architected a full-stack Django ERP with scoped RBAC dashboards across 5 university roles, automatic emergency leave tagging, unit-by-unit exam milestone scheduling, dark/light themes, and Excel/PDF exports.',
    highlights: [
      'Tailored portals for Students, Faculty, HODs, DEOs, and Admins with scoped permissions.',
      'Customizable monthly faculty leave limits with automated red-alert emergency workflows.',
      'Unit-level syllabus tracking tied to Mid-1, Mid-2, and Semester exam milestones.',
    ],
    stack: ['Django', 'Python', 'PostgreSQL', 'Bootstrap 5', 'Chart.js', 'RBAC'],
    liveUrl: 'https://vvitu-portal.vercel.app',
    githubUrl: 'https://github.com/Hidayatulla268/VVITU-portal',
    art: 'collegeportal',
  },
];

export const ARCHIVE_BUILDS = [
  {
    title: 'Multi-Agent Debate Arena',
    meta: 'Python · Streamlit · Gemini 2.0',
    desc: 'Two opposing Gemini agents (PRIME vs NEXUS) debate across 5 rounds with a Supreme Judge verdict.',
    url: 'https://github.com/Hidayatulla268/multiagentdebate',
  },
  {
    title: 'IPL Auction Live',
    meta: 'Node.js · JavaScript · Docker',
    desc: 'Real-time multiplayer auction engine with automated tests, container config, and Android build.',
    url: 'https://github.com/Hidayatulla268/ipl-auction',
  },
  {
    title: 'Farm-Q',
    meta: 'Gemini API · Web Speech TTS',
    desc: 'Multimodal crop disease diagnoser with weather-aware advice and English/Hindi/Telugu read-aloud.',
    url: 'https://hidayatulla268.github.io/Farm-Q/',
  },
  {
    title: 'Indian Election Assistant',
    meta: 'JavaScript · Gemini · Civic API',
    desc: 'Interactive voter education portal with timeline visualizations and neutral civic AI Q&A.',
    url: 'https://hidayatulla268.github.io/Election-Assistant/',
  },
];

export const SKILL_DOMAINS = [
  {
    title: 'AI, ML & Quantum',
    caption: 'Applied Intelligence',
    items: [
      'Google Gemini API',
      'Multimodal Vision',
      'Groq Llama 3.3 70B',
      'Hindsight Memory',
      'Multi-Agent Systems',
      'XGBoost',
      'LightGBM',
      'SHAP (XAI)',
      'IBM Qiskit',
    ],
  },
  {
    title: 'Full-Stack Web',
    caption: 'Production Architecture',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React 19',
      'Next.js 16',
      'Vite',
      'Tailwind CSS v4',
      'Framer Motion',
      'FastAPI',
      'Django',
      'Node.js',
      'Leaflet GIS',
    ],
  },
  {
    title: 'Android & Real-Time',
    caption: 'Mobile & Live Systems',
    items: [
      'Kotlin',
      'Jetpack Compose',
      'AccessibilityService',
      'WindowManager Overlays',
      'Capacitor (APK)',
      'Google Meet Add-ons',
      'Progressive Web Apps',
      'Web Speech API',
    ],
  },
  {
    title: 'Data & Infrastructure',
    caption: 'Reliability & Shipping',
    items: [
      'Python',
      'PostgreSQL',
      'PL/pgSQL',
      'SQLite',
      'Docker',
      'Docker Compose',
      'Git & GitHub',
      'Vercel',
      'Render',
      'RBAC Security',
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: 'Dec 2026',
    title: 'SilentMic & IPL Auction Live',
    org: 'Independent Releases',
    desc: 'Shipped a production Google Meet Add-on with zero-login mobile PWA, PL/pgSQL migrations, and a real-time multiplayer auction server.',
  },
  {
    period: 'Oct – Nov 2026',
    title: 'RescuELINK, FinPulse & Origin-Flow',
    org: 'Full-Stack, FinTech & Android',
    desc: 'Architected autonomous emergency dispatch with Gemini vision, a cross-platform UPI budgeting APK, and a Kotlin Compose spatial overlay.',
  },
  {
    period: 'Aug – Sep 2026',
    title: 'CyberTrace, DharaniDrishti AI & ContentIQ',
    org: 'SIH 2026 · HackwithHyderabad 3.0',
    desc: 'Delivered MHA/I4C forensics (PS-26183), SHAP infrastructure delay forecasting (PS-26017), and persistent-memory content agents.',
  },
  {
    period: '2022 – Present',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'VVITU, Andhra Pradesh',
    desc: 'Core focus on Applied AI, distributed web systems, and mobile engineering; built the university’s 5-role Django ERP (College Portal).',
  },
];
