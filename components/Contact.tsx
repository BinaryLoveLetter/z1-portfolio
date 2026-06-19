"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Send } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { socialLinks } from "@/data/social";
import SectionHeader from "./SectionHeader";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useLocale } from "@/hooks/useLocale";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 50;
const MESSAGE_MAX = 2000;
const FIELD_IDS = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
  messageCounter: "contact-message-counter",
};

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validateForm = useCallback((): boolean => {
    const errors: FormErrors = {};

    if (!formData.name.trim()) {
      errors.name = t.contact.nameRequired;
    } else if (formData.name.length > NAME_MAX) {
      errors.name = t.contact.nameTooLong;
    }

    if (!formData.email.trim()) {
      errors.email = t.contact.emailRequired;
    } else if (!EMAIL_REGEX.test(formData.email)) {
      errors.email = t.contact.emailInvalid;
    }

    if (!formData.message.trim()) {
      errors.message = t.contact.messageRequired;
    } else if (formData.message.length > MESSAGE_MAX) {
      errors.message = t.contact.messageTooLong;
    }

    setFormErrors(errors);
    if (errors.name) {
      nameInputRef.current?.focus();
    } else if (errors.email) {
      emailInputRef.current?.focus();
    } else if (errors.message) {
      messageInputRef.current?.focus();
    }

    return Object.keys(errors).length === 0;
  }, [formData, t]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "/api/contact";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim().slice(0, MESSAGE_MAX),
        }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || `${response.status}`);
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setFormErrors({});
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      const timer = setTimeout(() => setSubmitStatus("idle"), 3000);
      timersRef.current.push(timer);
    }
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (formErrors[name as keyof FormErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <section id="contact" className="relative py-24 md:py-28" aria-label={t.contact.ariaLabel}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.contact.sectionTitle}
          description={t.contact.sectionDescription}
          inView={inView}
        />

        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
          className="grid gap-8 lg:grid-cols-[0.7fr_1fr]"
        >
          <aside className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-2 shadow-glow-md">
            <div className="h-full rounded-[1.3rem] border border-white/[0.07] bg-card p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <h3 className="text-lg font-semibold text-foreground">{t.contact.contactInfoTitle}</h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-stone-300/75">
                <p>
                  <span className="text-stone-400/70">Email：</span>
                  <a
                    className="rounded-sm text-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                    href={`mailto:${siteConfig.email}`}
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p>
                  <span className="text-stone-400/70">GitHub：</span>
                  <a
                    className="rounded-sm text-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.github.replace("https://", "")}
                  </a>
                </p>
                <p className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-primary">
                  {t.contact.replyTime}
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <h4 className="text-sm font-semibold text-foreground">{t.contact.socialTitle}</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-sm text-stone-300/75 transition-all duration-300 hover:border-primary/30 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-2 shadow-glow-lg"
            noValidate
            aria-busy={isSubmitting}
          >
            <div className="rounded-[1.3rem] border border-white/[0.07] bg-card p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-6">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block" htmlFor={FIELD_IDS.name}>
                  <span className="text-sm font-medium text-stone-300/80">{t.contact.nameLabel}</span>
                  <input
                    id={FIELD_IDS.name}
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(formErrors.name)}
                    aria-describedby={formErrors.name ? `${FIELD_IDS.name}-error` : undefined}
                    autoComplete="name"
                    maxLength={NAME_MAX}
                    className={`mt-2 w-full rounded-2xl border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-stone-500 transition-all duration-300 focus:border-primary focus:bg-background/70 focus:outline-none ${
                      formErrors.name ? "border-red-400/70" : "border-white/10"
                    }`}
                    placeholder={t.contact.namePlaceholder}
                  />
                  {formErrors.name && (
                    <span id={`${FIELD_IDS.name}-error`} className="mt-2 block text-sm text-red-300" role="alert">
                      {formErrors.name}
                    </span>
                  )}
                </label>

                <label className="block" htmlFor={FIELD_IDS.email}>
                  <span className="text-sm font-medium text-stone-300/80">{t.contact.emailLabel}</span>
                  <input
                    id={FIELD_IDS.email}
                    ref={emailInputRef}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(formErrors.email)}
                    aria-describedby={formErrors.email ? `${FIELD_IDS.email}-error` : undefined}
                    autoComplete="email"
                    className={`mt-2 w-full rounded-2xl border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-stone-500 transition-all duration-300 focus:border-primary focus:bg-background/70 focus:outline-none ${
                      formErrors.email ? "border-red-400/70" : "border-white/10"
                    }`}
                    placeholder={t.contact.emailPlaceholder}
                  />
                  {formErrors.email && (
                    <span id={`${FIELD_IDS.email}-error`} className="mt-2 block text-sm text-red-300" role="alert">
                      {formErrors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="mt-5 block" htmlFor={FIELD_IDS.message}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-stone-300/80">{t.contact.messageLabel}</span>
                  <span id={FIELD_IDS.messageCounter} className="text-xs text-stone-500" aria-live="polite">
                    {formData.message.length}/{MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  id={FIELD_IDS.message}
                  ref={messageInputRef}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(formErrors.message)}
                  aria-describedby={
                    formErrors.message
                      ? `${FIELD_IDS.messageCounter} ${FIELD_IDS.message}-error`
                      : FIELD_IDS.messageCounter
                  }
                  rows={7}
                  maxLength={MESSAGE_MAX}
                  className={`mt-2 w-full resize-none rounded-2xl border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-stone-500 transition-all duration-300 focus:border-primary focus:bg-background/70 focus:outline-none ${
                    formErrors.message ? "border-red-400/70" : "border-white/10"
                  }`}
                  placeholder={t.contact.messagePlaceholder}
                />
                {formErrors.message && (
                  <span id={`${FIELD_IDS.message}-error`} className="mt-2 block text-sm text-red-300" role="alert">
                    {formErrors.message}
                  </span>
                )}
              </label>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary py-2 pl-2 pr-6 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:cursor-not-allowed disabled:opacity-55 active:scale-[0.98]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 group-hover:translate-x-0.5">
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {isSubmitting ? t.contact.submitting : t.contact.submit}
                </button>
                {submitStatus === "success" && (
                  <p className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300" role="status" aria-live="polite">
                    {t.contact.successReal}
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="rounded-full border border-red-400/20 bg-red-400/10 px-4 py-2 text-sm text-red-300" role="alert">
                    {t.contact.error}
                  </p>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
