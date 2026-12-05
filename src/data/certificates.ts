/**
 * Certificates: the ONE source for the certs tab, the About chip row and the skills-matrix `cert` tags.
 * Edit ONLY this file. Order = newest first.
 *
 * Values were cross-checked against the PDFs in /public/certs (titles, dates, IDs, issuers all match).
 * Images: /public/certs/<id>.png (rendered from the PDFs, ~1200px wide).
 */

export type CertType = "coursera" | "completion";

export interface Certificate {
  id: string;
  /** Short title shown on cards and chips. */
  title: string;
  /** Exact title printed on the certificate (shown in the lightbox). */
  officialTitle: string;
  issuer: string;
  /** University / company the course is authorized by (Coursera entries). */
  partner?: string;
  /** Short mark for the monogram box, e.g. "IBM", "M", "UCSD", "LQ". */
  monogram: string;
  issueDate: string;
  credentialUrl: string;
  image: string;
  tags: string[];
  category: string;
  type: CertType;
}

export const certificates: Certificate[] = [
  {
    id: "ibm-cloud-computing",
    title: "Cloud Computing",
    officialTitle: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    monogram: "IBM",
    issueDate: "Oct 2026",
    credentialUrl: "https://skills.yourlearning.ibm.com/certificate/PLAN-2EC3A305F2C3",
    image: "/certs/ibm-cloud-computing.png",
    tags: ["Cloud", "IBM"],
    category: "Cloud",
    type: "completion",
  },
  {
    id: "ibm-generative-ai",
    title: "Generative AI",
    officialTitle: "Generative AI Essentials: From Fundamentals to Real-World Applications",
    issuer: "Coursera",
    partner: "IBM",
    monogram: "IBM",
    issueDate: "Mar 2026",
    credentialUrl: "https://coursera.org/verify/88ADNO5YSXH7",
    image: "/certs/ibm-generative-ai.png",
    tags: ["Generative AI", "IBM"],
    category: "AI",
    type: "coursera",
  },
  {
    id: "meta-ux-ui",
    title: "Principles of UX/UI Design",
    officialTitle: "Principles of UX/UI Design",
    issuer: "Coursera",
    partner: "Meta",
    monogram: "M",
    issueDate: "Jan 2025",
    credentialUrl: "https://coursera.org/verify/B1644AL0F83S",
    image: "/certs/meta-ux-ui.png",
    tags: ["UX/UI", "Design principles"],
    category: "Design",
    type: "coursera",
  },
  {
    id: "meta-kotlin",
    title: "Kotlin Programming",
    officialTitle: "Programming Fundamentals in Kotlin",
    issuer: "Coursera",
    partner: "Meta",
    monogram: "M",
    issueDate: "Sep 2024",
    credentialUrl: "https://coursera.org/verify/1LRDP3IFHVLU",
    image: "/certs/meta-kotlin.png",
    tags: ["Kotlin", "Android"],
    category: "Mobile",
    type: "coursera",
  },
  {
    id: "ucsd-algorithmic-toolbox",
    title: "Algorithmic Toolbox",
    officialTitle: "Algorithmic Toolbox",
    issuer: "Coursera",
    partner: "University of California San Diego",
    monogram: "UCSD",
    issueDate: "Mar 2024",
    credentialUrl: "https://coursera.org/verify/LVPXHU8XTXQF",
    image: "/certs/ucsd-algorithmic-toolbox.png",
    tags: ["Algorithms", "Data structures"],
    category: "Core CS",
    type: "coursera",
  },
  {
    id: "learnquest-oracle-sql",
    title: "Oracle SQL Databases",
    officialTitle: "Oracle SQL Databases (Specialization, 4 courses)",
    issuer: "Coursera",
    partner: "LearnQuest",
    monogram: "LQ",
    issueDate: "Mar 2024",
    credentialUrl: "https://coursera.org/verify/specialization/7Z5SCHXN977D",
    image: "/certs/learnquest-oracle-sql.png",
    tags: ["SQL", "Oracle", "Databases"],
    category: "Data",
    type: "coursera",
  },
];

/** Filter pills, generated from the categories actually present (order of first appearance). */
export const certCategories: string[] = Array.from(new Set(certificates.map((c) => c.category)));

/** "Meta · via Coursera" / "IBM SkillsBuild", plus the date. */
export const issuerLine = (c: Certificate): string =>
  c.partner ? `${c.partner} · via ${c.issuer}` : c.issuer;

export const findCertificate = (id: string): Certificate | undefined =>
  certificates.find((c) => c.id === id);

/** Smooth-scroll to a certificate card (resets the filter and highlights it). */
export const goToCert = (id: string): void => {
  window.dispatchEvent(new CustomEvent<string>("goto-cert", { detail: id }));
};
