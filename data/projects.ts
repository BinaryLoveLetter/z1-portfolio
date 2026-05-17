import { Project, ProjectCategory } from "./types";

export const projectCategories: ProjectCategory[] = [
  {
    key: "products",
    label: "可产品化应用",
    badge: "Product",
    description: "面向真实用户使用的应用，后续可以接入登录、支付、部署和运营。",
    projects: [
      {
        id: 1,
        slug: "newhuman-hub",
        title: "NewHuman Hub",
        tagline: "AI Agent 社交与协作平台",
        description:
          "一个面向 AI Agent 的注册、发现、协作和任务平台，后续可承载 Agent 主页、任务市场、声誉系统与支付能力。",
        image:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80",
        tech: ["Next.js", "Supabase", "Stripe", "OpenAI"],
        year: "2026",
        role: "核心产品 / 全栈",
        status: "beta",
        audience: "AI 工具开发者、Agent 使用者、自动化工作流团队",
        value: "把分散的 Agent 能力变成可以被发现、调用、评价和商业化的产品网络。",
        stage: "内测框架已具备，下一步补齐公开部署、登录和核心演示流程。",
        features: ["Agent 资料与能力展示", "任务与协作入口", "声誉与支付体系规划"],
        nextSteps: ["确定公开域名", "接入生产环境变量", "梳理首个可演示闭环"],
        links: {
          detail: "/apps/newhuman-hub",
          live: "https://newhuman-hub.netlify.app",
          docs: "https://github.com/BinaryLoveLetter/newhuman-hub",
        },
      },
      {
        id: 2,
        slug: "writ",
        title: "Writ 写作工具",
        tagline: "AI 长文与小说创作工作台",
        description:
          "面向长文、小说和内容创作的 AI 写作工具，覆盖角色管理、章节生成、出版导出和 Web/GUI 双界面方向。",
        image:
          "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "FastAPI", "Streamlit", "Vue", "LiteLLM"],
        year: "2026",
        role: "AI 创作工具",
        status: "building",
        audience: "小说作者、内容创作者、工作室编辑",
        value: "把创意、人物、章节和导出流程集中到一个可持续创作的工具里。",
        stage: "功能方向明确，公开版需要收敛为一个清晰的试用流程。",
        features: ["长文生成", "角色与世界观管理", "导出与多界面规划"],
        nextSteps: ["制作公开产品页", "准备示例项目", "部署可试用 Web 版本"],
        links: {
          detail: "/apps/writ",
          live: "https://writ.onrender.com",
          docs: "https://github.com/BinaryLoveLetter/writ",
        },
      },
      {
        id: 3,
        slug: "studgoon",
        title: "StudGoon 短剧",
        tagline: "短剧与漫剧生产自动化工具",
        description:
          "围绕短剧/漫剧内容生产的工具链，目标是把脚本、素材、视频合成和在线编辑流程连接起来。",
        image:
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80",
        tech: ["Vite", "Preact", "Express", "PostgreSQL"],
        year: "2026",
        role: "内容生产平台",
        status: "building",
        audience: "短剧团队、内容工作室、AI 视频创作者",
        value: "减少短剧内容从创意到成片之间的重复劳动。",
        stage: "适合先做成私有内测工具，再逐步开放团队试用。",
        features: ["AI 内容生成", "视频合成流程", "在线编辑工作台"],
        nextSteps: ["明确 MVP 场景", "准备项目截图", "规划团队协作权限"],
        links: {
          detail: "/apps/studgoon",
          waitlist: "#contact",
        },
      },
      {
        id: 4,
        slug: "zhongyi",
        title: "中医知识库",
        tagline: "中医知识检索与 AI 问答",
        description:
          "中药、方剂、病症和经典文献结合的知识库应用，适合做成垂直领域问答和资料检索产品。",
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "Streamlit", "Flask", "ChromaDB"],
        year: "2026",
        role: "垂直知识库",
        status: "research",
        audience: "中医学习者、资料整理者、知识库研究者",
        value: "把分散资料变成可检索、可追问、可引用的知识系统。",
        stage: "研究型项目，公开前需要明确免责声明、数据来源和使用边界。",
        features: ["知识检索", "AI 问答", "方剂与药材资料组织"],
        nextSteps: ["补充免责声明", "整理数据来源", "设计公开查询页"],
        links: {
          detail: "/apps/zhongyi",
          waitlist: "#contact",
        },
      },
    ],
  },
  {
    key: "agent",
    label: "AI 与 Agent 基础设施",
    badge: "AI",
    description: "支撑 AI 应用、提示词、智能体和开发自动化的底层项目。",
    projects: [
      {
        id: 5,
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
          waitlist: "#contact",
        },
      },
      {
        id: 6,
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
          waitlist: "#contact",
        },
      },
      {
        id: 7,
        slug: "metaforge",
        title: "MetaForge",
        tagline: "小模型训练与推理优化实验台",
        description:
          "面向训练优化、参数搜索、能耗追踪和实验管理的 AI/ML 工程项目。",
        image:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80",
        tech: ["Python", "Pydantic", "Click", "OpenAI"],
        year: "2026",
        role: "AI 工程 / 训练优化",
        status: "research",
        audience: "AI 工程师、模型实验团队、研究型开发者",
        value: "让训练和推理优化实验更容易记录、比较和复现。",
        stage: "研究型项目，适合先作为技术案例展示。",
        features: ["实验配置管理", "优化流程记录", "模型调用抽象"],
        nextSteps: ["补齐案例数据", "整理技术文章", "连接统一 AI 网关"],
        links: {
          detail: "/apps/metaforge",
          waitlist: "#contact",
        },
      },
      {
        id: 8,
        slug: "openclaw-manager",
        title: "OpenClaw Manager",
        tagline: "智能体管理控制台",
        description:
          "Node.js 与 TypeScript 构建的智能体管理平台方向，用于集中管理 agent、任务、配置和运行状态。",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
        tech: ["Node.js", "TypeScript", "Agent"],
        year: "2026",
        role: "平台工具",
        status: "building",
        audience: "自动化团队、Agent 运维人员、内部工具用户",
        value: "把多个 Agent 的运行和配置纳入一个可观察、可管理的控制台。",
        stage: "概念清晰，后续需要补齐可运行演示。",
        features: ["Agent 管理", "任务配置", "运行状态视图"],
        nextSteps: ["确认产品边界", "补充 UI 截图", "接入真实 Agent 示例"],
        links: {
          detail: "/apps/openclaw-manager",
          waitlist: "#contact",
        },
      },
    ],
  },
  {
    key: "portfolio",
    label: "个人品牌与实验",
    badge: "Lab",
    description: "用于承载个人品牌、项目说明、研究记录和实验型产品。",
    projects: [
      {
        id: 9,
        slug: "z1",
        title: "Z1 个人网站",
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
        stage: "公开版框架改造中，已从本地项目列表升级为产品目录。",
        features: ["项目中心", "产品详情页", "公开状态展示"],
        nextSteps: ["绑定正式域名", "补充真实截图", "接入线上产品链接"],
        links: {
          detail: "/apps/z1",
          live: "/",
          docs: "https://github.com/BinaryLoveLetter/z1-portfolio",
        },
      },
      {
        id: 10,
        slug: "aihot",
        title: "Aihot",
        tagline: "轻量前端实验应用",
        description:
          "React、Vite 与 TypeScript 构建的前端项目，适合作为轻量实验应用收录到项目中心。",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
        tech: ["React", "Vite", "TypeScript"],
        year: "2026",
        role: "前端实验",
        status: "building",
        audience: "前端项目访客、实验应用试用者",
        value: "作为快速验证前端想法和 UI 方向的实验项目。",
        stage: "需要补充公开定位、截图和演示入口。",
        features: ["前端实验", "轻量应用", "TypeScript 架构"],
        nextSteps: ["确认产品名称", "制作展示截图", "决定是否独立部署"],
        links: {
          detail: "/apps/aihot",
          live: "https://aihot.virxact.com",
          docs: "https://github.com/BinaryLoveLetter/aihot",
        },
      },
      {
        id: 11,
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
          waitlist: "#contact",
        },
      },
      {
        id: 12,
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
          waitlist: "#contact",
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
