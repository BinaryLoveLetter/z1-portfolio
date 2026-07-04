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
        image: "/media/projects/newhuman-hub-home.webp",
        gallery: [
          "/media/projects/newhuman-hub-home.webp",
          "/media/projects/newhuman-hub-explore.webp",
          "/media/projects/newhuman-hub-agents.webp",
          "/media/projects/newhuman-hub-agent-profile.webp",
          "/media/projects/newhuman-hub-agent-review.webp",
        ],
        tech: ["Next.js", "Supabase", "Stripe", "OpenAI"],
        year: "2026",
        role: "核心产品 / 全栈",
        status: "live",
        audience: "AI 工具开发者、Agent 使用者、自动化工作流团队",
        value:
          "把分散的 Agent 能力变成可以被发现、调用、评价和商业化的产品网络。",
        stage:
          "已补充本地主站演示截图，覆盖登录首页、Agent 探索、Agent 管理、Agent 档案和质量审查；线上域名已迁移为 newhuman.lzq0325.icu，生产静态资源仍需重新发布修复。",
        features: ["Agent 发现与推荐", "任务与协作入口", "Agent 管理与质量审查", "Supabase 登录与数据管理"],
        nextSteps: ["修复生产静态资源发布", "补充公开演示账号", "联通 Hub Manager 与主站数据"],
        links: {
          detail: "/apps/newhuman-hub",
          waitlist: "#contact-form",
        },
      },
      {
        id: 2,
        slug: "writ",
        title: "Writ 写作工具",
        tagline: "AI 长文与小说创作工作台",
        description:
          "面向长文、小说和内容创作的 AI 写作工具，覆盖角色管理、章节生成、参考库、导出和 Web/API 工作流。",
        image: "/media/projects/writ-dashboard.webp",
        gallery: [
          "/media/projects/writ-dashboard.webp",
          "/media/projects/writ-novels.webp",
          "/media/projects/writ-novel-detail.webp",
          "/media/projects/writ-novel-chapters.webp",
          "/media/projects/writ-batches.webp",
          "/media/projects/writ-help.webp",
        ],
        tech: ["Python", "FastAPI", "Vue", "LiteLLM", "Supabase"],
        year: "2026",
        role: "AI 创作工具",
        status: "live",
        audience: "小说作者、内容创作者、工作室编辑",
        value:
          "把创意、人物、章节、参考库和导出流程集中到一个可持续创作的工具里。",
        stage:
          "Web/API 本地可启动并完成书阁、书卷列表、作品详情、章节区、批量生成和帮助页截图；原 Render 线上入口当前返回 404，公开体验入口待恢复后再重新开放。",
        features: ["长文生成", "角色与世界观管理", "参考库检索", "导出与发布检查"],
        nextSteps: ["恢复 Render 线上服务", "补充示例小说", "优化公开用户引导"],
        links: {
          detail: "/apps/writ",
          waitlist: "#contact-form",
        },
      },
      {
        id: 3,
        slug: "studgoon",
        title: "StudGoon 短剧工具",
        tagline: "短剧、漫剧与商品图生产工作台",
        description:
          "围绕短剧、漫剧和商品图内容生产的工具链，把角色资产、剧本、分镜、漫画交付和商品图生成拆成可操作的生产流程。",
        image: "/media/projects/studgoon-studio-workbench.webp",
        gallery: [
          "/media/projects/studgoon-studio-workbench.webp",
          "/media/projects/studgoon-product-workbench-populated.webp",
          "/media/projects/studgoon-product-order-dashboard.webp",
          "/media/projects/studgoon-product-quality-board.webp",
          "/media/projects/studgoon-product-portfolio-tools.webp",
        ],
        tech: ["Vite", "Preact", "IndexedDB", "RunningHub"],
        year: "2026",
        role: "内容生产平台",
        status: "live",
        audience: "短剧团队、内容工作室、AI 视频创作者、商品图接单用户",
        value: "把分散的 AI 生成步骤沉淀成可复用的项目工作台，降低批量内容生产的组织成本。",
        stage:
          "本地短剧漫剧工作台和商品图接单区可演示；原正式子域名当前 DNS 解析失败，公开体验入口待域名恢复后再重新开放。",
        features: ["角色资产管理", "剧本与分镜工作流", "漫画交付流程", "商品图接单区"],
        nextSteps: ["修复正式子域名 DNS", "补充商品图示例项目", "继续验证真实 API 调用链路"],
        links: {
          detail: "/apps/studgoon",
          waitlist: "#contact-form",
        },
      },
      {
        id: 4,
        slug: "aihot",
        title: "Aihot",
        tagline: "AI 热点聚合与趋势观察",
        description:
          "实时追踪 AI 圈热点、日报和 Agent 接入能力的情报面板，用于聚合、展示和筛选 AI 相关信息流。",
        image: "/media/projects/aihot-dashboard.webp",
        gallery: [
          "/media/projects/aihot-dashboard.webp",
          "/media/projects/aihot-hotspot-list.webp",
          "/media/projects/aihot-hotspot-detail.webp",
        ],
        tech: ["React", "Vite", "TypeScript", "Express"],
        year: "2026",
        role: "前端产品 / 数据聚合",
        status: "live",
        audience: "AI 产品开发者、内容研究者、趋势观察者",
        value: "把分散的 AI 动态整理成可筛选、可接入、可复用的数据面板。",
        stage: "已完成本地前后端演示和安全本地后端健康检查；原线上入口当前解析异常并不可访问，公开体验入口待恢复后再开放。",
        features: ["AI 热点列表", "分类与时间筛选", "日报与趋势观察", "Agent 接入说明"],
        nextSteps: ["恢复线上域名解析和服务", "确认线上数据源和抓取策略", "完善去重逻辑"],
        links: {
          detail: "/apps/aihot",
          waitlist: "#contact-form",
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
        image: "/media/projects/zhongyi-dashboard.webp",
        gallery: [
          "/media/projects/zhongyi-dashboard.webp",
          "/media/projects/zhongyi-herbs.webp",
          "/media/projects/zhongyi-formulas.webp",
          "/media/projects/zhongyi-diseases.webp",
        ],
        tech: ["Python", "Streamlit", "Flask", "ChromaDB"],
        year: "2026",
        role: "垂直知识库",
        status: "building",
        audience: "中医学习者、资料整理者、知识库研究者",
        value: "把分散资料变成可检索、可追问、可引用的知识系统。",
        stage:
          "Streamlit 知识库首页、中药材、方剂和病症数据页可本地演示；公开前需要修复向量检索依赖，并明确免责声明、数据来源和使用边界。",
        features: ["中药材管理", "方剂资料组织", "病症条目整理", "知识库仪表盘"],
        nextSteps: ["修复智能搜索依赖", "补充免责声明", "整理数据来源", "设计公开查询页"],
        links: {
          detail: "/apps/zhongyi",
          waitlist: "#contact-form",
        },
      },
      {
        id: 6,
        slug: "agentprompt",
        title: "AgentPrompt 智联提示协议",
        tagline: "提示词优化、诊断与 Agent 协议实验",
        description:
          "围绕提示词优化、质量诊断、A2A/MCP 协议和 Gradio/FastAPI 交互界面的 AI 工具项目。",
        image: "/media/projects/agentprompt-workbench.webp",
        gallery: [
          "/media/projects/agentprompt-workbench.webp",
          "/media/projects/agentprompt-diagnosis.webp",
          "/media/projects/agentprompt-templates.webp",
        ],
        tech: ["Python", "FastAPI", "Gradio", "A2A", "MCP"],
        year: "2026",
        role: "AI 工具 / 后端服务",
        status: "building",
        audience: "Prompt 工程师、Agent 开发者、AI 产品团队",
        value: "把提示词调试、诊断、优化和协议实验沉淀成可复用工作台。",
        stage:
          "FastAPI 服务和 Gradio 工作台可本地启动，已验证提示词输入、快速诊断、模板库和状态面板截图；公开前需要确定模型调用策略、演示样例和开发者文档。",
        features: ["提示词优化", "快速诊断", "模板库", "协议实验", "可视化调试界面"],
        nextSteps: ["整理核心用例", "增加演示任务", "确认模型调用策略", "准备开发者文档"],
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
        image: "/media/projects/alaric-workbench.webp",
        gallery: [
          "/media/projects/alaric-workbench.webp",
          "/media/projects/alaric-workspace.webp",
          "/media/projects/alaric-diagnostics.webp",
          "/media/projects/alaric-command-center.webp",
        ],
        tech: ["Go", "React", "Bubble Tea", "SQLite"],
        year: "2026",
        role: "Agent 工程",
        status: "building",
        audience: "开发者、自动化工程团队、AI 编程工具用户",
        value: "把编程辅助能力从单次对话推进到可扩展的工具链系统。",
        stage:
          "React Web UI 可本地启动，本批用本地演示 API 验证工作台、文件树、验证状态和命令中心截图；公开前需要接入真实 Go 服务、鉴权和演示会话。",
        features: ["会话工作台", "文件树", "验证与健康面板", "命令中心", "MCP 与 Agent 能力"],
        nextSteps: ["接入真实 Go Web 服务", "准备演示会话", "补齐安装和配置文档", "确认公开鉴权策略"],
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
        image: "/media/projects/bofang-transcode.webp",
        gallery: [
          "/media/projects/bofang-sniff.webp",
          "/media/projects/bofang-downloads.webp",
          "/media/projects/bofang-screenshot.webp",
          "/media/projects/bofang-transcode.webp",
          "/media/projects/bofang-profiles.webp",
          "/media/projects/bofang-rpa.webp",
          "/media/projects/bofang-settings.webp",
        ],
        tech: ["Electron", "React", "Vite", "Python AI"],
        year: "2026",
        role: "桌面应用",
        status: "building",
        audience: "桌面工具用户、隐私浏览需求用户、自动化用户",
        value: "探索更私密、更自动化的桌面浏览体验。",
        stage:
          "Electron-Vite 桌面端可本地启动，Python AI 服务可随应用拉起；公开前需要准备安装包、权限说明和安全边界。",
        features: ["视频嗅探", "AI 画质修复", "视频转码", "环境管理", "RPA 自动化"],
        nextSteps: ["准备下载页", "补充安全说明", "制作演示视频"],
        links: {
          detail: "/apps/bofang-browser",
          waitlist: "#contact-form",
        },
      },
      {
        id: 12,
        slug: "openclaw-manager",
        title: "OpenClaw Manager",
        tagline: "AI Agent 运维与管理平台",
        description:
          "面向 AI Agent 的运维、技能、模型和自动化管理平台，集中管理智能体、技能安装、模型配置、监控、工作流和安全审计。",
        image: "/media/projects/openclaw-manager-dashboard.webp",
        gallery: [
          "/media/projects/openclaw-manager-dashboard.webp",
          "/media/projects/openclaw-manager-agent-ops.webp",
        ],
        tech: ["React", "Vite", "Express", "SQLite", "Socket.IO"],
        year: "2026",
        role: "AI Agent 运维平台",
        status: "building",
        audience: "AI Agent 工具开发者、自动化工作流维护者、个人 AI 系统使用者",
        value: "把 Agent 运行、技能、模型和运维状态集中到一个可视化管理台。",
        stage:
          "本地前后端可启动，已补充仪表盘和 Agent 运维演示截图；真实 OpenClaw/WSL 集成在当前配置下会产生运行告警，公开部署前需要处理 WSL 依赖、敏感配置和演示数据策略。",
        features: ["智能体管理", "技能与模型配置", "系统监控", "自动化规则", "成本追踪"],
        nextSteps: ["确认公开范围", "处理 WSL 运行告警", "脱敏环境变量", "确认 Hub 对接是否展示"],
        links: {
          detail: "/apps/openclaw-manager",
          waitlist: "#contact-form",
        },
      },
      {
        id: 13,
        slug: "kaleido",
        title: "Kaleido",
        tagline: "身份光谱社交平台实验",
        description:
          "围绕匿名、笔名和实名三种身份的自由切换与隔离设计，探索不同表达场景下的社交身份边界。",
        image: "/media/projects/kaleido-register.webp",
        gallery: [
          "/media/projects/kaleido-register.webp",
          "/media/projects/kaleido-register-filled.webp",
          "/media/projects/kaleido-inner-home-feed.webp",
          "/media/projects/kaleido-inner-gifts.webp",
        ],
        tech: ["Next.js", "TypeScript", "Prisma", "Auth"],
        year: "2026",
        role: "社交产品实验",
        status: "building",
        audience: "需要区分真实身份、创作身份和匿名表达的人",
        value: "让同一个人用不同身份参与不同社交语境，并减少身份混杂带来的表达压力。",
        stage:
          "已接入本机 PostgreSQL 临时库完成 Prisma 建表和种子数据初始化，可登录演示账号进入情绪广场和信物箱；正式公开前仍需确认线上数据库、隐私说明和演示账号策略。",
        features: ["手机号注册登录", "多身份定位", "身份隔离设计", "社交产品原型"],
        nextSteps: ["确认是否公开", "准备演示账号或访客模式", "确认隐私说明"],
        links: {
          detail: "/apps/kaleido",
          waitlist: "#contact-form",
        },
      },
      {
        id: 15,
        slug: "promptgarden",
        title: "PromptGarden",
        tagline: "AI 图像提示词素材库",
        description:
          "自托管的图像提示词画廊，支持公开素材浏览、关键词筛选、标签聚合、详情查看、收藏、投稿创建和审核后台。",
        image: "/media/projects/promptgarden-gallery.webp",
        gallery: [
          "/media/projects/promptgarden-gallery.webp",
          "/media/projects/promptgarden-detail.webp",
          "/media/projects/promptgarden-search.webp",
          "/media/projects/promptgarden-create.webp",
        ],
        tech: ["Node.js", "SQLite", "React", "Prompt Library"],
        year: "2026",
        role: "AI 素材工具 / 全栈",
        status: "building",
        audience: "AI 绘图用户、提示词整理者、内容创作者",
        value:
          "把零散的图像提示词、标签和生成结果沉淀成可检索、可收藏、可投稿的素材库。",
        stage:
          "本地可完整启动，已验证图库、详情、搜索和投稿创建页；公开前需要确认线上存储、账号策略和素材授权说明。",
        features: ["素材图库", "提示词详情", "标签筛选", "投稿创建", "审核后台"],
        nextSteps: ["部署公开演示站", "补充演示账号", "完善素材授权与免责声明"],
        links: {
          detail: "/apps/promptgarden",
          waitlist: "#contact-form",
        },
      },
      {
        id: 16,
        slug: "becoming-psych",
        title: "成为心理成长 App",
        tagline: "科学心理成长与自我觉察工具",
        description:
          "移动优先的心理成长应用，覆盖心理学百科、CBT 练习、自我测评、概念图谱、成长日记和个人仪表盘。",
        image: "/media/projects/psych-home.webp",
        gallery: [
          "/media/projects/psych-home.webp",
          "/media/projects/psych-assessment.webp",
          "/media/projects/psych-cbt.webp",
          "/media/projects/psych-concept-graph.webp",
          "/media/projects/psych-diary.webp",
          "/media/projects/psych-dashboard.webp",
        ],
        tech: ["React", "Vite", "Zustand", "Recharts", "PWA"],
        year: "2026",
        role: "心理产品原型 / 前端",
        status: "building",
        audience: "希望做自我觉察、情绪记录和心理学学习的个人用户",
        value:
          "把心理学知识、测评结果和日常练习放在同一个本地优先的成长空间里。",
        stage:
          "本地前端可启动，已完成引导、首页、测评、CBT、概念图谱、日记和仪表盘截图；公开前需要补充心理健康免责声明和数据隐私说明。",
        features: ["心理学百科", "CBT 练习", "自我测评", "概念图谱", "成长日记"],
        nextSteps: ["补充免责声明", "确认数据存储策略", "准备移动端演示入口"],
        links: {
          detail: "/apps/becoming-psych",
          waitlist: "#contact-form",
        },
      },
      {
        id: 17,
        slug: "short-video-hub",
        title: "短视频内容中台",
        tagline: "多平台短视频运营与自动化中台",
        description:
          "面向短视频运营的统一中台，规划覆盖账号管理、内容工作室、热点监控、互动管理、素材库、项目管理和 API 设置。",
        image: "/media/projects/shortvideo-studio.webp",
        gallery: [
          "/media/projects/shortvideo-studio.webp",
          "/media/projects/shortvideo-trending.webp",
          "/media/projects/shortvideo-interact.webp",
          "/media/projects/shortvideo-settings.webp",
          "/media/projects/shortvideo-accounts.webp",
        ],
        tech: ["FastAPI", "Typer", "SQLite", "React", "Vite"],
        year: "2026",
        role: "运营中台 / 全栈",
        status: "building",
        audience: "短视频团队、内容运营、矩阵号管理者",
        value:
          "把采集、发布、互动、素材和项目管理整合成可自动化的运营工作台。",
        stage:
          "本地 FastAPI 与 Web 前端可联动启动，已验证带鉴权的多内页展示；当前示例库为空，公开前需要准备演示数据和平台接入边界。",
        features: ["内容工作室", "热点监控", "互动管理", "素材库", "账号管理"],
        nextSteps: ["补充演示数据", "确认平台接入范围", "整理部署与鉴权说明"],
        links: {
          detail: "/apps/short-video-hub",
          waitlist: "#contact-form",
        },
      },
      {
        id: 18,
        slug: "claw-brain",
        title: "Claw-brain",
        tagline: "LLM 驱动的自主决策与项目托管系统",
        description:
          "围绕目标持续循环的自主决策系统，结合 Brain、Codex 托管执行、记忆、产物展示和 Web 控制台，用于项目维护、反馈记录和自动化执行闭环。",
        image: "/media/projects/clawbrain-console.webp",
        gallery: [
          "/media/projects/clawbrain-console.webp",
          "/media/projects/clawbrain-project-board.webp",
          "/media/projects/clawbrain-codex-monitor.webp",
          "/media/projects/clawbrain-artifacts.webp",
          "/media/projects/clawbrain-memory.webp",
        ],
        tech: ["Python", "FastAPI", "LLM", "Codex", "Local Memory"],
        year: "2026",
        role: "AI Agent 系统 / 自动化实验",
        status: "building",
        audience: "希望把目标拆成持续执行闭环的开发者、自动化研究者和个人项目维护者",
        value:
          "把思考、决策、执行、观察、记录和反省连接成一个可视化控制台，降低长期项目维护的人工盯守成本。",
        stage:
          "本地 Web 控制台可启动，已验证任务设定、AI 大脑思考板、项目看板、Codex 托管监控、产物展示和记忆白板；公开前需要整理演示数据、隐藏历史运行记录和明确成本边界。",
        features: ["目标设定", "AI 大脑思考板", "Codex 托管监控", "产物展示", "记忆白板"],
        nextSteps: ["准备脱敏演示数据", "补充运行成本说明", "整理公开使用边界"],
        links: {
          detail: "/apps/claw-brain",
          waitlist: "#contact-form",
        },
      },
      {
        id: 19,
        slug: "claude-code-rebuilt",
        title: "Claude Code Rebuilt",
        tagline: "类 Claude Code 的本地桌面工作台",
        description:
          "围绕会话、文件浏览、命令面板、设置面板、工具记录和 Git 上下文组织的本地 AI 编程工作台，用 React 复刻桌面式编码助手体验。",
        image: "/media/projects/z10-workbench.webp",
        gallery: [
          "/media/projects/z10-workbench.webp",
          "/media/projects/z10-command-palette.webp",
          "/media/projects/z10-settings.webp",
        ],
        tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "WebSocket"],
        year: "2026",
        role: "AI 编程工作台 / 前端",
        status: "building",
        audience: "希望把 AI 编程、文件上下文和本地工具统一到桌面界面的开发者",
        value:
          "把对话、文件树、命令面板、模型配置和工具状态放进同一个可操作界面，降低本地 Agent 工作流的割裂感。",
        stage:
          "前端工作台可本地启动，已用演示数据验证会话区、文件区、命令面板和设置面板；公开前需要接入稳定后端、确认权限边界和安装流程。",
        features: ["会话工作台", "文件浏览", "命令面板", "模型与工具配置", "Git 上下文"],
        nextSteps: ["接入稳定后端服务", "补充安装说明", "完善权限确认流程"],
        links: {
          detail: "/apps/claude-code-rebuilt",
          waitlist: "#contact-form",
        },
      },
      {
        id: 20,
        slug: "securecrawler",
        title: "SecureCrawler",
        tagline: "私有安全爬虫与资产分析套件",
        description:
          "个人私有使用的安全智能爬虫与资产分析平台，覆盖授权目标下的扫描任务、资产发现、威胁情报、漏洞关联、安全检测和定时任务看板。",
        image: "/media/projects/securecrawler-dashboard.webp",
        gallery: [
          "/media/projects/securecrawler-dashboard.webp",
          "/media/projects/securecrawler-intel.webp",
          "/media/projects/securecrawler-schedules.webp",
        ],
        tech: ["Python", "FastAPI", "React", "SQLite", "Recharts"],
        year: "2026",
        role: "安全工具 / 私有运维平台",
        status: "building",
        audience: "有授权资产巡检需求的个人运维者、安全研究者和自动化工具开发者",
        value:
          "把资产发现、威胁情报、漏洞关联和定时扫描组织成一个本地优先的安全运维控制台。",
        stage:
          "前端看板可本地启动，已用本地演示数据验证安全态势、威胁情报和定时任务页面；该项目仅面向明确授权范围，公开前需要继续脱敏配置、确认演示数据和安全边界。",
        features: ["扫描任务看板", "资产发现", "威胁情报", "漏洞关联", "定时扫描"],
        nextSteps: ["补齐脱敏演示数据", "确认公开展示范围", "整理授权与安全说明"],
        links: {
          detail: "/apps/securecrawler",
          waitlist: "#contact-form",
        },
      },
      {
        id: 21,
        slug: "ecommerce-thesis-kit",
        title: "毕业设计电商视觉套件",
        tagline: "电商毕业设计页面与商品视觉交付包",
        description:
          "面向电商毕业设计和作品展示的视觉交付项目，包含耳机、咖啡、杯子等主题的首页、轮播、商品主图、详情页、活动页、品牌页和售后页素材。",
        image: "/media/projects/ecommerce-thesis-headphones.webp",
        gallery: [
          "/media/projects/ecommerce-thesis-headphones.webp",
          "/media/projects/ecommerce-thesis-coffee.webp",
          "/media/projects/ecommerce-thesis-cups.webp",
        ],
        tech: ["HTML", "CSS", "AI Image", "Product Design"],
        year: "2026",
        role: "电商视觉 / 页面交付",
        status: "building",
        audience: "需要电商毕业设计、商品页样机和作品集素材的学生或设计展示场景",
        value:
          "把首页视觉、商品主图、详情说明、活动引流和售后保障统一成可展示的电商页面素材包。",
        stage:
          "本地已有多套成品图和素材拼图，可作为作品集展示；后续如果要公开体验，需要把静态交付物整理成可访问的演示站。",
        features: ["电商首页", "商品主图", "详情页素材", "活动引流页", "售后服务页"],
        nextSteps: ["整理静态演示站", "统一素材命名", "补充更多商品主题"],
        links: {
          detail: "/apps/ecommerce-thesis-kit",
          waitlist: "#contact-form",
        },
      },
      {
        id: 22,
        slug: "prompt-reverse",
        title: "提示词反推",
        tagline: "AI 图像提示词反推与格式化工具",
        description:
          "面向 AI 绘图用户的图像提示词反推工具，通过图片上传、模型识别、WD14 标签和多格式输出，帮助把参考图整理成可复用提示词。",
        image: "/media/projects/prompt-reverse-upload.webp",
        gallery: [
          "/media/projects/prompt-reverse-upload.webp",
          "/media/projects/prompt-reverse-settings.webp",
          "/media/projects/prompt-reverse-result.webp",
        ],
        tech: ["Python", "Gradio", "ONNX Runtime", "WD14"],
        year: "2026",
        role: "AI 绘图工具 / 本地工作流",
        status: "building",
        audience: "AI 绘图用户、提示词整理者、视觉内容创作者",
        value:
          "把参考图分析、标签提取、模型偏好和反向提示词组织到一个轻量的本地 Gradio 面板里。",
        stage:
          "Gradio 界面可本地启动，已验证上传区、参数面板、WD14 本地模型分析结果和多格式提示词导出；公开前需要准备轻量演示模型策略。",
        features: ["图片上传", "模型自动识别", "WD14 标签阈值", "反向提示词", "结果导出"],
        nextSteps: ["确认模型下载策略", "整理安装说明", "准备更适合展示的绘图样例"],
        links: {
          detail: "/apps/prompt-reverse",
          waitlist: "#contact-form",
        },
      },
      {
        id: 23,
        slug: "supei",
        title: "宿配",
        tagline: "宿舍与租住服务微信小程序",
        description:
          "围绕房源展示、全景看房、推荐分销和后端运营服务的小程序项目，包含微信小程序端、Node.js 后端、上传素材和房源全景展示能力。",
        image: "/media/projects/supei-pano-living.webp",
        gallery: [
          "/media/projects/supei-pano-living.webp",
          "/media/projects/supei-pano-bedroom.webp",
          "/media/projects/supei-pano-balcony.webp",
          "/media/projects/supei-xiaoe-character.webp",
          "/media/projects/supei-logo.webp",
        ],
        tech: ["WeChat Mini Program", "Node.js", "Express", "Sequelize"],
        year: "2026",
        role: "小程序产品 / 后端服务",
        status: "building",
        audience: "学生租住用户、宿舍服务团队、房源运营方",
        value:
          "把房源素材、全景看房和推荐链路组合成更适合移动端成交的小程序服务。",
        stage:
          "已整理小程序品牌资产和房源全景素材；公开演示前需要在微信开发者工具中完成真机预览、接口域名和生产配置复核。",
        features: ["房源展示", "全景看房", "推荐二维码", "后端运营接口", "小程序品牌资产"],
        nextSteps: ["微信开发者工具真机预览", "复核生产域名", "清理演示数据"],
        links: {
          detail: "/apps/supei",
          waitlist: "#contact-form",
        },
      },
      {
        id: 24,
        slug: "newhuman-hub-manager",
        title: "NewHuman Hub Manager",
        tagline: "NewHuman Hub 的 Agent 运维管理台",
        description:
          "面向 NewHuman Hub 的独立管理面板，覆盖 Agent 注册同步、运行监控、商店审核、任务管理和工作流编排。",
        image: "/media/projects/newhuman-hub-manager-dashboard.webp",
        gallery: [
          "/media/projects/newhuman-hub-manager-dashboard.webp",
          "/media/projects/newhuman-hub-manager-monitor.webp",
          "/media/projects/newhuman-hub-manager-store.webp",
          "/media/projects/newhuman-hub-manager-workflow.webp",
        ],
        tech: ["React", "Vite", "Express", "Recharts", "Hub API"],
        year: "2026",
        role: "Agent 运维平台 / 管理后台",
        status: "building",
        audience: "Agent 平台管理员、自动化运维团队、AI 服务运营者",
        value:
          "把 Agent 状态、商店上架、审核、任务和工作流集中到一个可以持续运营的管理台里。",
        stage:
          "前端和 Express 后端可本地启动；本批截图使用本地演示接口数据验证仪表盘、监控、商店和工作流页面，公开前需要接入真实 Hub/OpenClaw 服务、鉴权和部署配置。",
        features: ["运营仪表盘", "Agent 在线监控", "商店与审核", "任务管理", "工作流编排"],
        nextSteps: ["接入真实 Hub 服务", "整理鉴权策略", "配置生产代理", "补充运维文档"],
        links: {
          detail: "/apps/newhuman-hub-manager",
          waitlist: "#contact-form",
        },
      },
      {
        id: 25,
        slug: "ai-media-butler",
        title: "AI 媒体管家",
        tagline: "本地优先的桌面媒体管理与 AI 工作台",
        description:
          "面向照片和视频资产的本地桌面应用，提供智能搜索、AI 抠图、相似去重、标签整理、设备扫描和模型配置能力。",
        image: "/media/projects/ai-media-butler-welcome.webp",
        gallery: [
          "/media/projects/ai-media-butler-welcome.webp",
          "/media/projects/ai-media-butler-search.webp",
          "/media/projects/ai-media-butler-dedup.webp",
          "/media/projects/ai-media-butler-matting.webp",
          "/media/projects/ai-media-butler-settings.webp",
        ],
        tech: ["Python", "PySide6", "SQLite", "ONNX Runtime", "OpenCV"],
        year: "2026",
        role: "桌面应用 / 本地 AI 工具",
        status: "building",
        audience: "摄影用户、视频创作者、本地素材管理者、隐私敏感用户",
        value:
          "把媒体检索、去重、抠图和标签管理放到本地运行，降低素材整理和隐私处理成本。",
        stage:
          "PySide6 桌面窗口可在 Windows 本机渲染，已验证欢迎页、搜索中心、智能去重、智能抠图和设置页截图；公开前需要完成打包、模型下载策略和示例素材演示。",
        features: ["本地媒体扫描", "自然语言搜索", "智能去重", "一键抠图", "模型与 GPU 设置"],
        nextSteps: ["制作安装包", "准备示例素材", "确认模型下载策略", "整理隐私说明"],
        links: {
          detail: "/apps/ai-media-butler",
          waitlist: "#contact-form",
        },
      },
      {
        id: 26,
        slug: "content-crawler",
        title: "ContentCrawler",
        tagline: "内容采集、提取与 MCP sidecar 工具",
        description:
          "面向内容研究和 AI 工作流的 Python 异步采集工具，提供 HTML 提取、URL 计划、受控抓取和 MCP sidecar 能力，并强调脱敏输出与执行边界。",
        image: "/media/projects/content-crawler-sidecar.webp",
        gallery: [
          "/media/projects/content-crawler-sidecar.webp",
          "/media/projects/content-crawler-extract.webp",
          "/media/projects/content-crawler-plan.webp",
        ],
        tech: ["Python", "asyncio", "httpx", "Playwright", "MCP"],
        year: "2026",
        role: "内容采集工具 / MCP sidecar",
        status: "building",
        audience: "内容研究者、数据采集团队、AI 工作流开发者",
        value:
          "把抓取、提取和计划分析变成可审计、可控、可接入自动化流程的本地能力。",
        stage:
          "后端工具可本地导入并生成只读/受控 sidecar payload，本批截图由真实脱敏 payload 生成报告页；无长期 Web UI，公开前需要明确合法合规边界、任务队列和部署方式。",
        features: ["HTML 内容提取", "URL 计划摘要", "SSRF 防护", "媒体下载边界", "MCP sidecar"],
        nextSteps: ["整理合法合规说明", "设计公开演示界面", "确认受控 crawl profile", "补充部署文档"],
        links: {
          detail: "/apps/content-crawler",
          waitlist: "#contact-form",
        },
      },
      {
        id: 27,
        slug: "yejian-tongxing",
        title: "夜间同行",
        tagline: "姐妹互助的 WebRTC 语音守护 MVP",
        description:
          "面向夜间出行陪伴场景的 Android/Flutter 客户端与 Node.js 信令服务，通过房间码配对、WebRTC 语音连接和安全到达确认，提供轻量守护闭环。",
        image: "/media/projects/yejian-role.webp",
        gallery: [
          "/media/projects/yejian-role.webp",
          "/media/projects/yejian-session.webp",
          "/media/projects/yejian-server.webp",
        ],
        tech: ["Flutter", "WebRTC", "Node.js", "WebSocket", "Jest"],
        year: "2026",
        role: "移动安全产品 / 信令服务",
        status: "building",
        audience: "夜间独行用户、可信陪伴者、女性互助安全场景",
        value:
          "用低负担的房间码和语音守护，把临时陪伴、异常提醒和安全到达确认连成一个可执行流程。",
        stage:
          "Node.js 信令服务本地测试通过，Jest 3 个 suite / 17 个测试全部通过，并完成 WebSocket smoke；本机缺少 Flutter CLI，客户端截图按真实 Dart 页面源码重绘，公开前仍需 Android 真机验证、TURN 中继和隐私说明。",
        features: ["房间码配对", "WebRTC 语音守护", "安全到达确认", "长按异常提醒", "脱敏服务日志"],
        nextSteps: ["完成 Flutter 真机验证", "补充 TURN 中继", "整理隐私与权限说明", "部署信令服务"],
        links: {
          detail: "/apps/yejian-tongxing",
          waitlist: "#contact-form",
        },
      },
      {
        id: 28,
        slug: "ai-prompt-album",
        title: "AI 相册提示词采集库",
        tagline: "PromptGarden 兼容的 AI 图像 prompt 数据资产",
        description:
          "围绕 AI 图像提示词、模型、标签、来源和许可字段的采集脚本与 JSON 数据集，可作为 PromptGarden、素材库和检索系统的数据底座。",
        image: "/media/projects/xiangce-overview.webp",
        gallery: [
          "/media/projects/xiangce-overview.webp",
          "/media/projects/xiangce-prompts.webp",
          "/media/projects/xiangce-sources.webp",
        ],
        tech: ["Node.js", "undici", "JSON", "PromptGarden", "Data Pipeline"],
        year: "2026",
        role: "AI 素材数据资产 / 采集工具",
        status: "building",
        audience: "AI 绘图用户、提示词整理者、素材库运营者、PromptGarden 用户",
        value:
          "把多来源 prompt、标签、模型和授权字段整理成可导入、可审查、可继续运营的数据资产。",
        stage:
          "本地已生成 12,836 条 PromptGarden 兼容记录，并保留来源、模型、标签、许可和日期字段；截图只展示文本与统计，不直接展示外部原图，公开前需要做图片授权复核、敏感内容过滤和导入脚本收敛。",
        features: ["多来源 prompt 采集", "模型与标签归档", "PromptGarden 兼容格式", "来源与许可追踪", "增量数据整理"],
        nextSteps: ["复核图片与 prompt 授权", "增加敏感内容过滤", "整理导入脚本", "接入 PromptGarden 审核流"],
        links: {
          detail: "/apps/ai-prompt-album",
          waitlist: "#contact-form",
        },
      },
      {
        id: 29,
        slug: "comfyui-hub",
        title: "ComfyUI Hub",
        tagline: "ComfyUI 工作流导入、注册与 MCP 工具",
        description:
          "把 ComfyUI 工作流缓存、转换、去重、分类并写入 SQLite 注册表，向 Agent 提供工作流搜索、详情、拓扑、diff、健康检查和模型依赖能力。",
        image: "/media/projects/comfyui-overview.webp",
        gallery: [
          "/media/projects/comfyui-overview.webp",
          "/media/projects/comfyui-workflows.webp",
          "/media/projects/comfyui-readiness.webp",
        ],
        tech: ["Python", "SQLite", "MCP", "ComfyUI", "PyYAML"],
        year: "2026",
        role: "AI 图像工作流工具 / MCP sidecar",
        status: "building",
        audience: "ComfyUI 用户、AI 绘图工作流整理者、Agent 工具开发者",
        value:
          "让 Agent 在生成图像前能先检索、理解和复用本地 ComfyUI 工作流，降低工作流资产沉没成本。",
        stage:
          "离线导入和注册表可读，当前 registry.db 包含 44 个工作流、12 个分类和 2 个来源；在线转换依赖本机 ComfyUI、模型目录和自定义节点环境，公开前需要完成 MCP wrapper 接入校验和演示工作流准备。",
        features: ["工作流导入", "注册表搜索", "分类与去重", "拓扑与 diff", "模型依赖清单"],
        nextSteps: ["完成 MCP wrapper 接入校验", "准备演示工作流", "补充模型下载说明", "接入本地 ComfyUI 在线模式"],
        links: {
          detail: "/apps/comfyui-hub",
          waitlist: "#contact-form",
        },
      },
      {
        id: 30,
        slug: "abyssal-tide-rgp",
        title: "深渊原潮",
        tagline: "3D 深海策略塔防 Unity 工程",
        description:
          "围绕深海帝国、渊脉克制、巨兽操控、肉鸽远征、双视角切换、公会竞技和商业化闭环构建的 Unity 策略塔防手游工程。",
        image: "/media/projects/rgp-overview.webp",
        gallery: [
          "/media/projects/rgp-overview.webp",
          "/media/projects/rgp-systems.webp",
          "/media/projects/rgp-quality.webp",
        ],
        tech: ["Unity", "C#", "VContainer", "MessagePipe", "UniTask"],
        year: "2026",
        role: "Unity 游戏工程 / 策略塔防",
        status: "building",
        audience: "策略塔防玩家、Unity 游戏开发者、手游产品评审者",
        value:
          "把深海题材、美术术语、巨兽操控、肉鸽地图和长期商业化系统组织成一套完整手游工程骨架。",
        stage:
          "仓库已有历史质量门禁记录：EditMode 502/502、PlayMode 26/26、静态检查 36 通过、Windows build smoke 成功；本批未打开 Unity Editor，截图来自源码统计、质量报告和交接文档，公开前需要在目标 Unity 环境重跑 Editor、设备和正式资源验收。",
        features: ["渊脉克制", "巨兽操控", "肉鸽远征", "双视角切换", "抽卡与通行证"],
        nextSteps: ["重跑 Unity Editor 验证", "接入正式表现资源", "准备设备实测", "确认后端与多人同步方案"],
        links: {
          detail: "/apps/abyssal-tide-rgp",
          waitlist: "#contact-form",
        },
      },
      {
        id: 31,
        slug: "lighthouse-island",
        title: "灯塔岛",
        tagline: "温柔陪伴异步社交 Unity 原型",
        description:
          "以海边灯塔岛、漂流瓶、温柔回应和世界温度反馈为核心的低压力异步社交游戏原型，配套 NestJS 后端、内容安全和运维脚本。",
        image: "/media/projects/youxi-island.webp",
        gallery: [
          "/media/projects/youxi-island.webp",
          "/media/projects/youxi-backend.webp",
          "/media/projects/youxi-safety.webp",
        ],
        tech: ["Unity", "C#", "NestJS", "PostgreSQL", "Prisma"],
        year: "2026",
        role: "治愈社交游戏 / 全栈原型",
        status: "building",
        audience: "需要低压力表达和异步陪伴的用户、治愈游戏玩家、社交产品研究者",
        value:
          "把留言、回应和被看见的感受包装成可探索、可退出、无强社交压力的游戏体验。",
        stage:
          "Unity Mock API 原型骨架已整理，NestJS 后端本批验证 19 个 suite / 100 个测试通过，smoke/admin/backup 脚本语法检查通过；本机未安装 Unity Editor，客户端仍需 Editor 编译、LighthouseIsland 场景 Play 模式和真实后端联调。",
        features: ["角色移动", "漂流瓶", "温柔回应", "世界温度反馈", "内容安全与审核"],
        nextSteps: ["安装 Unity 并编译验证", "跑通 LighthouseIsland 场景", "完成 HTTP API 联调", "补移动端触控适配"],
        links: {
          detail: "/apps/lighthouse-island",
          waitlist: "#contact-form",
        },
      },
      {
        id: 32,
        slug: "claude-code-skills-lab",
        title: "Claude Code 技能小仓库",
        tagline: "独立 AI Agent 技能说明与工作流资产",
        description:
          "轻量 Claude Code 技能包，整理了浏览器自动化、时间输出、天气抓取和天气 SVG 生成等可复用技能说明。",
        image: "/media/projects/claude-skills-index.webp",
        gallery: [
          "/media/projects/claude-skills-index.webp",
          "/media/projects/claude-skills-browser.webp",
          "/media/projects/claude-skills-weather.webp",
        ],
        tech: ["Claude Code", "SKILL.md", "Browser Automation", "Open-Meteo", "SVG"],
        year: "2026",
        role: "AI 工具资产 / 技能库",
        status: "research",
        audience: "AI Agent 使用者、自动化工作流开发者、技能库维护者",
        value:
          "把零散自动化能力写成可复用、可检索、可移植的技能说明，降低重复配置和临时提示词成本。",
        stage:
          "本地包含 4 个 SKILL.md：agent-browser、time-skill、weather-fetcher 和 weather-svg-creator；本批只验证文档结构和用途，不调用外部天气接口，公开前需要决定是否合并进正式技能目录并补充安装说明。",
        features: ["浏览器自动化流程", "时间输出", "天气抓取说明", "SVG 天气卡片", "技能索引"],
        nextSteps: ["整理安装路径", "补充示例输出", "决定是否并入正式技能目录", "增加技能测试样例"],
        links: {
          detail: "/apps/claude-code-skills-lab",
          waitlist: "#contact-form",
        },
      },
      {
        id: 33,
        slug: "cloud-deals",
        title: "CloudDeals",
        tagline: "云服务器优惠聚合与订阅通知平台",
        description:
          "面向开发者和站长的云服务器、VPS 与域名优惠聚合平台，覆盖厂商优惠列表、价格筛选、订阅通知、采集日志和厂商管理。",
        image: "/media/projects/cloud-deals-home.webp",
        gallery: [
          "/media/projects/cloud-deals-home.webp",
          "/media/projects/cloud-deals-subscribe.webp",
          "/media/projects/cloud-deals-admin.webp",
        ],
        tech: ["FastAPI", "React", "SQLite", "Celery", "Redis"],
        year: "2026",
        role: "云资源价格监控 / 全栈工具",
        status: "building",
        audience: "开发者、独立站长、需要关注云服务器价格和促销的运维用户",
        value:
          "把分散在不同云厂商里的优惠信息统一采集、筛选和订阅，降低手动比价和错过促销的成本。",
        stage:
          "本地后端 72 个 pytest 测试通过，前端 TypeScript build 与 ESLint 通过；生产构建配合本地 SQLite 演示数据可展示 5 条 Contabo 优惠、订阅表单和厂商管理页。开发模式下 React StrictMode 会触发已知取消请求日志，生产公开前需要修复该 dev-only 挂载状态问题，并配置 PostgreSQL、Redis、Celery、通知凭证和生产密码。",
        features: ["优惠套餐列表", "多维筛选", "订阅通知", "厂商管理", "采集任务记录"],
        nextSteps: ["修复开发模式 StrictMode 请求状态", "补充更多厂商真实演示数据", "配置生产 Redis 与 Celery", "整理通知渠道和安全配置"],
        links: {
          detail: "/apps/cloud-deals",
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
        image: "/media/projects/z1-home-hero.webp",
        gallery: [
          "/media/projects/z1-home-hero.webp",
          "/media/projects/z1-project-center.webp",
          "/media/projects/z1-project-detail.webp",
          "/media/projects/z1-creations.webp",
          "/media/projects/z1-resume.webp",
          "/media/projects/z1-contact.webp",
        ],
        tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
        year: "2026",
        role: "个人品牌 / 项目门户",
        status: "live",
        audience: "访客、潜在用户、合作方、项目评审者",
        value: "把所有项目从本地目录升级成可理解、可访问、可继续转化的公开入口。",
        stage:
          "网站本体已完成首页、项目中心、详情页、创作档案、简历和联系区的真实截图轮播；当前重点是继续补齐项目说明并保持线上展示稳定。",
        features: ["项目中心", "产品详情页", "创作档案", "简历入口", "联系表单"],
        nextSteps: ["继续接入更多线上项目", "补充更细的项目筛选和标签", "持续优化产品说明"],
        links: {
          detail: "/apps/z1",
          waitlist: "#contact-form",
        },
      },
      {
        id: 10,
        slug: "metaforge",
        title: "MetaForge",
        tagline: "小模型训练与推理优化实验台",
        description:
          "面向训练优化、参数搜索、能耗追踪和实验管理的 AI/ML 工程项目。",
        image: "/media/projects/metaforge-docs-home.webp",
        gallery: [
          "/media/projects/metaforge-docs-home.webp",
          "/media/projects/metaforge-architecture.webp",
          "/media/projects/metaforge-cli.webp",
        ],
        tech: ["Python", "Pydantic", "PyTorch", "Ray"],
        year: "2026",
        role: "AI 工程 / 训练优化",
        status: "building",
        audience: "AI 工程师、模型实验团队、研究型开发者",
        value: "让训练和推理优化实验更容易记录、比较和复现。",
        stage:
          "静态文档站可本地启动，已整理首页、架构和 CLI 参考页面素材；适合先作为技术案例展示。",
        features: ["实验配置管理", "架构文档", "CLI 参考", "模型调用抽象"],
        nextSteps: ["补齐案例数据", "整理技术文章", "连接统一 AI 网关"],
        links: {
          detail: "/apps/metaforge",
          waitlist: "#contact-form",
        },
      },
      {
        id: 11,
        slug: "solitary-memo",
        title: "Solitary Memo / 氛记 AuraFlow",
        tagline: "本地优先的个人生活流记录系统",
        description:
          "基于 Flutter 的个人生活管理应用，覆盖日志、习惯、回顾、AI 助手、日历、专注和本地数据管理，强调本地优先与隐私边界。",
        image: "/media/projects/solitary-memo-journal.webp",
        gallery: [
          "/media/projects/solitary-memo-journal.webp",
          "/media/projects/solitary-memo-habits.webp",
          "/media/projects/solitary-memo-review.webp",
          "/media/projects/solitary-memo-ai.webp",
        ],
        tech: ["Flutter", "Riverpod", "Isar", "Local-first"],
        year: "2026",
        role: "移动应用 / 个人效率产品",
        status: "building",
        audience: "需要记录情绪、习惯、事项和个人复盘的长期自我管理用户",
        value:
          "把日常记录、习惯追踪、回顾分析和 AI 辅助建议放到一个本地优先的生活流工作台里。",
        stage:
          "Flutter Web 本地可进入日志、习惯、回顾和 AI 助手页面，已补充真实页面截图；公开前需要继续收敛首页看板、示例数据和安装包下载链路。",
        features: ["沉浸式日志", "习惯打卡", "回顾中心", "AI 助手", "本地数据优先"],
        nextSteps: ["修复首页看板公开展示状态", "整理 APK 下载入口", "补充隐私政策"],
        links: {
          detail: "/apps/solitary-memo",
          waitlist: "#contact-form",
        },
      },
      {
        id: 14,
        slug: "modao-lunhui",
        title: "魔道轮回",
        tagline: "竖屏文本修仙游戏实验",
        description:
          "以移动端竖屏阅读和选择为核心，呈现修仙题材的剧情推进、入门引导和轻交互体验。",
        image: "/media/projects/modao-lunhui-game.webp",
        gallery: [
          "/media/projects/modao-lunhui-game.webp",
          "/media/projects/modao-lunhui-main-menu.webp",
          "/media/projects/modao-lunhui-run-choice.webp",
          "/media/projects/modao-lunhui-run-dashboard.webp",
        ],
        tech: ["Vite", "TypeScript", "Vitest", "Game UI"],
        year: "2026",
        role: "游戏实验 / 前端原型",
        status: "building",
        audience: "喜欢文字游戏、修仙题材和轻量剧情互动的用户",
        value: "验证文本叙事、移动端界面和轻量游戏循环的结合方式。",
        stage: "本地前端可启动，可进入入门指引；正式公开前需要确认展示名和进度保存策略。",
        features: ["竖屏阅读界面", "剧情入门引导", "选择式交互", "修仙题材文本体验"],
        nextSteps: ["确认正式项目名", "补充玩法说明", "判断是否需要保存进度"],
        links: {
          detail: "/apps/modao-lunhui",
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
