export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  year: string;
  role: string;
  result: string;
  status?: "online" | "local" | "building" | "archive";
  path?: string;
  port?: number;
  links: {
    github?: string;
    demo: string | null;
  };
}

export interface ProjectCategory {
  key: string;
  label: string;
  badge: string;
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
