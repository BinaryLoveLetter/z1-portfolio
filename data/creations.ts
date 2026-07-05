import type { Creation, CreationCategory } from "./types";
import { chirenguanShengBook } from "./chirenguanSheng";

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
        slug: "chirenguan-sheng",
        kind: "book",
        title: "持刃观生",
        subtitle: "七卷人性观察，写欲望、责任、亏欠、遗憾与归处",
        description:
          "我最初只是想弄懂一个人，后来才发现，我想弄懂的是人。这本书从孩子、少年、青年、中年写到老去，记录人一生里那些说不出口的锋利、沉默、选择和遗憾。",
        coverImage:
          "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&auto=format&fit=crop&q=80",
        socialImage: `${chirenguanShengBook.detailPath}/opengraph-image`,
        documentUrl: "/media/creations/books/chirenguan-sheng.md",
        publishedAt: "2026",
        tags: ["人性观察", "长篇书稿", "七卷"],
        status: "featured",
        bookDetails: {
          quote:
            "这不是一本让人爽的书。它写的是一个人从孩子、少年、青年、中年，到老去以后，身上那些欲望、亏欠、沉默、责任和遗憾。",
          readUrl: chirenguanShengBook.readPath,
          stats: [
            { label: "结构", value: "七卷" },
            { label: "正文", value: "210篇" },
            { label: "版本", value: "沉浸版合订稿" },
          ],
          volumes: [
            {
              title: "稚隅",
              description: "写孩子最初的善恶、比较、委屈和被看见。",
            },
            {
              title: "青碎",
              description: "写少年人的喜欢、沉默、错过和自尊。",
            },
            {
              title: "歧路",
              description: "写青年如何被选择、圈层、前途和关系推开。",
            },
            {
              title: "入浊",
              description: "写成年人进入现实以后，爱、钱、工作与体面怎样互相消耗。",
            },
            {
              title: "偿荒",
              description: "写欲望、补偿、安全感与被生活标价后的荒凉。",
            },
            {
              title: "钝锋",
              description: "写中年稳定背后的责任、沉默、身体和代价。",
            },
            {
              title: "归寂",
              description: "写老去以后回望、放下、旧物、等待与遗憾。",
            },
          ],
          notes: [
            "有些遗憾不是做错了，是当时只能那样做，后来才知道代价。",
            "在线阅读已纳入开篇、卷首卷末和全书尾章；正文仍为七卷二百一十篇。",
            "全书更适合慢读，不负责替人赢，只负责让人看见自己为何沉默、为何改变、为何仍然记得。",
          ],
        },
        links: {
          detail: chirenguanShengBook.detailPath,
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
