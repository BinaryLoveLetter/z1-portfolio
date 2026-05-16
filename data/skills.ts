import { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    category: "AI & 生成式艺术",
    items: [
      { name: "Stable Diffusion", level: 95, years: 3 },
      { name: "Midjourney", level: 90, years: 2 },
      { name: "DALL-E", level: 85, years: 2 },
      { name: "Prompt Engineering", level: 95, years: 3 },
      { name: "AI 艺术工作流", level: 90, years: 3 },
    ],
  },
  {
    category: "前端开发",
    items: [
      { name: "React", level: 95, years: 5 },
      { name: "Next.js", level: 90, years: 3 },
      { name: "TypeScript", level: 90, years: 4 },
      { name: "Tailwind CSS", level: 95, years: 3 },
      { name: "Framer Motion", level: 85, years: 2 },
    ],
  },
  {
    category: "桌面应用开发",
    items: [
      { name: "Electron", level: 85, years: 4 },
      { name: "Python", level: 90, years: 6 },
      { name: "PyQt", level: 80, years: 3 },
      { name: "Tkinter", level: 75, years: 4 },
      { name: "跨平台开发", level: 85, years: 4 },
    ],
  },
  {
    category: "其他技术",
    items: [
      { name: "Node.js", level: 85, years: 5 },
      { name: "API 集成", level: 90, years: 5 },
      { name: "Git", level: 90, years: 7 },
      { name: "UI/UX 设计", level: 80, years: 4 },
      { name: "性能优化", level: 85, years: 5 },
    ],
  },
];
