"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Image as ImageIcon, Monitor, User, Zap, Target, Lightbulb } from "lucide-react";
import CountUp from "./CountUp";
import SectionHeader from "./SectionHeader";

const expertise = [
  {
    icon: <ImageIcon className="w-6 h-6" />,
    title: "AICG 创作",
    description: "使用 Stable Diffusion 等 AI 工具创作沉浸式数字艺术作品",
    count: 200,
    suffix: "+",
    label: "AI 艺术作品",
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: "Web 开发",
    description: "构建响应式、高性能的现代 Web 应用程序",
    count: 30,
    suffix: "+",
    label: "Web 项目",
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: "GUI 桌面应用",
    description: "使用 Electron + Python 开发跨平台桌面工具",
    count: 15,
    suffix: "+",
    label: "桌面应用",
  },
];

const highlights = [
  { icon: <Zap className="w-5 h-5" />, text: "AI 创意落地为产品" },
  { icon: <Target className="w-5 h-5" />, text: "全栈独立交付能力" },
  { icon: <Lightbulb className="w-5 h-5" />, text: "技术与艺术双驱动" },
];

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 relative" aria-label="关于我">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="关于我"
          description={
            <>
              我是一名热衷于探索技术与艺术边界的创意开发者，专注于将
              <span className="text-primary font-semibold">AI 技术</span>与
              <span className="text-primary font-semibold">创意设计</span>相结合，
              创造独特的数字体验。
            </>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 bg-card backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/10 bg-gradient-to-br from-primary/5 to-transparent">
              <div className="w-28 h-28 rounded-full bg-white/5 border-2 border-primary/30 flex items-center justify-center mb-4">
                <User className="w-14 h-14 text-primary/60" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-1">AI & Creative Technologist</h3>
              <p className="text-gray-400 text-sm text-center">AICG · 全栈 · 桌面应用</p>
            </div>

            <div className="md:w-2/3 p-8">
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                我相信技术是推动创意的引擎，而创意是赋予技术灵魂的火花。
                通过将最新的 AI 技术与传统开发技能相结合，我致力于打造既实用又美观的数字产品。
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-lg border border-white/5"
                  >
                    <span className="text-primary flex-shrink-0">{item.icon}</span>
                    <span className="text-gray-300 text-sm font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-card backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)]"
            >
              <div className="text-primary mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                {item.description}
              </p>
              <div className="text-3xl font-bold text-primary mb-1">
                <CountUp end={item.count} suffix={item.suffix} />
              </div>
              <div className="text-sm text-gray-500">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
