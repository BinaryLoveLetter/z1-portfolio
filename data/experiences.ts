import { Experience } from "./types";

export const experiences: Experience[] = [
  {
    year: "2025 - 至今",
    title: "独立产品开发者",
    company: "NewHuman",
    location: "远程",
    description:
      "全职投入 AI 产品矩阵的规划、开发与运营，从 Agent 平台到创作工具到内容生产全链路覆盖。",
    achievements: [
      "NewHuman Hub 上线，实现 Agent 注册、发现与协作闭环",
      "Writ 写作工具完成 Web/API 部署和参考库迁移",
      "StudGoon 短剧工具绑定正式域名并开放商品图接单",
      "同时推进 7 个开发中项目的技术验证和产品迭代",
    ],
    skills: ["Next.js", "FastAPI", "Supabase", "产品运营"],
  },
  {
    year: "2023 - 2025",
    title: "AI 应用开发者",
    company: "独立 / 自由职业",
    location: "远程",
    description:
      "专注于 AI 驱动的创意工具和 Web 应用开发，将 AI 能力转化为可交付的产品。",
    achievements: [
      "搭建 AI 艺术生成工作流，覆盖 Stable Diffusion、Midjourney 等工具",
      "开发多个 AI 内容生产工具，支持脚本、素材、视频合成流程",
      "建立从提示词优化到模型调用的完整 AI 工程实践",
    ],
    skills: ["Python", "React", "AI/ML", "创意编程"],
  },
  {
    year: "2021 - 2023",
    title: "全栈开发工程师",
    company: "互联网行业",
    location: "远程",
    description:
      "参与多个 Web 和桌面应用的全栈开发，积累前后端和跨平台开发经验。",
    achievements: [
      "使用 Electron + React 构建桌面浏览器应用",
      "搭建 FastAPI 后端服务，支持 LLM 接入和 API 网关",
      "建立组件库和开发规范，提升团队协作效率",
    ],
    skills: ["Electron", "Python", "TypeScript", "Node.js"],
  },
  {
    year: "2018 - 2021",
    title: "计算机科学学士",
    company: "大学",
    location: "中国",
    description:
      "主修计算机科学，建立扎实的编程基础和工程思维。",
    achievements: [
      "系统学习数据结构、算法和软件工程",
      "参与多个课程项目和编程竞赛",
      "毕业设计获评优秀论文",
    ],
    skills: ["数据结构", "算法", "Web 开发", "软件工程"],
  },
];
