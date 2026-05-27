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
import { useLocale } from "@/hooks/useLocale";

export default function Contact() {
  const t = useLocale();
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
    <section id="contact" className="py-20 relative" aria-label={t.contact.ariaLabel}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.contact.sectionTitle}
          description={t.contact.sectionDescription}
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
                  {t.contact.nameLabel}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder={t.contact.namePlaceholder}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder={t.contact.emailPlaceholder}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder={t.contact.messagePlaceholder}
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
                    {t.contact.submitting}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.contact.submit}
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
                    ? t.contact.successDemo
                    : t.contact.successReal}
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
                  {t.contact.error}
                </motion.div>
              )}

              {!process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT && (
                <p className="text-sm text-amber-400/80 text-center">
                  {t.contact.demoNotice}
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
                {t.contact.socialTitle}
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
                {t.contact.contactInfoTitle}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-gray-300">{siteConfig.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {t.contact.replyTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Github className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-gray-300">{siteConfig.github.replace("https://", "")}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {t.contact.githubLabel}
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="bg-gradient-to-r from-primary/10 to-primary-dark/10 rounded-xl p-8 border border-primary/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                {t.contact.collabTitle}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {t.contact.collabDescription}
              </p>
              <ul className="mt-4 space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{t.contact.collabItems[0]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{t.contact.collabItems[1]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{t.contact.collabItems[2]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{t.contact.collabItems[3]}</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}