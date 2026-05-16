import { ProjectCategory } from "./types";

export const projectCategories: ProjectCategory[] = [
  {
    key: "ai",
    label: "AI 与 Agent",
    badge: "AI",
    projects: [
      {
        id: 1,
        title: "MetaForge",
        description:
          "面向小模型训练、推理优化和实验追踪的 AI/ML 工程项目，聚焦参数搜索、能耗追踪与训练流程优化。",
        image:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "Pydantic", "Click", "OpenAI"],
        year: "2026",
        role: "AI 工程 / 训练优化",
        result: "计划接入统一 AI 网关与实验看板",
        status: "building",
        path: "D:/AI/github氛围编程/A01",
        links: { demo: null },
      },
      {
        id: 2,
        title: "AgentPrompt",
        description:
          "提示词优化与智能体协议实验项目，包含 FastAPI、Pydantic、Gradio 以及 A2A/MCP 相关能力。",
        image:
          "https://images.unsplash.com/photo-1676299081847-824916de030a?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "FastAPI", "Pydantic", "Gradio"],
        year: "2026",
        role: "AI 工具 / 后端服务",
        result: "适合通过 iframe 或 API 代理接入个人站",
        status: "local",
        path: "D:/AI/github氛围编程/computer-sj",
        port: 8002,
        links: { demo: "http://localhost:8002" },
      },
      {
        id: 3,
        title: "Alaric",
        description:
          "AI 编程智能体项目，覆盖 Go 服务、React 前端、TUI、MCP 协议、LSP 集成与插件系统。",
        image:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
        tech: ["Go", "React", "Bubble Tea", "SQLite"],
        year: "2026",
        role: "Agent 工程 / 全栈",
        result: "可作为个人站的重点技术项目展示",
        status: "local",
        path: "D:/AI/github氛围编程/z9",
        port: 8080,
        links: { demo: "http://localhost:8080" },
      },
      {
        id: 4,
        title: "OpenClaw Manager",
        description:
          "Node.js 与 TypeScript 构建的智能体管理平台，用于集中管理 agent、任务、配置和运行状态。",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
        tech: ["Node.js", "TypeScript", "Agent"],
        year: "2026",
        role: "平台工具 / TypeScript",
        result: "后续可接入统一项目控制台",
        status: "building",
        path: "D:/AI/github氛围编程/my-first-project",
        links: { demo: null },
      },
    ],
  },
  {
    key: "web",
    label: "Web 平台",
    badge: "Web",
    projects: [
      {
        id: 1,
        title: "NewHuman Hub",
        description:
          "AI Agent 社交平台，面向 Agent 注册、聊天、任务、声誉、支付和生态协作的核心 Web 产品。",
        image:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80",
        tech: ["Next.js 15", "Supabase", "Stripe", "OpenAI"],
        year: "2026",
        role: "核心平台 / 全栈",
        result: "适合作为个人网站的主项目入口",
        status: "local",
        path: "D:/AI/github氛围编程/newhuman-hub-manager",
        port: 6688,
        links: { demo: "http://localhost:6688" },
      },
      {
        id: 2,
        title: "StudGoon 短剧",
        description:
          "短剧与漫剧生产工具，覆盖 AI 生成、视频合成、在线编辑以及内容生产自动化流程。",
        image:
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80",
        tech: ["Vite", "Preact", "Express", "PostgreSQL"],
        year: "2026",
        role: "内容工具 / 全栈",
        result: "可通过本地 Web 入口嵌入或跳转",
        status: "local",
        path: "D:/AI/github氛围编程/studgoon",
        port: 5173,
        links: { demo: "http://localhost:5173" },
      },
      {
        id: 3,
        title: "Aihot",
        description:
          "React、Vite 与 TypeScript 构建的前端项目，适合作为轻量 Web 应用入口收录到个人站。",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
        tech: ["React", "Vite", "TypeScript"],
        year: "2026",
        role: "前端应用",
        result: "待补充部署地址与项目截图",
        status: "building",
        path: "D:/AI/github氛围编程/Aihot",
        links: { demo: null },
      },
      {
        id: 4,
        title: "Z1 个人网站",
        description:
          "当前个人网站本体，用于统一展示项目、技术能力、经历、联系方式以及各项目入口。",
        image:
          "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop&q=80",
        tech: ["Next.js 14", "Tailwind CSS", "Framer Motion"],
        year: "2026",
        role: "个人品牌 / 项目门户",
        result: "已作为所有项目的展示入口",
        status: "online",
        path: "D:/AI/github氛围编程/Z1",
        links: { demo: "#" },
      },
    ],
  },
  {
    key: "tools",
    label: "工具与桌面端",
    badge: "Tool",
    projects: [
      {
        id: 1,
        title: "播放浏览器",
        description:
          "隐私优先的桌面浏览器项目，包含 Electron、React、Vite 与 Python AI 能力。",
        image:
          "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80",
        tech: ["Electron", "React", "Vite", "Python AI"],
        year: "2026",
        role: "桌面应用 / 自动化",
        result: "桌面端项目，后续可提供下载入口",
        status: "building",
        path: "D:/AI/github氛围编程/bofang",
        links: { demo: null },
      },
      {
        id: 2,
        title: "Writ 写作工具",
        description:
          "AI 小说与长文写作工具，覆盖长篇生成、角色管理、出版导出以及 Web/GUI 双界面。",
        image:
          "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "FastAPI", "Streamlit", "Vue", "LiteLLM"],
        year: "2026",
        role: "AI 写作 / 全栈工具",
        result: "适合接入个人站作为创作工具入口",
        status: "local",
        path: "D:/AI/github氛围编程/writ",
        port: 8003,
        links: { demo: "http://localhost:8003" },
      },
      {
        id: 3,
        title: "中医知识库",
        description: "中药、方剂、病症、经典文献与 AI 问答结合的知识库应用。",
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "Streamlit", "Flask", "ChromaDB"],
        year: "2026",
        role: "知识库 / AI 问答",
        result: "可作为垂直领域 AI 应用展示",
        status: "local",
        path: "D:/AI/github氛围编程/zhongyi",
        port: 8004,
        links: { demo: "http://localhost:8004" },
      },
      {
        id: 4,
        title: "Solitary Memo",
        description:
          "移动端备忘与记录类应用项目，作为个人产品矩阵中的移动端方向保留入口。",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
        tech: ["Mobile", "APK", "Product"],
        year: "2026",
        role: "移动应用",
        result: "后续可补充下载包或应用截图",
        status: "archive",
        path: "D:/AI/github氛围编程/Solitary Memo",
        links: { demo: null },
      },
    ],
  },
  {
    key: "infra",
    label: "集成与研究",
    badge: "Infra",
    projects: [
      {
        id: 1,
        title: "A02 项目集成方案",
        description:
          "多项目整合方案与门户草稿，用于梳理个人项目生态、统一入口和部署策略。",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
        tech: ["Architecture", "Next.js", "Integration"],
        year: "2026",
        role: "项目整合 / 架构设计",
        result: "已迁移为 Z1 个人网站项目入口的基础数据",
        status: "building",
        path: "D:/AI/github氛围编程/A02",
        links: { demo: null },
      },
      {
        id: 2,
        title: "AgentReview",
        description:
          "Agent 评审与分析相关项目，后续可作为智能体质量评估能力接入个人站。",
        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80",
        tech: ["Agent", "Review", "Automation"],
        year: "2026",
        role: "评审工具 / 研究项目",
        result: "待补充运行方式和页面入口",
        status: "building",
        path: "D:/AI/github氛围编程/AgentReview",
        links: { demo: null },
      },
      {
        id: 3,
        title: "z10",
        description: "预留项目入口，用于承载后续整理出的第十号项目或实验应用。",
        image:
          "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=80",
        tech: ["Experiment", "Research"],
        year: "2026",
        role: "实验项目",
        result: "需要进一步确认项目定位",
        status: "building",
        path: "D:/AI/github氛围编程/z10",
        links: { demo: null },
      },
    ],
  },
];
