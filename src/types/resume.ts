export type MetaFieldName =
  | "email"
  | "phone"
  | "birthdate"
  | "address"
  | "linkedin"
  | "facebook"
  | "twitter"
  | "instagram";

export interface MetaItem {
  name: MetaFieldName;
  value: string;
}

export interface PersonalData {
  name: string;
  position: string;
  meta: MetaItem[];
}

export interface ProfileData {
  items: string[];
}

export interface SkillGroup {
  label: string;
  list: string;
}

export interface SkillsData {
  items: SkillGroup[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  time: string;
  location: string;
  bullets: string[];
}

export interface ExperienceData {
  items: ExperienceItem[];
}

export interface AchievementItem {
  label: string;
  desc: string;
}

export interface AchievementsData {
  columns: AchievementItem[][];
}

export interface EducationItem {
  major: string;
  school: string;
  date: string;
}

export interface EducationData {
  items: EducationItem[];
}

export interface CertificationItem {
  name: string;
  url: string;
  company: string;
}

export interface CertificationsData {
  items: CertificationItem[];
}

export interface ProjectItem {
  role: string;
  time: string;
  location: string;
  url?: string;
  listTitle?: string;
  bullets: string[];
}

export interface ProjectsData {
  items: ProjectItem[];
}

export interface ResumeData {
  personal: PersonalData;
  profile: ProfileData;
  techSkills: SkillsData;
  experience: ExperienceData;
  achievements: AchievementsData;
  softSkills: SkillsData;
  education: EducationData;
  certifications: CertificationsData;
  projects: ProjectsData;
}

export type SectionId = keyof ResumeData;
