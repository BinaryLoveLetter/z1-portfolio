import { Project, ProjectCategory } from "./types";

export const projectCategories: ProjectCategory[] = [
  {
    key: "products",
    label: "已上线项目",
    badge: "Live",
    description:
      "已经完成部署或可以公开访问的项目，用户可以从个人主页直接进入体验。",
    projects: [
      {
        id: 1,
        slug: "newhuman-hub",
        title: "NewHuman Hub",
        tagline: "AI Agent 社交与协作平台",
        description:
          "面向 AI Agent 的注册、发现、协作和任务平台，已接入 Supabase，并支持 Agent 资料、任务、声誉和管理能力的持续扩展。",
        image:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80",
        tech: ["Next.js", "Supabase", "Stripe", "OpenAI"],
        year: "2026",
        role: "核心产品 / 全栈",
        status: "live",
        audience: "AI 工具开发者、Agent 使用者、自动化工作流团队",
        value:
          "把分散的 Agent 能力变成可以被发现、调用、评价和商业化的产品网络。",
        stage:
          "已部署到生产域名，当前以登录用户体验和 Agent 管理能力为主。",
        features: ["Agent 资料展示", "任务与协作入口", "Supabase 登录与数据管理"],
        nextSteps: ["补充公开演示内容", "完善用户引导", "继续扩展 Agent 审查能力"],
        links: {
          detail: "/apps/newhuman-hub",
          live: "https://hub.lzq0325.icu",
        },
      },
      {
        id: 2,
        slug: "writ",
        title: "Writ 写作工具",
        tagline: "AI 长文与小说创作工作台",
        description:
          "面向长文、小说和内容创作的 AI 写作工具，覆盖角色管理、章节生成、参考库、导出和 Web/API 工作流。",
        image:
          "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "FastAPI", "Vue", "LiteLLM", "Supabase"],
        year: "2026",
        role: "AI 创作工具",
        status: "live",
        audience: "小说作者、内容创作者、工作室编辑",
        value:
          "把创意、人物、章节、参考库和导出流程集中到一个可持续创作的工具里。",
        stage:
          "已完成 Web/API 部署和参考库迁移，普通用户可用公共访问入口，LLM Key 由用户自行配置。",
        features: ["长文生成", "角色与世界观管理", "参考库检索", "导出与发布检查"],
        nextSteps: ["复核线上域名稳定性", "补充示例小说", "优化公开用户引导"],
        links: {
          detail: "/apps/writ",
          live: "https://writ.onrender.com",
        },
      },
      {
        id: 3,
        slug: "studgoon",
        title: "StudGoon 短剧工具",
        tagline: "短剧、漫剧与商品图生产工具",
        description:
          "围绕短剧、漫剧和商品图内容生产的工具链，支持脚本、素材、商品图接单、视频合成和在线编辑等工作流。",
        image:
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80",
        tech: ["Vite", "Preact", "IndexedDB", "RunningHub"],
        year: "2026",
        role: "内容生产平台",
        status: "live",
        audience: "短剧团队、内容工作室、AI 视频创作者、商品图接单用户",
        value: "减少内容从创意到交付之间的重复劳动，让用户用自己的 API Key 完成真实调用。",
        stage:
          "已部署到 Netlify 并绑定正式子域名，商品图接单入口已加入导航。",
        features: ["AI 内容生成", "商品图接单区", "视频合成流程", "用户自带 API Key"],
        nextSteps: ["补充线上使用说明", "继续验证真实 API 调用链路", "优化移动端体验"],
        links: {
          detail: "/apps/studgoon",
          live: "https://studgoon.lzq0325.icu",
        },
      },
      {
        id: 4,
        slug: "aihot",
        title: "Aihot",
        tagline: "AI 热点聚合与趋势观察",
        description:
          "React、Vite 与 TypeScript 构建的 AI 热点项目，用于聚合、展示和追踪 AI 相关信息流。",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
        tech: ["React", "Vite", "TypeScript", "Supabase"],
        year: "2026",
        role: "前端产品 / 数据聚合",
        status: "live",
        audience: "AI 信息关注者、趋势研究者、内容运营者",
        value: "把分散的 AI 热点信息整理成更容易浏览、筛选和追踪的在线工具。",
        stage: "已完成部署排查和健康检查，线上入口使用已配置域名。",
        features: ["AI 热点列表", "RSS/数据源聚合", "Supabase 数据存储"],
        nextSteps: ["继续优化数据源质量", "完善去重逻辑", "增加更多筛选维度"],
        links: {
          detail: "/apps/aihot",
          live: "https://aihot.virxact.com",
        },
      },
    ],
  },
  {
    key: "building",
    label: "开发中项目",
    badge: "Build",
    description:
      "已经有明确方向，但还不适合让公开用户直接使用的项目。当前先展示定位和进度。",
    projects: [
      {
        id: 5,
        slug: "zhongyi",
        title: "中医知识库",
        tagline: "中医知识检索与 AI 问答",
        description:
          "结合中药、方剂、病症和经典文献的知识库应用，适合做成垂直领域问答和资料检索产品。",
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "Streamlit", "Flask", "ChromaDB"],
        year: "2026",
        role: "垂直知识库",
        status: "building",
        audience: "中医学习者、资料整理者、知识库研究者",
        value: "把分散资料变成可检索、可追问、可引用的知识系统。",
        stage: "公开前需要明确免责声明、数据来源和使用边界。",
        features: ["知识检索", "AI 问答", "方剂与药材资料组织"],
        nextSteps: ["补充免责声明", "整理数据来源", "设计公开查询页"],
        links: {
          detail: "/apps/zhongyi",
          waitlist: "#contact-form",
        },
      },
      {
        id: 6,
        slug: "agentprompt",
        title: "AgentPrompt",
        tagline: "提示词优化与 Agent 协议实验",
        description:
          "围绕提示词优化、A2A/MCP 协议和 Gradio/FastAPI 交互界面的 AI 工具项目。",
        image:
          "https://images.unsplash.com/photo-1676299081847-824916de030a?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "FastAPI", "Pydantic", "Gradio"],
        year: "2026",
        role: "AI 工具 / 后端服务",
        status: "building",
        audience: "Prompt 工程师、Agent 开发者、AI 产品团队",
        value: "把提示词调试、优化和协议实验沉淀成可复用工具。",
        stage: "适合作为内部工具先稳定，再开放为开发者工具。",
        features: ["提示词优化", "协议实验", "可视化调试界面"],
        nextSteps: ["整理核心用例", "增加示例任务", "准备开发者文档"],
        links: {
          detail: "/apps/agentprompt",
          waitlist: "#contact-form",
        },
      },
      {
        id: 7,
        slug: "alaric",
        title: "Alaric",
        tagline: "AI 编程智能体与工具链",
        description:
          "覆盖 Go 服务、React 前端、TUI、MCP 协议、LSP 集成和插件系统的 AI 编程智能体项目。",
        image:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
        tech: ["Go", "React", "Bubble Tea", "SQLite"],
        year: "2026",
        role: "Agent 工程",
        status: "building",
        audience: "开发者、自动化工程团队、AI 编程工具用户",
        value: "把编程辅助能力从单次对话推进到可扩展的工具链系统。",
        stage: "技术展示价值高，公开版需要先收敛一个稳定演示场景。",
        features: ["TUI 工作流", "MCP 集成", "插件式扩展"],
        nextSteps: ["确定演示脚本", "制作架构说明", "补齐安装与使用文档"],
        links: {
          detail: "/apps/alaric",
          waitlist: "#contact-form",
        },
      },
      {
        id: 8,
        slug: "bofang-browser",
        title: "播放浏览器",
        tagline: "隐私优先的桌面浏览器实验",
        description:
          "Electron、React、Vite 与 Python AI 结合的桌面浏览器项目，适合作为桌面端产品方向展示。",
        image:
          "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80",
        tech: ["Electron", "React", "Vite", "Python AI"],
        year: "2026",
        role: "桌面应用",
        status: "building",
        audience: "桌面工具用户、隐私浏览需求用户、自动化用户",
        value: "探索更私密、更自动化的桌面浏览体验。",
        stage: "公开前需要准备安装包、权限说明和安全边界。",
        features: ["桌面浏览器", "AI 辅助能力", "自动化工作流"],
        nextSteps: ["准备下载页", "补充安全说明", "制作演示视频"],
        links: {
          detail: "/apps/bofang-browser",
          waitlist: "#contact-form",
        },
      },
    ],
  },
  {
    key: "portfolio",
    label: "个人网站与实验",
    badge: "Lab",
    description: "用于承载个人品牌、项目说明、研究记录和实验型产品。",
    projects: [
      {
        id: 9,
        slug: "z1",
        title: "BinaryLoveLetter",
        tagline: "个人品牌与项目中心",
        description:
          "当前个人网站本体，用于统一展示项目、能力、联系方式和可产品化项目入口。",
        image:
          "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop&q=80",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
        year: "2026",
        role: "个人品牌 / 项目门户",
        status: "live",
        audience: "访客、潜在用户、合作方、项目评审者",
        value: "把所有项目从本地目录升级成可理解、可访问、可继续转化的公开入口。",
        stage: "正在把已部署项目逐步加入正式项目列表。",
        features: ["项目中心", "产品详情页", "公开状态展示"],
        nextSteps: ["补充真实截图", "接入更多线上项目", "持续优化产品说明"],
        links: {
          detail: "/apps/z1",
          live: "/",
        },
      },
      {
        id: 10,
        slug: "metaforge",
        title: "MetaForge",
        tagline: "小模型训练与推理优化实验台",
        description:
          "面向训练优化、参数搜索、能耗追踪和实验管理的 AI/ML 工程项目。",
        image:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "Pydantic", "PyTorch", "Ray"],
        year: "2026",
        role: "AI 工程 / 训练优化",
        status: "building",
        audience: "AI 工程师、模型实验团队、研究型开发者",
        value: "让训练和推理优化实验更容易记录、比较和复现。",
        stage: "研究型项目，适合先作为技术案例展示。",
        features: ["实验配置管理", "优化流程记录", "模型调用抽象"],
        nextSteps: ["补齐案例数据", "整理技术文章", "连接统一 AI 网关"],
        links: {
          detail: "/apps/metaforge",
          waitlist: "#contact-form",
        },
      },
      {
        id: 11,
        slug: "solitary-memo",
        title: "Solitary Memo",
        tagline: "移动端备忘与记录应用",
        description:
          "移动端备忘与记录类应用项目，适合作为个人产品矩阵里的移动端方向。",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
        tech: ["Mobile", "APK", "Product"],
        year: "2026",
        role: "移动应用",
        status: "building",
        audience: "移动端记录工具用户",
        value: "提供轻量、私人的记录体验。",
        stage: "需要补充应用截图、下载方式和隐私说明。",
        features: ["备忘记录", "移动端体验", "轻量产品"],
        nextSteps: ["准备应用截图", "整理下载入口", "补充隐私政策"],
        links: {
          detail: "/apps/solitary-memo",
          waitlist: "#contact-form",
        },
      },
    ],
  },
];

export const allProjects: Project[] = projectCategories.flatMap((category) =>
  category.projects.map((project) => ({
    ...project,
    links: {
      ...project.links,
      detail: project.links.detail || `/apps/${project.slug}`,
    },
  }))
);

export function getProjectBySlug(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}
