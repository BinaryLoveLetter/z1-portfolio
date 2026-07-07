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
  gallery?: string[];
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

export type CreationKind = "image" | "book" | "video" | "resume";

export type CreationStatus = "published" | "draft" | "featured";

export const creationKindText: Record<CreationKind, string> = {
  image: "图片作品",
  book: "书与长文",
  video: "视频",
  resume: "简历",
};

export const creationStatusText: Record<CreationStatus, string> = {
  published: "已发布",
  draft: "准备中",
  featured: "重点展示",
};

export interface Creation {
  id: number;
  slug: string;
  kind: CreationKind;
  title: string;
  subtitle: string;
  description: string;
  coverImage?: string;
  heroImage?: string;
  socialImage?: string;
  gallery?: string[];
  videoUrl?: string;
  documentUrl?: string;
  publishedAt?: string;
  tags: string[];
  status: CreationStatus;
  bookDetails?: {
    quote?: string;
    readUrl?: string;
    stats?: Array<{
      label: string;
      value: string;
    }>;
    volumes?: Array<{
      title: string;
      description: string;
    }>;
    notes?: string[];
  };
  links: {
    detail: string;
    external?: string;
  };
}

export interface CreationCategory {
  key: string;
  label: string;
  badge: string;
  description: string;
  creations: Creation[];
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
