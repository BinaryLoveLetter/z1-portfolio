export type ProjectStatus = "live" | "beta" | "building" | "research";

export interface Project {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tech: string[];
  year: string;
  role: string;
  status: ProjectStatus;
  audience: string;
  value: string;
  stage: string;
  features: string[];
  nextSteps: string[];
  links: {
    detail: string;
    live?: string;
    waitlist?: string;
    docs?: string;
  };
}

export interface ProjectCategory {
  key: string;
  label: string;
  badge: string;
  description: string;
  projects: Project[];
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface SkillItem {
  name: string;
  level: number;
  years: number;
}

export interface SocialLink {
  name: string;
  href: string;
  color: string;
}

export interface Experience {
  year: string;
  title: string;
  company: string;
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Stat {
  value: number;
  label: string;
  suffix: string;
}

export interface Expertise {
  title: string;
  description: string;
  count: number;
  suffix: string;
  label: string;
}
