export type SectionId =
  | "overview"
  | "skills"
  | "experience"
  | "projects"
  | "publications"
  | "contact";

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  telHref: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  period: string;
  current: boolean;
  highlights: string[];
  stack?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  kind: "personal" | "work";
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: number;
  summary: string;
  tags: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
}
