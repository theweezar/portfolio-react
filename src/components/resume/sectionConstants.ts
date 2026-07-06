export const SECTION_ORDER = [
  "personal",
  "profile",
  "techSkills",
  "experience",
  "achievements",
  "softSkills",
  "education",
  "certifications",
  "projects",
] as const;

export type SectionId = (typeof SECTION_ORDER)[number];

export const NO_BREAK_SECTIONS = new Set<SectionId>(["experience", "projects"]);
