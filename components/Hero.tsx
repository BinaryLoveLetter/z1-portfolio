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

export default function Hero() {
  const t = useLocale();
  const prefersReducedMotion = useReducedMotion();

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 pt-32 md:pt-40"
      aria-label={t.hero.ariaLabel}
    >
      <div
        className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 sm:px-6 md:pb-28 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex min-h-[34rem] flex-col justify-center"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary shadow-glow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {t.hero.statusOpen}
          </div>

          <h1 className="max-w-3xl text-balance font-display text-5xl font-extrabold leading-[1.02] text-foreground sm:text-6xl md:text-7xl">
            {t.hero.title1}
            <span className="block">{t.hero.title2}</span>
          </h1>

          <p className="mt-7 max-w-2xl text-pretty text-base leading-8 text-stone-300/80 md:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#projects"
              data-testid="hero-projects-cta"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98]"
            >
              {t.hero.ctaExplore}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <button
              type="button"
              data-testid="hero-contact-cta"
              onClick={scrollToContact}
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/[0.12] bg-white/[0.035] py-2 pl-2 pr-6 text-sm font-semibold text-foreground transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary/40 hover:bg-white/[0.06] hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              {t.hero.ctaContact}
            </button>
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
            {stats.map((item) => (
              <div key={item.label} className="border-l border-white/10 p-4 first:border-l-0 sm:p-5">
                <dt className="text-xs text-stone-400/70">{item.label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-foreground">
                  {item.value}
                  {item.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex items-center"
        >
          <div className="w-full rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2 shadow-glow-hero">
            <div className="overflow-hidden rounded-[1.3rem] border border-white/[0.07] bg-card shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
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
              <span>{t.hero.tableProject}</span>
              <span>{t.hero.tableStatus}</span>
              <span>{t.hero.tableStack}</span>
              <span>{t.hero.tablePreview}</span>
            </div>

            <div className="divide-y divide-white/10">
              {previewProjects.map((project, index) => (
                <Link
                  key={project.slug}
                  href={project.links.detail}
                  className="group grid gap-4 px-4 py-4 transition-colors duration-300 hover:bg-white/[0.045] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary md:grid-cols-[1.1fr_0.55fr_0.95fr_0.9fr] md:items-center"
                >
                  <div>
                    <div className="text-sm font-semibold text-foreground">{project.title}</div>
                    <p className="mt-1 line-clamp-1 text-xs text-stone-400/70">{project.tagline}</p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-stone-300/80">
                    <span
                      className={`h-2 w-2 rounded-full ${project.status === "live" ? "bg-emerald-400" : project.status === "beta" ? "bg-sky-400" : "bg-amber-300"}`}
                      aria-hidden="true"
                    />
                    {projectStatusText[project.status]}
                  </div>

                  <div className="text-xs leading-5 text-stone-400/75">
                    {project.tech.slice(0, 3).join(" / ")}
                  </div>

                  <div className="relative h-14 overflow-hidden rounded-xl border border-white/10 bg-background">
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
