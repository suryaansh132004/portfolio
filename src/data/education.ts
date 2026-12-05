/**
 * Education entries (most recent first). Edit ONLY this file.
 * Optional fields are omitted from the card when blank.
 *
 * TODO (you): fill in `cgpa` for Manipal, and board / year / score for Class X.
 * Class XII board + year come from the CV (CBSE, school years 2017 – 2022).
 */
export interface EducationEntry {
  id: string;
  institution: string;
  /** Degree or class, e.g. "B.Tech, Computer Science & Engineering" or "Class XII". */
  program: string;
  board?: string;
  years?: string;
  cgpa?: string;
  score?: string;
  kind: "university" | "school";
}

export const education: EducationEntry[] = [
  {
    id: "manipal",
    institution: "Manipal Institute of Technology, Bengaluru",
    program: "B.Tech, Computer Science & Engineering",
    years: "2023 – 2027",
    cgpa: undefined, // TODO: e.g. "8.xx"
    kind: "university",
  },
  {
    id: "aps-xii",
    institution: "Army Public School, Pune",
    program: "Class XII",
    board: "CBSE",
    years: "2022",
    score: undefined, // TODO
    kind: "school",
  },
  {
    id: "aps-x",
    institution: "Army Public School, Pune",
    program: "Class X",
    board: undefined, // TODO
    years: undefined, // TODO
    score: undefined, // TODO
    kind: "school",
  },
];
