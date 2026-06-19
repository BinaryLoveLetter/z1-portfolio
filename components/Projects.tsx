"use client";

import { forwardRef, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useLocale } from "@/hooks/useLocale";
import { projectCategories } from "@/data/projects";
import { Project, projectStatusText } from "@/data/types";
import SectionHeader from "./SectionHeader";
import SmartLink from "./SmartLink";

type ProjectWithCategory = Project & { category: string; categoryLabel: string };
type ProjectRowProps = {
  project: ProjectWithCategory;
  prefersReducedMotion?: boolean;
};

function statusDot(status: Project["status"]) {
  if (status === "live") return "bg-emerald-400";
  if (status === "beta") return "bg-sky-400";
  if (status === "building") return "bg-amber-300";
  return "bg-violet-300";
}

const ProjectRow = forwardRef<HTMLElement, ProjectRowProps>(function ProjectRow(
  { project, prefersReducedMotion = false },
  ref
) {
  const t = useLocale();
  const rowLabel = `${project.title}，${projectStatusText[project.status]}，${project.categoryLabel}`;

  return (
    <motion.article
      ref={ref}
      role="listitem"
      aria-label={rowLabel}
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
      }
      className="grid gap-4 border-b border-white/10 px-4 py-5 transition-colors duration-300 hover:bg-white/[0.04] md:grid-cols-[1fr_0.75fr_0.58fr_0.9fr_0.56fr] md:items-center"
    >
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
          <span className="text-xs text-stone-400/70">{project.year}</span>
        </div>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-stone-300/75">
          {project.description}
        </p>
      </div>

      <div className="text-sm leading-6 text-stone-300/80">
        <span className="mb-1 block text-xs text-stone-500 md:hidden">
          {t.projects.tableAudience}
        </span>
        {project.audience}
      </div>

      <div>
        <div className="mb-1 text-xs text-stone-500 md:hidden">
          {t.projects.tableStatus}
        </div>
        <div className="inline-flex items-center gap-2 text-sm text-stone-300/80">
          <span className={`h-2 w-2 rounded-full ${statusDot(project.status)}`} aria-hidden="true" />
          {projectStatusText[project.status]}
        </div>
        <div className="mt-1 text-xs text-stone-400/70">{project.categoryLabel}</div>
      </div>

      <div>
        <div className="mb-2 text-xs text-stone-500 md:hidden">
          {t.projects.tableStack}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs text-stone-300/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3 md:justify-end">
        <Link
          href={project.links.detail}
          className="group inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-primary transition-colors hover:text-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          {t.projects.viewDetail}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        {project.links.live && (
          <SmartLink
            href={project.links.live}
            className="inline-flex items-center gap-1.5 rounded-full text-sm text-stone-300/75 transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            {t.projects.liveDemo}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </SmartLink>
        )}
      </div>
    </motion.article>
  );
});

ProjectRow.displayName = "ProjectRow";

export default function Projects() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const [activeTab, setActiveTab] = useState<string>("all");
  const prefersReducedMotion = Boolean(useReducedMotion());

  const allProjects = useMemo(
    () =>
      projectCategories.flatMap((cat) =>
        cat.projects.map((project) => ({
          ...project,
          category: cat.key,
          categoryLabel: cat.label,
        }))
      ),
    []
  );

  const filteredProjects = useMemo(
    () =>
      activeTab === "all"
        ? allProjects
        : allProjects.filter((project) => project.category === activeTab),
    [activeTab, allProjects]
  );

  return (
    <section id="projects" className="relative py-24 md:py-28" aria-label={t.projects.ariaLabel}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.projects.sectionTitle}
          description={t.projects.sectionDescription}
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
        >
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-2 shadow-glow-md">
            <div className="overflow-hidden rounded-[1.3rem] border border-white/[0.07] bg-card shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex flex-col justify-between gap-6 border-b border-white/10 p-4 md:flex-row md:items-end md:p-5">
                <div className="grid grid-cols-3 gap-3 md:w-[28rem]">
                  {projectCategories.map((cat) => (
                    <div key={cat.key} className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
                      <div className="text-2xl font-semibold text-foreground">{cat.projects.length}</div>
                      <div className="mt-1 text-xs leading-5 text-stone-400/70">{cat.label}</div>
                    </div>
                  ))}
                </div>

                <div
                  className="flex flex-wrap gap-2 rounded-full border border-white/[0.07] bg-background/50 p-1"
                  role="group"
                  aria-label={t.projects.filterLabel}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab("all")}
                    aria-pressed={activeTab === "all"}
                    aria-controls="project-results"
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
                      activeTab === "all"
                        ? "bg-primary text-background"
                        : "text-stone-300/75 hover:bg-white/[0.055] hover:text-foreground"
                    }`}
                  >
                    {t.projects.all}
                  </button>
                  {projectCategories.map((cat) => (
                    <button
                      type="button"
                      key={cat.key}
                      onClick={() => setActiveTab(cat.key)}
                      aria-pressed={activeTab === cat.key}
                      aria-controls="project-results"
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
                        activeTab === cat.key
                          ? "bg-primary text-background"
                          : "text-stone-300/75 hover:bg-white/[0.055] hover:text-foreground"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hidden grid-cols-[1fr_0.75fr_0.58fr_0.9fr_0.56fr] border-b border-white/10 px-4 py-3 text-xs text-stone-400/60 md:grid">
                <span>{t.projects.tableProject}</span>
                <span>{t.projects.tableAudience}</span>
                <span>{t.projects.tableStatus}</span>
                <span>{t.projects.tableStack}</span>
                <span className="text-right">{t.projects.tableLinks}</span>
              </div>

              <p className="sr-only" aria-live="polite" aria-atomic="true">
                {t.projects.resultCountPrefix}
                {filteredProjects.length}
                {t.projects.resultCountSuffix}
              </p>

              <div id="project-results" role="list" aria-label={t.projects.resultsLabel}>
                <AnimatePresence mode="popLayout" initial={!prefersReducedMotion}>
                  {filteredProjects.map((project) => (
                    <ProjectRow
                      key={`${project.category}-${project.slug}`}
                      project={project}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
