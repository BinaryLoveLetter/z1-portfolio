const DEFAULT_SITE_URL = "https://lzq0325.icu";

export function normalizeSiteUrl(url: string | undefined) {
  const rawUrl = (url || DEFAULT_SITE_URL).trim();

  try {
    const parsedUrl = new URL(rawUrl);
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }

    const pathname =
      parsedUrl.pathname === "/" ? "" : parsedUrl.pathname.replace(/\/+$/, "");

    return `${parsedUrl.origin}${pathname}`;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteConfig = {
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  name: "BinaryLoveLetter",
  title: "BinaryLoveLetter - 个人网站",
  description:
    "个人项目与创作档案，集中展示 AI Agent、Web 平台、桌面工具、写作工具、图片作品、视频和公开简历。",
  keywords: [
    "AICG",
    "AI Agent",
    "Web 开发",
    "桌面应用",
    "项目中心",
    "创作档案",
    "个人简历",
    "AI 绘画",
    "视频作品",
    "写作",
    "React",
    "Next.js",
    "Electron",
    "FastAPI",
    "个人网站",
  ],
  github: "https://github.com/BinaryLoveLetter",
  email: "zhaoqunliu5@gmail.com",
} as const;

export const stats = [
  { value: 11, label: "项目", suffix: "+", iconKey: "projects" },
  { value: 200, label: "AI 作品", suffix: "+", iconKey: "ai-works" },
  { value: 8, label: "年经验", suffix: "+", iconKey: "experience" },
] as const;

export const expertiseData = [
  { title: "AI 艺术创作", description: "Stable Diffusion、Midjourney 等 AI 绘画工具的深度使用与工作流搭建", count: 200, suffix: "+", label: "AI 作品", iconKey: "ai-art" },
  { title: "Web 全栈开发", description: "Next.js、React、FastAPI 等前后端技术栈的产品级交付", count: 30, suffix: "+", label: "Web 项目", iconKey: "web-fullstack" },
  { title: "桌面应用开发", description: "Electron、Python 等桌面端工具和应用的构建与发布", count: 15, suffix: "+", label: "桌面应用", iconKey: "desktop-app" },
] as const;
