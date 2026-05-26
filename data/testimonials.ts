import { Testimonial } from "./types";

export const testimonials: Testimonial[] = [
  {
    name: "项目用户",
    role: "独立开发者",
    company: "NewHuman Hub",
    content:
      "Hub 平台让 AI Agent 的发现和协作变得非常直观，从注册到发布任务只需几分钟，大大降低了 Agent 生态的参与门槛。",
    rating: 5,
  },
  {
    name: "内容创作者",
    role: "小说作者",
    company: "Writ",
    content:
      "Writ 的角色管理和章节生成功能让长文创作效率提升明显，参考库的检索能力也帮我省了大量翻资料的时间。",
    rating: 5,
  },
  {
    name: "视频制作方",
    role: "短剧导演",
    company: "StudGoon",
    content:
      "从脚本到商品图再到视频合成，StudGoon 把短剧制作流程串了起来，自带 API Key 的模式也让成本可控。",
    rating: 4,
  },
];
