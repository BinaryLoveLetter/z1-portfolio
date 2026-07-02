import type { Creation, CreationCategory } from "./types";

export const creationCategories: CreationCategory[] = [
  {
    key: "images",
    label: "图片作品",
    badge: "Image",
    description: "用于展示个人创作图片、AI 绘画、视觉实验和系列作品。",
    creations: [
      {
        id: 1,
        slug: "image-archive",
        kind: "image",
        title: "图片作品集",
        subtitle: "未来用于展示个人创作图片",
        description:
          "这是创作档案的图片样例，后续会替换为真实的个人图片作品、系列说明和创作背景。",
        coverImage:
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&auto=format&fit=crop&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200&auto=format&fit=crop&q=80",
        ],
        publishedAt: "待补充",
        tags: ["图片", "AICG", "视觉实验"],
        status: "draft",
        links: {
          detail: "/creations/image-archive",
        },
      },
    ],
  },
  {
    key: "books",
    label: "书与长文",
    badge: "Book",
    description: "用于承载书稿、长文、章节目录、阅读入口和下载入口。",
    creations: [
      {
        id: 2,
        slug: "book-project",
        kind: "book",
        title: "书稿计划",
        subtitle: "未来用于展示一本书或长篇内容",
        description:
          "这是书与长文的结构占位，后续可以替换为真实书名、封面、简介、目录、阅读入口和 PDF/EPUB 下载入口。",
        coverImage:
          "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1200&auto=format&fit=crop&q=80",
        publishedAt: "待补充",
        tags: ["写作", "书稿", "长文"],
        status: "draft",
        links: {
          detail: "/creations/book-project",
        },
      },
    ],
  },
  {
    key: "videos",
    label: "视频",
    badge: "Video",
    description: "用于展示个人视频、演示片、创作过程记录和发布入口。",
    creations: [
      {
        id: 3,
        slug: "video-project",
        kind: "video",
        title: "视频作品计划",
        subtitle: "未来用于展示一个视频作品",
        description:
          "这是视频内容的结构占位，后续可以替换为真实视频封面、播放地址、简介、发布时间和相关项目链接。",
        coverImage:
          "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80",
        publishedAt: "待补充",
        tags: ["视频", "演示", "创作记录"],
        status: "draft",
        links: {
          detail: "/creations/video-project",
        },
      },
    ],
  },
  {
    key: "resume",
    label: "个人简历",
    badge: "Resume",
    description: "用于展示公开履历、核心能力、项目经历和下载入口。",
    creations: [
      {
        id: 4,
        slug: "resume",
        kind: "resume",
        title: "个人简历",
        subtitle: "公开履历与合作入口",
        description:
          "简历入口会连接到独立的网页简历，集中展示公开身份、核心能力、项目经历、教育经历和联系方式。",
        coverImage:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&auto=format&fit=crop&q=80",
        publishedAt: "持续更新",
        tags: ["简历", "履历", "合作"],
        status: "published",
        links: {
          detail: "/creations/resume",
        },
      },
    ],
  },
];

export const allCreations: Creation[] = creationCategories.flatMap((category) =>
  category.creations.map((creation) => ({
    ...creation,
    links: {
      ...creation.links,
      detail: creation.links.detail || `/creations/${creation.slug}`,
    },
  }))
);

export function getCreationBySlug(slug: string) {
  return allCreations.find((creation) => creation.slug === slug);
}
