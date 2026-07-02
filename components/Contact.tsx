"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Send } from "lucide-react";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { socialLinks } from "@/data/social";
import { EMAIL_MAX } from "@/lib/contact";
import SectionHeader from "./SectionHeader";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useLocale } from "@/hooks/useLocale";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 50;
const MESSAGE_MAX = 2000;
const CONTACT_FORM_HEADER_VALUE = siteConfig.name;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";
const FIELD_IDS = {
  form: "contact-form",
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
  messageCounter: "contact-message-counter",
  turnstile: "contact-turnstile",
  turnstileError: "contact-turnstile-error",
};

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "dark" | "light" | "auto";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      "timeout-callback": () => void;
    }
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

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
  const statusRef = useRef<HTMLParagraphElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [turnstileScriptReady, setTurnstileScriptReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormReady, setIsFormReady] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const submitMessage =
    submitStatus === "success" ? t.contact.successReal : submitStatus === "error" ? t.contact.error : "";

  const validateForm = useCallback((): boolean => {
    const errors: FormErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errors.name = t.contact.nameRequired;
    } else if (trimmedName.length > NAME_MAX) {
      errors.name = t.contact.nameTooLong;
    }

    if (!trimmedEmail) {
      errors.email = t.contact.emailRequired;
    } else if (trimmedEmail.length > EMAIL_MAX) {
      errors.email = t.contact.emailTooLong;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = t.contact.emailInvalid;
    }

    if (!trimmedMessage) {
      errors.message = t.contact.messageRequired;
    } else if (trimmedMessage.length > MESSAGE_MAX) {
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

  const resetTurnstile = useCallback(() => {
    setTurnstileToken("");
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setTurnstileError(true);
      return;
    }

    setIsSubmitting(true);
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "/api/contact";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Contact-Form": CONTACT_FORM_HEADER_VALUE,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim().slice(0, MESSAGE_MAX),
          website: formData.website.trim(),
          ...(TURNSTILE_SITE_KEY ? { turnstileToken } : {}),
        }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || `${response.status}`);
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "", website: "" });
      setFormErrors({});
      if (TURNSTILE_SITE_KEY) {
        resetTurnstile();
      }
    } catch {
      setSubmitStatus("error");
      if (TURNSTILE_SITE_KEY) {
        resetTurnstile();
      }
    } finally {
      setIsSubmitting(false);
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];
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

    if (submitStatus !== "idle") {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];
      setSubmitStatus("idle");
    }
  };

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileScriptReady || !turnstileContainerRef.current || !window.turnstile) {
      return;
    }

    if (turnstileWidgetIdRef.current) return;

    const widgetId = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "dark",
      callback: (token) => {
        setTurnstileToken(token);
        setTurnstileError(false);
      },
      "expired-callback": () => {
        setTurnstileToken("");
        setTurnstileError(true);
      },
      "error-callback": () => {
        setTurnstileToken("");
        setTurnstileError(true);
      },
      "timeout-callback": () => {
        setTurnstileToken("");
        setTurnstileError(true);
      },
    });

    turnstileWidgetIdRef.current = widgetId;

    return () => {
      if (window.turnstile && turnstileWidgetIdRef.current) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
      }
      turnstileWidgetIdRef.current = null;
    };
  }, [turnstileScriptReady]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    setIsFormReady(true);
  }, []);

  useEffect(() => {
    if (submitStatus === "idle") return;

    statusRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  }, [prefersReducedMotion, submitStatus]);

  return (
    <section
      id="contact"
      className="relative py-14 scroll-mt-20 md:py-28 md:scroll-mt-24"
      aria-label={t.contact.ariaLabel}
    >
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setTurnstileScriptReady(true)}
        />
      )}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.contact.sectionTitle}
          description={t.contact.sectionDescription}
          inView={inView}
        />

        <motion.div
          ref={ref}
          initial={false}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
          className="grid gap-5 md:gap-8 lg:grid-cols-[0.7fr_1fr]"
        >
          <aside className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-1 shadow-glow-md md:rounded-[1.75rem] md:p-2">
            <div className="h-full rounded-[1.15rem] border border-white/[0.07] bg-card p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:rounded-[1.3rem] md:p-5">
              <h3 className="text-[15px] font-semibold leading-5 text-foreground md:text-lg md:leading-6">{t.contact.contactInfoTitle}</h3>
              <div className="mt-3 space-y-2.5 text-sm leading-6 text-stone-300/75 md:mt-5 md:space-y-4 md:leading-7">
                <p className="flex flex-wrap items-center gap-x-1 gap-y-1">
                  <span className="text-stone-400/70">Email：</span>
                  <a
                    className="-mx-1 inline-flex min-h-11 items-center rounded-lg px-1 text-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:mx-0 md:inline md:min-h-0 md:px-0"
                    href={`mailto:${siteConfig.email}`}
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p className="flex flex-wrap items-center gap-x-1 gap-y-1">
                  <span className="text-stone-400/70">GitHub：</span>
                  <a
                    className="-mx-1 inline-flex min-h-11 items-center rounded-lg px-1 text-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:mx-0 md:inline md:min-h-0 md:px-0"
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.contact.githubLabel}（${t.common.externalAriaSuffix}）`}
                  >
                    {siteConfig.github.replace("https://", "")}
                  </a>
                </p>
                <p className="rounded-2xl border border-primary/20 bg-primary/10 px-3 py-2 text-primary md:px-4 md:py-3">
                  {t.contact.replyTime}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-3.5 md:mt-8 md:pt-5">
                <h4 className="text-sm font-semibold text-foreground">{t.contact.socialTitle}</h4>
                <div className="mt-2.5 flex flex-wrap gap-2 md:mt-4">
                  {socialLinks.map((link) => {
                    const isExternal = link.href.startsWith("http");

                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-sm text-stone-300/75 transition-all duration-300 hover:border-primary/30 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-0 md:px-3 md:py-1.5"
                        aria-label={
                          isExternal ? `${link.name}（${t.common.externalAriaSuffix}）` : link.name
                        }
                      >
                        {link.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          <form
            id={FIELD_IDS.form}
            onSubmit={handleSubmit}
            className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-1 shadow-glow-lg md:rounded-[1.75rem] md:p-2"
            noValidate
            data-ready={isFormReady}
            aria-busy={isSubmitting}
          >
            <div className="rounded-[1.15rem] border border-white/[0.07] bg-card p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:rounded-[1.3rem] md:p-6">
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid gap-3.5 md:grid-cols-2 md:gap-5">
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
                    autoCapitalize="words"
                    autoCorrect="off"
                    enterKeyHint="next"
                    maxLength={NAME_MAX}
                    className={`mt-1.5 min-h-12 w-full rounded-2xl border bg-background/50 px-3.5 py-2.5 text-base text-foreground placeholder:text-stone-500 transition-all duration-300 focus:border-primary focus:bg-background/70 focus:outline-none md:mt-2 md:px-4 md:py-3 md:text-sm ${
                      formErrors.name ? "border-red-400/70" : "border-white/10"
                    }`}
                    placeholder={t.contact.namePlaceholder}
                  />
                  {formErrors.name && (
                    <span id={`${FIELD_IDS.name}-error`} className="mt-1.5 block text-sm text-red-300 md:mt-2" role="alert">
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
                    autoCapitalize="none"
                    autoCorrect="off"
                    enterKeyHint="next"
                    inputMode="email"
                    maxLength={EMAIL_MAX}
                    spellCheck={false}
                    className={`mt-1.5 min-h-12 w-full rounded-2xl border bg-background/50 px-3.5 py-2.5 text-base text-foreground placeholder:text-stone-500 transition-all duration-300 focus:border-primary focus:bg-background/70 focus:outline-none md:mt-2 md:px-4 md:py-3 md:text-sm ${
                      formErrors.email ? "border-red-400/70" : "border-white/10"
                    }`}
                    placeholder={t.contact.emailPlaceholder}
                  />
                  {formErrors.email && (
                    <span id={`${FIELD_IDS.email}-error`} className="mt-1.5 block text-sm text-red-300 md:mt-2" role="alert">
                      {formErrors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="mt-3.5 block md:mt-5" htmlFor={FIELD_IDS.message}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-stone-300/80">{t.contact.messageLabel}</span>
                  <span id={FIELD_IDS.messageCounter} className="text-xs text-stone-500">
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
                  rows={5}
                  enterKeyHint="send"
                  maxLength={MESSAGE_MAX}
                  className={`mt-1.5 min-h-[8.5rem] w-full resize-none rounded-2xl border bg-background/50 px-3.5 py-2.5 text-base text-foreground placeholder:text-stone-500 transition-all duration-300 focus:border-primary focus:bg-background/70 focus:outline-none md:mt-2 md:min-h-[9.125rem] md:px-4 md:py-3 md:text-sm ${
                    formErrors.message ? "border-red-400/70" : "border-white/10"
                  }`}
                  placeholder={t.contact.messagePlaceholder}
                />
                {formErrors.message && (
                  <span id={`${FIELD_IDS.message}-error`} className="mt-1.5 block text-sm text-red-300 md:mt-2" role="alert">
                    {formErrors.message}
                  </span>
                )}
              </label>

              {TURNSTILE_SITE_KEY && (
                <div className="mt-3.5 md:mt-5">
                  <div
                    id={FIELD_IDS.turnstile}
                    ref={turnstileContainerRef}
                    aria-describedby={turnstileError ? FIELD_IDS.turnstileError : undefined}
                  />
                  {turnstileError && (
                    <p id={FIELD_IDS.turnstileError} className="mt-2 text-sm text-red-300" role="alert">
                      {t.contact.turnstileRequired}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-6 md:gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-primary py-2 pl-2 pr-6 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:cursor-not-allowed disabled:opacity-55 active:scale-[0.98] sm:w-auto"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 group-hover:translate-x-0.5">
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {isSubmitting ? t.contact.submitting : t.contact.submit}
                </button>
                <p
                  ref={statusRef}
                  className={
                    submitStatus === "idle"
                      ? "sr-only"
                      : `scroll-mb-6 w-full rounded-2xl border px-4 py-2 text-center text-sm sm:w-auto sm:rounded-full sm:text-left ${
                          submitStatus === "success"
                            ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                            : "border-red-400/20 bg-red-400/10 text-red-300"
                        }`
                  }
                  role={submitStatus === "error" ? "alert" : "status"}
                  aria-live={submitStatus === "error" ? "assertive" : "polite"}
                  aria-atomic="true"
                >
                  {submitMessage}
                </p>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
