"use client";

import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { Send, Github, Mail } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { socialLinks, socialIconMap } from "@/data/social";
import { siteConfig } from "@/data/site";
import { socialIcons, fallbackIconMd } from "./iconMap";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [ref, inView] = useSectionInView();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isDemo, setIsDemo] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;

    if (!endpoint) {
      const t1 = setTimeout(() => {
        setIsSubmitting(false);
        setIsDemo(true);
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        const t2 = setTimeout(() => {
          setSubmitStatus("idle");
          setIsDemo(false);
        }, 3000);
        timersRef.current.push(t2);
      }, 1500);
      timersRef.current.push(t1);
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error(`${res.status}`);

      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      const t3 = setTimeout(() => setSubmitStatus("idle"), 3000);
      timersRef.current.push(t3);
    } catch {
      setIsSubmitting(false);
      setSubmitStatus("error");
      const t4 = setTimeout(() => setSubmitStatus("idle"), 3000);
      timersRef.current.push(t4);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    const currentTimers = timersRef.current;
    return () => {
      currentTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <section id="contact" className="py-20 relative" aria-label="联系我">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="联系我"
          description="有项目想法或合作机会？欢迎与我联系"
          inView={inView}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard className="p-8" hover={false}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  姓名
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="您的姓名"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  邮箱
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="请输入您的邮箱"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  消息
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="请输入您的消息..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-primary text-background font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    发送中...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    发送消息
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-center text-sm"
                  role="alert"
                  aria-live="polite"
                >
                  {isDemo
                    ? "演示模式：消息未实际发送，仅模拟提交流程"
                    : "消息发送成功！我会尽快回复您。"}
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-center text-sm"
                  role="alert"
                  aria-live="polite"
                >
                  发送失败，请稍后重试或直接通过邮箱联系我。
                </motion.div>
              )}

              {!process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT && (
                <p className="text-sm text-amber-400/80 text-center">
                  * 此表单当前为演示模式，实际发送功能需要配置后端支持
                </p>
              )}
            </form>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <GlassCard className="p-8" hover={false}>
              <h3 className="text-xl font-semibold text-white mb-6">
                社交媒体
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 px-4 py-3 bg-white/5 rounded-lg text-gray-300 ${link.color} transition-colors duration-300 hover:bg-white/10`}
                  >
                    {socialIcons[socialIconMap[link.name]] || fallbackIconMd}
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-8" hover={false}>
              <h3 className="text-xl font-semibold text-white mb-4">
                其他联系方式
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-gray-300">{siteConfig.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      工作日 24 小时内回复
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Github className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-gray-300">{siteConfig.github.replace("https://", "")}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      查看我的开源项目
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="bg-gradient-to-r from-primary/10 to-primary-dark/10 rounded-xl p-8 border border-primary/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                合作机会
              </h3>
              <p className="text-gray-300 leading-relaxed">
                我对以下类型的合作项目特别感兴趣：
              </p>
              <ul className="mt-4 space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>AI 驱动的创意项目</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>创新的 Web 应用程序</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>桌面工具和实用程序</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>技术咨询和顾问服务</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}