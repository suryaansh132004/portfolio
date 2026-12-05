/**
 * Evidence-matrix data. Edit ONLY this file to change the skills matrix.
 *
 * Every dot below was checked against the actual repos (package.json, imports,
 * file extensions, READMEs) or the CV. If it isn't in `usedIn`, it isn't claimed.
 *
 * - `usedIn` -> filled cell: ● (project) or ◆ (job), counted.
 * - `certId` -> skill backed by a certificate (id from data/certificates.ts); shows a `cert` tag that jumps to it.
 */
import { PROJECTS, projectHref } from "@/data/projects";

export type ProjectId =
  | "vishambrio"
  | "incture"
  | "connekt"
  | "dhantracker"
  | "llm-bias-audit"
  | "parkinsons"
  | "ai-it-agent"
  | "cinesense"
  | "pluto"
  | "multigame";

export interface MatrixProject {
  id: ProjectId;
  /** Short label shown on the rotated header. */
  label: string;
  kind: "project" | "job";
  /** Where chips link to. Internal route, GitHub URL, or undefined (e.g. Incture). */
  href?: string;
}

export type SkillCategory = "languages" | "frontend" | "backend" | "ai" | "tools";

export interface Skill {
  name: string;
  category: SkillCategory;
  usedIn: ProjectId[];
  /** id of the entry in data/certificates.ts that backs this skill (renders a `cert` tag). */
  certId?: string;
}

export const CATEGORY_ORDER: SkillCategory[] = [
  "languages",
  "frontend",
  "backend",
  "ai",
  "tools",
];

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  languages: "LANGUAGES",
  frontend: "FRONTEND",
  backend: "BACKEND & DATA",
  ai: "AI / ML",
  tools: "TOOLS",
};

const hrefFor = (id: ProjectId): string | undefined => {
  const p = PROJECTS.find((x) => x.id === id);
  return p ? projectHref(p) : undefined;
};

export const matrixProjects: MatrixProject[] = [
  { id: "vishambrio", label: "Vishambrio", kind: "job", href: hrefFor("vishambrio") },
  { id: "incture", label: "Incture", kind: "job" },
  { id: "connekt", label: "Connekt", kind: "project", href: hrefFor("connekt") },
  { id: "dhantracker", label: "DhanTracker", kind: "project", href: hrefFor("dhantracker") },
  { id: "llm-bias-audit", label: "LLM Bias Audit", kind: "project", href: hrefFor("llm-bias-audit") },
  { id: "parkinsons", label: "Parkinson's ML", kind: "project", href: hrefFor("parkinsons") },
  { id: "ai-it-agent", label: "AI-IT-agent", kind: "project", href: hrefFor("ai-it-agent") },
  { id: "cinesense", label: "CineSense", kind: "project", href: hrefFor("cinesense") },
  { id: "pluto", label: "Pluto", kind: "project", href: hrefFor("pluto") },
  { id: "multigame", label: "MultiGame", kind: "project", href: hrefFor("multigame") },
];

export const skills: Skill[] = [
  // LANGUAGES
  { name: "TypeScript", category: "languages", usedIn: ["vishambrio", "connekt", "dhantracker", "cinesense"] },
  { name: "JavaScript", category: "languages", usedIn: ["incture", "dhantracker", "ai-it-agent"] },
  { name: "Python", category: "languages", usedIn: ["llm-bias-audit", "parkinsons", "ai-it-agent", "pluto"] },
  { name: "C++", category: "languages", usedIn: ["multigame"] },
  { name: "SQL", category: "languages", usedIn: [], certId: "learnquest-oracle-sql" },
  { name: "HTML / CSS", category: "languages", usedIn: ["vishambrio", "connekt", "ai-it-agent", "cinesense"] },
  { name: "Kotlin", category: "languages", usedIn: [], certId: "meta-kotlin" },

  // FRONTEND
  { name: "React", category: "frontend", usedIn: ["vishambrio", "connekt", "dhantracker", "cinesense"] },
  { name: "Next.js", category: "frontend", usedIn: ["vishambrio", "connekt", "cinesense"] },
  { name: "React Native", category: "frontend", usedIn: ["dhantracker"] },
  { name: "Tailwind CSS", category: "frontend", usedIn: ["vishambrio", "connekt", "cinesense"] },
  { name: "SAP UI5", category: "frontend", usedIn: ["incture"] },
  { name: "GSAP", category: "frontend", usedIn: ["connekt"] },
  { name: "Framer Motion", category: "frontend", usedIn: ["connekt", "cinesense"] },

  // BACKEND & DATA
  { name: "Supabase (RLS/CDC)", category: "backend", usedIn: ["vishambrio", "connekt", "dhantracker"] },
  { name: "Firebase", category: "backend", usedIn: ["connekt"] },
  { name: "PostgreSQL", category: "backend", usedIn: ["vishambrio", "connekt"] },
  { name: "REST APIs", category: "backend", usedIn: ["dhantracker", "ai-it-agent", "cinesense", "pluto"] },
  { name: "OData", category: "backend", usedIn: ["incture"] },
  { name: "Razorpay", category: "backend", usedIn: [] }, // TODO: no Razorpay code in the vishambrio checkout; add "vishambrio" once confirmed

  // AI / ML
  { name: "PyTorch", category: "ai", usedIn: ["llm-bias-audit"] },
  { name: "Hugging Face (DeBERTa-v3)", category: "ai", usedIn: ["llm-bias-audit"] },
  { name: "spaCy", category: "ai", usedIn: ["llm-bias-audit"] },
  { name: "PyMC", category: "ai", usedIn: ["llm-bias-audit"] },
  { name: "scikit-learn", category: "ai", usedIn: ["llm-bias-audit", "parkinsons"] },
  { name: "Gemini API", category: "ai", usedIn: ["ai-it-agent", "cinesense", "pluto"] },
  { name: "Speech recognition / TTS", category: "ai", usedIn: ["pluto"] },

  // TOOLS
  {
    name: "Git / GitHub",
    category: "tools",
    usedIn: [
      "vishambrio",
      "connekt",
      "dhantracker",
      "llm-bias-audit",
      "ai-it-agent",
      "cinesense",
      "pluto",
      "multigame",
    ],
  },
  { name: "Vercel", category: "tools", usedIn: ["connekt"] },
  { name: "Netlify", category: "tools", usedIn: ["cinesense"] },
  { name: "Android Studio", category: "tools", usedIn: [] },
];
