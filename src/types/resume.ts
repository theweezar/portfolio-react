export interface ContactItem {
  icon: string;
  text: string;
  href?: string;
  newTab?: boolean;
}

export interface MetaItem {
  icon: string;
  text: string;
}

export interface PersonalData {
  name: string;
  position: string;
  contacts: ContactItem[];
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
  noBreak?: boolean;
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
  noBreak?: boolean;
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

export interface PageConfig {
  maxWidth: number;
  maxHeight: number;
  paddingTop: number;
  paddingBottom: number;
}

export interface ResumeConfig {
  page: PageConfig;
  dividerHeight: number;
  sectionOrder: SectionId[];
}

export interface ResumeFile extends ResumeData {
  config: ResumeConfig;
}
