"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { allProjects } from "@/data/projects";
import { projectStatusText } from "@/data/types";
import { stats } from "@/data/site";
import { useLocale } from "@/hooks/useLocale";

const previewProjects = allProjects.slice(0, 4);
const CONTACT_FORM_ID = "contact-form";
const signalTracks = [
  { className: "left-[-18%] top-[18%] w-[42rem]", delay: "0s", duration: "8.5s" },
  { className: "right-[-22%] top-[34%] w-[38rem]", delay: "-2.2s", duration: "9.6s" },
  { className: "left-[8%] top-[78%] w-[34rem]", delay: "-4.4s", duration: "10.4s" },
] as const;
const signalNodes = [
  { className: "left-[8%] top-[22%]", delay: "0s" },
  { className: "left-[42%] top-[13%]", delay: "-1.4s" },
  { className: "right-[12%] top-[30%]", delay: "-2.8s" },
  { className: "left-[18%] bottom-[14%]", delay: "-4.2s" },
  { className: "right-[28%] bottom-[18%]", delay: "-5.6s" },
] as const;

export default function Hero() {
  const t = useLocale();
  const prefersReducedMotion = useReducedMotion();

  const scrollToContact = () => {
    const target = document.getElementById(CONTACT_FORM_ID) ?? document.getElementById("contact");

    target?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 pt-16 sm:pt-20 md:pt-24 lg:pt-20"
      aria-label={t.hero.ariaLabel}
    >
      <div className="hero-signal-field" aria-hidden="true">
        <div className="hero-signal-grid" />
        <div className="hero-signal-scan" />
        {signalTracks.map((track) => (
          <div
            key={track.className}
            className={`hero-signal-track ${track.className}`}
            style={{ animationDelay: track.delay, animationDuration: track.duration }}
          />
        ))}
        {signalNodes.map((node) => (
          <div
            key={node.className}
            className={`hero-signal-node ${node.className}`}
            style={{ animationDelay: node.delay }}
          />
        ))}
      </div>
      <div
        className="absolute inset-x-0 top-12 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent sm:top-16"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-6 sm:px-6 sm:pb-8 md:gap-8 md:pb-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex flex-col justify-center lg:min-h-[28rem]"
        >
          <div className="mb-1.5 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary shadow-glow-sm md:mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {t.hero.statusOpen}
          </div>

          <h1 className="max-w-3xl text-balance font-display text-[2.85rem] font-extrabold leading-[1.02] text-foreground sm:text-6xl md:text-7xl">
            {t.hero.title1}
            <span className="block">{t.hero.title2}</span>
          </h1>

          <p className="mt-1.5 max-w-xl text-pretty text-base leading-7 text-stone-300/80 md:mt-5 md:max-w-2xl md:text-lg md:leading-8">
            {t.hero.description}
          </p>

          <p className="mt-3 max-w-xl border-l border-primary/40 pl-3 text-sm leading-6 text-stone-300/70 md:mt-4 md:max-w-2xl md:text-[15px]">
            {t.hero.signature}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-row md:mt-7">
            <Link
              href="#projects"
              data-testid="hero-projects-cta"
              className="group inline-flex min-h-11 min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary py-2 pl-3 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:gap-3 sm:pl-5"
            >
              {t.hero.ctaExplore}
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <button
              type="button"
              data-testid="hero-contact-cta"
              onClick={scrollToContact}
              className="group inline-flex min-h-11 min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-white/[0.035] py-2 pl-2 pr-3 text-sm font-semibold text-foreground transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/40 hover:bg-white/[0.06] hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:gap-3 sm:pr-6"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.07] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              {t.hero.ctaContact}
            </button>
          </div>

          <dl className="mt-4 grid max-w-2xl grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-sm md:mt-10">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className="hero-stat-tile border-l border-white/10 p-3.5 first:border-l-0 sm:p-5"
                style={{ animationDelay: `${index * 0.18}s` }}
              >
                <dt className="text-xs text-stone-400/70">{item.label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-foreground">
                  {item.value}
                  {item.suffix}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="#projects"
            className="mt-3 flex min-h-[3.25rem] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-left transition-colors duration-300 hover:border-primary/30 hover:bg-white/[0.055] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.99] md:hidden"
            aria-label={`${t.hero.projectPreviewTitle}，${t.hero.projectPreviewLink}`}
          >
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-stone-400/70">{t.hero.subtitle}</span>
              <span className="mt-1 block text-sm font-semibold text-foreground">{t.hero.projectPreviewTitle}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-primary">
              {t.hero.projectPreviewLink}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-background shadow-glow-sm">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
          }
          className="hidden items-center md:flex"
        >
          <div className="w-full rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2 shadow-glow-hero">
            <div className="overflow-hidden rounded-[1.3rem] border border-white/[0.07] bg-card shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3.5 py-3 md:px-4 md:py-4">
                <div>
                  <p className="text-xs font-medium text-stone-400/70">{t.hero.subtitle}</p>
                  <h2 className="mt-1 text-sm font-semibold text-foreground">{t.hero.projectPreviewTitle}</h2>
                </div>
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-primary transition-colors hover:text-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                  {t.hero.projectPreviewLink}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="hidden grid-cols-[1.1fr_0.55fr_0.95fr_0.9fr] border-b border-white/10 px-4 py-2 text-xs text-stone-400/60 md:grid">
                <span className="truncate" title={t.hero.tableProject}>
                  {t.hero.tableProject}
                </span>
                <span className="truncate" title={t.hero.tableStatus}>
                  {t.hero.tableStatus}
                </span>
                <span className="truncate" title={t.hero.tableStack}>
                  {t.hero.tableStack}
                </span>
                <span className="truncate" title={t.hero.tablePreview}>
                  {t.hero.tablePreview}
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {previewProjects.map((project, index) => (
                  <Link
                    key={project.slug}
                    href={project.links.detail}
                    className="group block px-3.5 py-3 transition-colors duration-300 hover:bg-white/[0.045] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary md:grid md:grid-cols-[1.1fr_0.55fr_0.95fr_0.9fr] md:items-start md:gap-3 md:px-4 md:py-3.5"
                  >
                    <div>
                      <div className="text-sm font-semibold text-foreground">{project.title}</div>
                      <p
                        className="mt-1 line-clamp-1 text-xs text-stone-400/70 md:max-w-full lg:max-w-[48ch]"
                        title={project.tagline}
                      >
                        {project.tagline}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-300/75 md:hidden">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${project.status === "live" ? "bg-emerald-400" : project.status === "beta" ? "bg-sky-400" : "bg-amber-300"}`}
                            aria-hidden="true"
                          />
                          {projectStatusText[project.status]}
                        </span>
                        <span className="text-stone-400/70">{project.tech.slice(0, 2).join(" / ")}</span>
                      </div>
                    </div>

                    <div className="hidden items-center gap-2 text-xs text-stone-300/80 md:flex">
                      <span
                        className={`h-2 w-2 rounded-full ${project.status === "live" ? "bg-emerald-400" : project.status === "beta" ? "bg-sky-400" : "bg-amber-300"}`}
                        aria-hidden="true"
                      />
                      <span className="truncate" title={projectStatusText[project.status]}>
                        <span className="font-medium text-stone-200">{projectStatusText[project.status]}</span>
                      </span>
                    </div>

                    <div
                      className="hidden truncate text-xs leading-5 text-stone-400/75 md:block"
                      title={project.tech.slice(0, 3).join(" / ")}
                    >
                      {project.tech.slice(0, 3).join(" / ")}
                    </div>

                    <div className="relative hidden h-12 overflow-hidden rounded-xl border border-white/10 bg-background md:block">
                      <Image
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        fill
                        priority={index === 0}
                        sizes="(min-width: 768px) 180px, calc(100vw - 4rem)"
                        className="object-cover opacity-80 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

