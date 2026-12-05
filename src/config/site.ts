/**
 * Site-wide config. Edit values here, not in components.
 */

/** Text shown in the bottom status bar. Set AVAILABLE=false to flip the dot grey. */
export const AVAILABILITY = {
  available: true,
  text: "available for internships",
} as const;

export const CONTACT = {
  email: "suryaanshguleria@gmail.com",
  github: "https://github.com/suryaansh132004",
  linkedin: "https://www.linkedin.com/in/suryaanshguleria/",
  cv: "/CV.pdf",
} as const;

/**
 * Confirmed from the CV (Incture, frontend developer intern).
 * TODO: the CV prints "June '27 - Aug '27" while the README card says 2026. Confirm which is right.
 */
export const INTERNSHIPS = 1;

/** Lighthouse score claimed on the CV (Connekt: 100/100 performance). */
export const LIGHTHOUSE_SCORE = 100;
