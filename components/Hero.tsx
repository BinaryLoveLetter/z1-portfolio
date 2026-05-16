"use client";

import { motion } from "framer-motion";
import { ArrowDown, Code, Image as ImageIcon, Monitor, Download, FileText } from "lucide-react";
import TypewriterText from "./TypewriterText";
import CountUp from "./CountUp";

const stats = [
  { icon: <Code className="w-5 h-5" />, value: 50, label: "完成项目", suffix: "+" },
  { icon: <ImageIcon className="w-5 h-5" />, value: 200, label: "AI 艺术作品", suffix: "+" },
  { icon: <Monitor className="w-5 h-5" />, value: 8, label: "年经验", suffix: "" },
];

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="首页横幅"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              开放机会中
            </span>
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
              <TypewriterText text="AI & Creative Technologist" speed={100} delay={500} />
            </span>
          </div>
          <span className="text-gray-400 text-sm">
            AICG 创作 · 全栈开发 · 桌面应用
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6"
        >
          探索数字艺术的
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark mt-2">
            无限可能
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          专注于{" "}
          <span className="text-primary font-semibold">AICG 创作</span>
          {"、"}
          <span className="text-primary font-semibold">Web 开发</span>
          {" 与 "}
          <span className="text-primary font-semibold">GUI 桌面应用</span>
          {"，"}
          创造独特的数字体验
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-3 bg-primary text-background font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            <span className="relative z-10 flex items-center gap-2">
              探索我的作品
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-primary-dark transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </button>

          <a
            href="/resume.pdf"
            download
            className="group flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/20 text-white font-medium rounded-lg hover:border-primary/50 hover:text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            <FileText className="w-4 h-4" />
            下载简历
            <Download className="w-3 h-3 opacity-60" />
          </a>

          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 px-6 py-3 text-gray-300 hover:text-primary font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded-lg"
          >
            联系我 →
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-primary mb-2 flex justify-center" aria-hidden="true">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
