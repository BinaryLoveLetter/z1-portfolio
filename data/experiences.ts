import { Experience } from "./types";

export const experiences: Experience[] = [
  {
    year: "2023 - 至今",
    title: "高级前端工程师",
    company: "科技创新公司",
    location: "北京",
    description:
      "负责公司核心产品的前端架构设计和开发，带领团队完成多个重要项目。",
    achievements: [
      "主导前端架构重构，页面加载速度提升 40%",
      "带领 5 人前端团队，建立代码规范和 CI/CD 流程",
      "交付 3 个核心产品模块，零 P0 级线上事故",
    ],
    skills: ["React", "Next.js", "TypeScript", "团队管理"],
  },
  {
    year: "2021 - 2023",
    title: "全栈开发工程师",
    company: "数字创意工作室",
    location: "上海",
    description:
      "参与多个创意项目的全栈开发，专注于 AI 艺术生成和交互式 Web 应用。",
    achievements: [
      "独立交付 AI 艺术生成平台，日活用户 500+",
      "搭建实时协作系统，支持 20 人同时在线编辑",
      "优化 AI 推理管线，生成速度提升 3 倍",
    ],
    skills: ["Python", "React", "AI/ML", "创意编程"],
  },
  {
    year: "2019 - 2021",
    title: "前端开发工程师",
    company: "互联网科技公司",
    location: "深圳",
    description:
      "负责公司 Web 产品的前端开发，优化用户体验和性能。",
    achievements: [
      "重构核心业务页面，用户留存率提升 15%",
      "建立组件库，团队开发效率提升 30%",
      "首屏加载时间从 4s 优化至 1.2s",
    ],
    skills: ["Vue.js", "JavaScript", "CSS", "性能优化"],
  },
  {
    year: "2015 - 2019",
    title: "计算机科学学士",
    company: "知名大学",
    location: "杭州",
    description:
      "主修计算机科学，辅修数字媒体艺术，获得优秀毕业生荣誉。",
    achievements: [
      "优秀毕业生荣誉（Top 5%）",
      "ACM 程序设计竞赛省级银奖",
      "毕业设计获评优秀论文",
    ],
    skills: ["数据结构", "算法", "Web 开发", "UI/UX 设计"],
  },
];
