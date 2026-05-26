export type ProjectStatus = "live" | "beta" | "building" | "research";

export const projectStatusText: Record<ProjectStatus, string> = {
  live: "已上线",
  beta: "内测中",
  building: "开发中",
  research: "研究中",
};

export const projectStatusClass: Record<ProjectStatus, string> = {
  live: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  beta: "border-primary/40 bg-primary/10 text-primary",
  building: "border-amber-300/40 bg-amber-300/10 text-amber-200",
  research: "border-violet-300/40 bg-violet-300/10 text-violet-200",
};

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
  avatar?: string;
  content: string;
  rating: number;
}

export interface StatData {
  value: number;
  label: string;
  suffix: string;
  iconKey: string;
}

export interface ExpertiseData {
  title: string;
  description: string;
  count: number;
  suffix: string;
  label: string;
  iconKey: string;
}
