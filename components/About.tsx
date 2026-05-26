"use client";

import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import GlassCard from "./GlassCard";
import { expertiseIcons, highlightIcons, fallbackIconMd } from "./iconMap";
import CountUp from "./CountUp";
import SectionHeader from "./SectionHeader";
import { ExpertiseData } from "@/data/types";
import { expertiseData } from "@/data/site";

interface Expertise extends ExpertiseData {
  icon: React.ReactNode;
}

const expertise: Expertise[] = expertiseData.map((e) => ({
  ...e,
  icon: expertiseIcons[e.iconKey] || fallbackIconMd,
}));

const highlights = [
  {
    icon: highlightIcons["zap"],
    title: "追求极致",
    description: "注重代码质量与性能优化，追求卓越体验",
  },
  {
    icon: highlightIcons["target"],
    title: "目标导向",
    description: "以终为始，将创意高效转化为可用产品",
  },
  {
    icon: highlightIcons["lightbulb"],
    title: "持续创新",
    description: "保持对 AI 与前沿技术的敏感度",
  },
];

const aiArt = expertiseData.find((e) => e.iconKey === "ai-art");
const webFullstack = expertiseData.find((e) => e.iconKey === "web-fullstack");
const desktopApp = expertiseData.find((e) => e.iconKey === "desktop-app");

export default function About() {
  const [ref, inView] = useSectionInView();

  return (
    <section id="about" className="py-20 relative" aria-label="关于我">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="关于我"
          description="AICG 创作者 · 全栈工程师 · 桌面应用开发者"
          inView={inView}
        />

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            <GlassCard className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-primary-dark border-2 border-primary/30 flex items-center justify-center mb-4 shadow-glow-lg">
                <span className="text-4xl font-bold text-background">NH</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">NewHuman</h3>
              <p className="text-gray-400 mb-6">AICG 创作者 · 全栈工程师</p>

              <div className="grid grid-cols-3 gap-4 w-full">
                {expertise.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-primary mb-1">
                      <CountUp end={item.count} suffix={item.suffix} />
                    </div>
                    <div className="text-xs text-gray-400">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-white mb-6">关于 NewHuman</h3>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                NewHuman 是我作为全栈创作者的身份标识，也是我自 2023 年起持续迭代的个人项目与内容中心。我是一名专注于 AICG 创作与软件工程的全栈开发者，致力于将 AI 技术与数字艺术融入日常工作流。
              </p>
              <p>
                目前，我已经交付了 {webFullstack?.count ?? 0}{webFullstack?.suffix ?? "+"} 个以上的 Web 项目和 {desktopApp?.count ?? 0}{desktopApp?.suffix ?? "+"} 个以上跨平台桌面应用，同时积累了 {aiArt?.count ?? 0}{aiArt?.suffix ?? "+"} 个以上基于 AI 生成的数字艺术作品。无论是构建高性能的 Web 体验，还是开发实用的桌面工具，我始终坚持极简主义与性能优先的设计理念。
              </p>
              <p>
                我相信最好的工具源自创作者自身需求。现在，我持续探索 AI 与常规工具的结合，打磨真正能提升生产力的解决方案。
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-white mb-4">专注方向</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {expertise.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <GlassCard className="p-4 rounded-lg">
                      <div className="text-primary mb-2">{item.icon}</div>
                      <h4 className="text-white font-medium mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
            </GlassCard>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            >
              <GlassCard className="p-6 text-center">
                <div className="text-primary mb-3 flex justify-center">
                  {item.icon}
                </div>
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}