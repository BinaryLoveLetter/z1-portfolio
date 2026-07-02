import { experiences } from "./experiences";
import { allProjects } from "./projects";
import { siteConfig } from "./site";
import { skillGroups } from "./skills";

export const resumeProfile = {
  name: siteConfig.name,
  role: "AICG 创作者 · 全栈工程师",
  location: "远程",
  email: siteConfig.email,
  github: siteConfig.github,
  summary:
    "专注 AICG 创作、全栈工程和 AI 工作流，把创意、工具和产品开发结合起来，持续构建可公开访问和可继续迭代的个人项目矩阵。",
} as const;

export const resumePdf = {
  href: "/media/resume/resume.pdf",
  available: false,
} as const;

export const resumeHighlights = [
  "AI Agent、Web 平台、桌面工具和内容生产工具的产品化开发",
  "Next.js、React、FastAPI、Electron、Python 等跨栈交付经验",
  "Stable Diffusion、Midjourney 与提示词工作流等 AICG 实践",
  "从项目定位、开发、部署到公开说明的端到端推进能力",
] as const;

export const resumeFeaturedProjects = allProjects.slice(0, 6).map((project) => ({
  slug: project.slug,
  title: project.title,
  tagline: project.tagline,
  role: project.role,
  status: project.status,
  tech: project.tech.slice(0, 4),
  href: project.links.detail,
}));

export const resumeExperienceItems = experiences;

export const resumeSkillGroups = skillGroups.map((group) => ({
  category: group.category,
  items: group.items.map((item) => item.name),
}));
