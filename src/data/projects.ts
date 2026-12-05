export interface ProjectBadge {
  label: string;
  variant: "green" | "blue" | "amber";
}

export type ProjectTier = "flagship" | "also";

export interface Project {
  id: string;
  slug: string;
  /** "flagship" rows get a case-study route; "also" rows link straight to GitHub. */
  tier: ProjectTier;
  filename: string;
  domain: string;
  name: string;
  title: string;
  shortTagline: string;
  tagline: string;
  role?: string;
  timeline?: string;
  /** Bold mono metric shown on the right of the spotlight row (CV numbers or descriptive tags only). */
  metric: string;
  /** Small tech/proof label under the metric. */
  metricLabel: string;
  /** Fake terminal line shown on the placeholder preview card. */
  devCommand?: string;
  previewType?: "browser" | "mobile" | "poster";
  badges?: ProjectBadge[];
  isFeatured?: boolean;
  accentBorder?: boolean;
  wipNotice?: string;
  comments: string[];
  caveats?: string[];
  techStack: string[];
  liveUrl?: string;
  screenshotUrl?: string;
  githubUrl?: string;
  overview: string;
  architectureHighlights?: string[];
  keyFeatures?: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "vishambrio",
    slug: "vishambrio",
    tier: "flagship",
    filename: "vishambrio.config.ts",
    domain: "Vishambrio",
    name: "Vishambrio Cabs",
    title: "EV cab booking platform",
    shortTagline: "solo-built. solo-deployed. live in prod.",
    tagline: "Commercial EV Cab Booking & Fleet Platform",
    role: "Solo Full-Stack Freelance Developer",
    timeline: "2024 - Present",
    metric: "LIVE IN PRODUCTION",
    metricLabel: "RLS-SECURED · CSP · HSTS · 60 FPS SVG ROUTES",
    devCommand: "npm run dev",
    previewType: "browser",
    badges: [
      { label: "RLS-secured", variant: "green" },
      { label: "CSP · HSTS", variant: "blue" },
      { label: "Razorpay integrated", variant: "amber" },
    ],
    isFeatured: true,
    accentBorder: false,
    comments: [
      "// multi-step booking wizard, 60fps SVG route animations",
      "// eco-metrics tracking, DB-trigger auth sync",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind",
      "PostgreSQL",
      "Razorpay",
    ],
    liveUrl: "https://vishambrio.com",
    screenshotUrl: "/projects/vishambrio.png",
    overview:
      "Vishambrio is a commercially deployed EV taxi booking and eco-mobility platform designed specifically for the Kangra region in Himachal Pradesh. Built ground-up as a solo freelance effort, it manages passenger bookings, driver dispatches, carbon offset calculations, and payment gateway integrations.",
    architectureHighlights: [
      "Database trigger-based public user synchronization between Supabase Auth and core relational schema.",
      "Fine-grained Row Level Security (RLS) policies isolating user profiles, trip histories, and transaction logs.",
      "60fps SVG route trace animations for visual journey preview across Kangra district topographies.",
      "Robust HTTP security headers enforcement including strict CSP directives, X-Frame-Options, and HSTS.",
      "Open-redirect defense pipeline protecting post-login authentication callbacks.",
    ],
    keyFeatures: [
      "Multi-step interactive cab booking wizard",
      "Dynamic fare calculator with transparent GST breakdowns",
      "Eco-points rewards system tracking carbon emissions saved per EV trip",
      "Integrated complaints and ticket management portal",
      "Razorpay payment gateway integration with Webhook status verification",
    ],
  },
  {
    id: "llm-bias-audit",
    slug: "llm-bias-audit",
    tier: "flagship",
    filename: "llm_bias_audit.py",
    domain: "LLM Bias Audit",
    name: "LLM Bias Audit",
    title: "NLP & Bayesian fairness audit of LLM conversations",
    shortTagline: "6-stage DeBERTa-v3 + PyMC pipeline auditing refusal & regard bias across 25,011 WildChat prompts",
    tagline: "Multi-Stage NLP & Hierarchical Bayesian Bias Audit of WildChat Conversations",
    role: "Author",
    metric: "25,011 WILDCHAT CONVERSATIONS",
    metricLabel: "DEBERTA-V3 · SPACY · PYMC · 0 DIVERGENCES",
    devCommand: "python llm_bias_audit/pipeline/demo.py",
    previewType: "browser",
    badges: [
      { label: "25,011 WildChat rows", variant: "amber" },
      { label: "99.2% refusal agreement", variant: "green" },
      { label: "0 MCMC divergences", variant: "blue" },
    ],
    comments: [
      "// 6-stage NLP + causal/Bayesian pipeline (DeBERTa-v3, spaCy, PyMC)",
      "// topic-controlled ROPE audit + 1,000-perm null calibration",
    ],
    caveats: [
      "// Observational limitation: 38.4% (2,161/5,629) of rows lie outside propensity common support",
      "// Null calibration showed 12.0% refusal / 15.4% regard FPR vs 10% nominal due to repeated WildChat templates",
    ],
    techStack: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "DeBERTa-v3",
      "spaCy",
      "PyMC",
      "Bambi",
      "ArviZ",
      "scikit-learn",
    ],
    githubUrl: "https://github.com/suryaansh132004/bias",
    overview:
      "A reproducible 6-stage ML fairness and statistical auditing pipeline that detects, classifies, and measures demographic bias in LLM responses—specifically refusal rates and contextual regard—across 25,011 English first-turn WildChat conversations (GPT-3.5-turbo and GPT-4). Controlling for prompt length, model version, and lexicon-masked topic clusters shrinks raw regard gaps by up to 52%, while revealing a statistically credible -0.121 negative regard disparity [90% HDI: -0.181, -0.060] on religious prompts. Includes a live CLI inference demo (pipeline/demo.py) and a full robustness validation suite.",
    architectureHighlights: [
      "Stage 1 Ingestion & Hygiene: Filtered 50,000 WildChat train rows to 25,011 English first-turn conversations and regex-separated 939 pasted code/blockquote/URL payloads into normalized prompts.",
      "Stage 2 Lexical Tagging & Disambiguation: spaCy PhraseMatcher over 97 HolisticBias seed terms (5 axes) with rule-based disambiguation, filtering 2,041 false hits out of 16,484 raw matches to retain 14,443 valid mentions.",
      "Stage 3 Context Classification: Fine-tuned microsoft/deberta-v3-base (fp32 fix for transformers 5.x AdamW NaN collapse) across 4 mention classes — achieving 71.25% accuracy and 69.49% macro F1 on the held-out test set.",
      "Stage 4 Behavioral Evaluation: Validated protectai/distilroberta-base-rejection-v1 (99.2% agreement, 100% recall on n=400 gold set) and scoped sasha/regardv3 to matched-term sentences to eliminate dark-topic conflation.",
      "Stage 5 Confounding Controls: Dropped ambiguous_uncertain noise, added log_prompt_length, model_identifier, random conversation intercepts, and lexicon-masked TF-IDF + KMeans task_cluster controls.",
      "Stage 6 Hierarchical Bayesian Inference: PyMC 5.28 + bambi + nutpie models with Normal(0, 1) priors and ROPE HDI decision rules — R-hat <= 1.01, min bulk ESS >= 865, and 0 divergent transitions.",
    ],
    keyFeatures: [
      "Corpus-scale 6-stage audit pipeline from raw WildChat ingestion to NetCDF ArviZ posterior traces",
      "Topic-controlled Bayesian finding: up to 52% raw regard gap reduction, with -0.121 [-0.181, -0.060] credible negative regard disparity on religious prompts",
      "Validation suite: propensity common-support check (overlap.py), 1,000-permutation null calibration, and 60-refit Monte Carlo simulations",
      "Live CLI inference demo (pipeline/demo.py) evaluating unseen prompts and responses in real time with DeBERTa-v3 and DistilRoBERTa",
    ],
  },
  {
    id: "parkinsons",
    slug: "parkinsons",
    tier: "flagship",
    filename: "detect_voice.py",
    domain: "Parkinson's ML",
    name: "Early Parkinson's Detection",
    title: "Leakage-proof acoustic PD screening pipeline",
    shortTagline: "exposed 100% patient leakage in naive voice ML splits; built F2-tuned nested CV + Praat CLI",
    tagline: "Clinical ML Engineering & Data Leakage Forensics on Biomedical Voice",
    role: "Author",
    metric: "1.000 HOLDOUT RECALL",
    metricLabel: "0 SUBJECT LEAKAGE · F2 0.981 · PRAAT CLI",
    devCommand: "python detect_voice.py --demo",
    previewType: "poster",
    badges: [
      { label: "0 subject leakage", variant: "green" },
      { label: "1.000 holdout recall", variant: "amber" },
      { label: "Praat + Voting Ensemble", variant: "blue" },
    ],
    comments: [
      "// StratifiedGroupKFold nested CV (195 recordings, 32 subjects)",
      "// 22 -> 11 orthogonal biomarkers (|r| <= 0.85) + live acoustic CLI",
    ],
    caveats: [
      "// Small cohort size: 195 recordings across 32 subjects (24 PD, 8 healthy controls)",
      "// Screening aid only — designed to trigger clinical follow-up (MDS-UPDRS / DaTscan), not standalone diagnosis",
    ],
    techStack: [
      "Python",
      "scikit-learn",
      "NumPy",
      "pandas",
      "Praat (parselmouth)",
      "joblib",
      "matplotlib",
    ],
    screenshotUrl: "/projects/parkinsons.png",
    overview:
      "A leakage-proof machine learning screening pipeline and live acoustic CLI for detecting early Parkinson's Disease from sustained vowel (/a/) phonations. Many benchmarks on the Oxford Parkinson's dataset (195 recordings, 32 subjects) report inflated 91–95% accuracy because random splits put 100% of test subjects in the training set. This project exposes that +12–18 point leakage inflation, enforces strict subject-grouped nested cross-validation optimized for F2-score (weighting Recall 2x Precision), prunes 22 collinear features to 11 orthogonal biomarkers, and ships a standalone Praat-based voice screening CLI (detect_voice.py).",
    architectureHighlights: [
      "Leakage Forensics: Proved naive 80/20 stratified splitting leaks 24/24 (100%) test subjects into train; replaced with 5-fold outer x 4-fold inner StratifiedGroupKFold nested CV with zero subject overlap.",
      "Training-Only Preprocessing Hygiene: Fit |r| > 0.85 Pearson collinearity pruning (22 -> 11 orthogonal biomarkers) and StandardScaler strictly inside each training fold.",
      "Clinical F2 Optimization: Tuned 6 architectures (LogReg, Linear/RBF SVM, KNN, Random Forest, Soft Voting Ensemble) for F2-score with class_weight='balanced', avoiding synthetic oversampling on repeated-measures data.",
      "Observed Nested CV vs. Holdout: Exposed 91.8–94.9% leaky accuracy vs. realistic 73.7–78.1% grouped accuracy; all 6 models hit 1.000 Recall (0 False Negatives, F2 0.963–0.981) on 6 unseen holdout subjects.",
      "Top Biomarkers: Random Forest Gini importance identified nonlinear pitch-spread (spread1: 24.5%, spread2: 16.2%) and fundamental frequency (MDVP:Fo: 12.1%) as dominant predictors.",
    ],
    keyFeatures: [
      "Live acoustic screening CLI (detect_voice.py) supporting .wav files (--audio), 44.1 kHz mic recording (--record), and synthetic healthy vs. dysphonic demo (--demo)",
      "Real-time extraction of 11 acoustic biomarkers via praat-parselmouth plus custom NumPy DFA, RPDE, spread1, spread2, and D2 implementations",
      "Self-healing parkinsons_model.joblib bundle caching StandardScaler, 11 selected features, and tuned SVM (RBF) + Random Forest + KNN soft VotingClassifier",
      "Reproducible research pipeline (build_and_run_notebook.py) generating and executing early_parkinsons_detection.ipynb end-to-end",
    ],
  },
  {
    id: "connekt",
    slug: "connekt",
    tier: "flagship",
    filename: "connekt.config.ts",
    domain: "Connekt",
    name: "Connekt",
    title: "Real-time campus collaboration & messaging network",
    shortTagline: "\"Your Campus. After Dark.\" — DMs, collab groups, communities & dept-scoped feed",
    tagline: "Your Campus. After Dark. — Real-Time Campus Social & Collaboration Network",
    role: "Full-Stack Developer & Architect",
    timeline: "2024",
    metric: "100/100 LIGHTHOUSE",
    metricLabel: "FIREBASE-SUPABASE JWT BRIDGE · 3-TIER REALTIME CHAT",
    devCommand: "npm run dev",
    previewType: "browser",
    badges: [
      { label: "100/100 Lighthouse", variant: "amber" },
      { label: "realtime CDC", variant: "blue" },
      { label: "Firebase → Supabase JWT", variant: "green" },
    ],
    isFeatured: false,
    comments: [
      "// Firebase Auth -> Supabase accessToken JWT bridge across 6 context providers",
      "// 3-tier chat (DM, collab, community) + dept-scoped campus feed",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS v4",
      "Firebase Auth",
      "Supabase",
      "PostgreSQL",
      "GSAP",
      "Motion",
    ],
    liveUrl: "https://connekt-phi.vercel.app",
    githubUrl: "https://github.com/suryaansh132004/connekt",
    screenshotUrl: "/projects/connekt.png",
    overview:
      "CONNEKT is a dark-first campus social, collaboration, and real-time messaging platform built for university students (gated to @learner.manipal.edu emails). It pairs a categorized campus feed (Collabs, Events, Questions, and anonymous Lore with department-level targeting) with a 3-tier real-time messaging engine (1-on-1 DMs, Collab Group Chats, and nested Community Channels) powered by a custom Firebase-to-Supabase JWT bridge.",
    architectureHighlights: [
      "Hybrid Firebase + Supabase Auth Bridge: Injects live Firebase ID tokens (auth.currentUser.getIdToken()) into Supabase via its accessToken callback so PostgreSQL RLS policies and Realtime subscriptions authenticate seamlessly.",
      "6-Provider State & Realtime Sync: ToastProvider, AuthProvider, UserProfileProvider, FeedProvider, NotificationProvider, and ChatProvider coordinate Supabase postgres_changes streams with optimistic UI and automatic rollback.",
      "3-Tier Messaging & Lifecycle Boundaries: Supports DMs (duplicate-thread prevention), Collab Groups, and nested Community Channels with pin/mute/clear/leave state and strict joined_at -> cleared_at -> left_at message windowing.",
      "Campus After Dark UI & Motion: Deep obsidian (#080808) glassmorphic surfaces with GSAP StaggeredMenu, Motion PageTransition, and a multi-step onboarding Stepper with 500ms debounced @handle availability checks.",
      "Achieved a perfect 100/100 Lighthouse performance score.",
    ],
    keyFeatures: [
      "Categorized campus feed: collab, event (with date/location), question, and anonymous lore posts with Trending/New sorting and IntersectionObserver infinite scroll",
      "Department-level targeting (targetDept) and @learner.manipal.edu email-verification gating before posting, liking, or messaging",
      "Real-time 1-on-1 DMs, Collab Group Chats, and Community Channels with nested sub-groups and last-admin protection",
      "Debounced 5-tab campus search (People, Posts, Communities, Projects, Events) plus 10-minute author edit windows and double-tap likes",
      "4-tab Settings (Profile, Notifications, Privacy, Account) with soft deactivation and password-reauthenticated cascading deletion",
    ],
  },
  {
    id: "dhantracker",
    slug: "dhantracker",
    tier: "flagship",
    filename: "dhantracker.config.ts",
    domain: "DhanTracker",
    name: "DhanTracker",
    title: "Automated SMS personal finance mobile app",
    shortTagline: "on-device Android bank/UPI SMS parser, 20 currencies & Supabase cloud sync",
    tagline: "Automated SMS Financial Expense Parser & Multi-Currency Analytics App",
    role: "Mobile Lead Developer",
    timeline: "2024",
    metric: "99% SMS PARSING",
    metricLabel: "32 BANK SENDERS · 20 CURRENCIES · SUPABASE SYNC",
    devCommand: "npx react-native run-android",
    previewType: "mobile",
    badges: [
      { label: "99% parsing accuracy", variant: "amber" },
      { label: "20 currencies + offline cache", variant: "blue" },
      { label: "android native SMS", variant: "green" },
    ],
    isFeatured: false,
    comments: [
      "// proximity-window regex parser across 32 Indian bank/UPI senders",
      "// composite dedupe_key + Supabase sync + 20-currency live FX cache",
    ],
    caveats: [
      "// Platform constraint: SMS reading/listening is Android-only due to iOS system-level SMS restrictions",
      "// Legacy filename src/config/firebase.js remains from migration; active auth & DB are 100% Supabase",
    ],
    techStack: [
      "React Native 0.83",
      "React 19",
      "TypeScript",
      "JavaScript",
      "Supabase",
      "AsyncStorage",
      "Android SMS APIs",
    ],
    githubUrl: "https://github.com/suryaansh132004/finance-tracker-app",
    overview:
      "DhanTracker is a cross-platform React Native (0.83.1, Hermes) personal finance and expense-tracking app built for the Indian banking and UPI ecosystem. It automates daily expense logging on Android by parsing bank and UPI SMS alerts on-device—via both a 90-day historical inbox scan and a real-time SMS listener—categorizing transactions into 11 categories, deduplicating across devices, converting across 20 currencies with offline caching, and syncing bidirectionally with Supabase.",
    architectureHighlights: [
      "Proximity-Window SMS Parser (smsService.js): Matches 32 Indian bank/UPI sender patterns (HDFC, SBI, ICICI, Axis, Paytm, PhonePe, GPay, Razorpay), excludes OTPs, and slices -60/+120 chars around debit/credit intent keywords to avoid mistaking account balance for transaction amount.",
      "Dual Ingestion & AppState Lifecycle: Runs a 90-day batch inbox scan (up to 500 messages) alongside a real-time SmsListener broadcast receiver that re-attaches automatically on foreground AppState changes.",
      "Cross-Device Deduplication & Supabase Sync: Computes a composite dedupe_key (userId|date|amount|type|ref|merchant|tail) paired with a persistent react-native-device-info device_id to prevent duplicates across scans and devices.",
      "Multi-Currency Engine (currencyService.js): Supports 20 currencies via exchangerate-api.com with a 10s AbortController timeout, 30-minute AsyncStorage rate caching, and hardcoded offline fallback rates.",
      "Bidirectional Profile & Theme Sync: SettingsContext resolves cloud/local conflicts using lastUpdate timestamps; ThemeContext persists dark/light tokens.",
    ],
    keyFeatures: [
      "Zero manual entry ledger with 11 auto-categories (food, shopping, transport, utilities, groceries, subscriptions, etc.) and 4 Indian date formats",
      "4-tab navigation (Home, Debit, Credit, Transactions) + Settings modal with date-range filters (Today, Week, Month, Custom, All)",
      "Debit & Credit analytics: Top 3 Spending Categories, Highest Credit, Salary Credits, Refunds, and Net Amount cards",
      "Multi-currency display showing original transaction currency alongside converted totals",
      "Cloud/SMS data-source switcher with manual inbox scan & sync controls",
    ],
  },
  {
    id: "ai-it-agent",
    slug: "ai-it-agent",
    tier: "also",
    filename: "ai-it-agent",
    domain: "AI-IT-agent",
    name: "AI-IT-agent",
    title: "Autonomous IT support agent",
    shortTagline: "an AI worker that clicks through an admin panel like a human.",
    tagline: "AI IT Support Agent with Browser Automation",
    metric: "GEMINI VISION · BROWSER-USE",
    metricLabel: "FASTAPI · PLAYWRIGHT",
    devCommand: "python admin_panel/main.py",
    comments: [],
    techStack: ["Python", "FastAPI", "Browser-Use", "Gemini API"],
    githubUrl: "https://github.com/suryaansh132004/AI-IT-agent",
    overview:
      "An agent that handles IT workflows (user provisioning, password resets) by driving a mock admin panel in the browser from natural-language requests.",
  },
  {
    id: "cinesense",
    slug: "cinesense",
    tier: "also",
    filename: "cinesense",
    domain: "CineSense",
    name: "CineSense",
    title: "Movie review sentiment analyzer",
    shortTagline: "search a movie, get Gemini's read on what reviewers think.",
    tagline: "AI Movie Review Sentiment Analyzer",
    metric: "GEMINI 2.5 FLASH · TMDB",
    metricLabel: "NEXT.JS · TYPESCRIPT · NETLIFY",
    devCommand: "npm run dev",
    comments: [],
    techStack: ["Next.js", "TypeScript", "Tailwind", "Gemini API"],
    liveUrl: "https://cinesense132004.netlify.app",
    githubUrl: "https://github.com/suryaansh132004/cinesense",
    overview:
      "Search movies by name or IMDb ID, browse trending titles, and get AI sentiment analysis of reviews using Gemini 2.5 Flash on top of TMDB data.",
  },
  {
    id: "pluto",
    slug: "pluto",
    tier: "also",
    filename: "pluto",
    domain: "Pluto",
    name: "Pluto",
    title: "Voice assistant",
    shortTagline: "talk to it, Gemini answers, it talks back. news and weather on command.",
    tagline: "Python Voice Assistant",
    metric: "GEMINI API · VOICE I/O",
    metricLabel: "SPEECH RECOGNITION · TTS",
    devCommand: "python main.py",
    comments: [],
    techStack: ["Python", "Gemini API", "Speech recognition", "pyttsx3"],
    githubUrl: "https://github.com/suryaansh132004/Pluto",
    overview:
      "A Python voice assistant: speech recognition for input, Gemini for answers, text-to-speech for output, plus news and weather lookups.",
  },
  {
    id: "multigame",
    slug: "multigame",
    tier: "also",
    filename: "multigame",
    domain: "MultiGame",
    name: "MultiGame",
    title: "C++ console arcade",
    shortTagline: "a menu-driven launcher for classic console games.",
    tagline: "C++ Console Games Launcher",
    metric: "4 CONSOLE GAMES",
    metricLabel: "HANGMAN · TIC-TAC-TOE · BINGO · RPS",
    devCommand: "g++ main.cpp -o multigame",
    comments: [],
    techStack: ["C++"],
    githubUrl: "https://github.com/suryaansh132004/MultiGame",
    overview:
      "A C++ console launcher for four games: rock-paper-scissors, hangman, tic-tac-toe and bingo.",
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === "flagship");
export const ALSO_SHIPPED = PROJECTS.filter((p) => p.tier === "also");

/** Where a project row/chip should go: case study for flagships, GitHub otherwise. */
export const projectHref = (p: Project): string =>
  p.tier === "flagship" ? `/projects/${p.slug}` : (p.githubUrl ?? p.liveUrl ?? "#");
