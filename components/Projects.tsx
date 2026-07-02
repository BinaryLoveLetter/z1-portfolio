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

function StatusIndicator({ status, size = "md" }: { status: Project["status"]; size?: "sm" | "md" }) {
  const dotSize = size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2";

  return (
    <span className={`relative inline-flex ${dotSize} shrink-0 items-center justify-center`} aria-hidden="true">
      <span className={`absolute inset-0 rounded-full ${statusDot(status)} status-signal-pulse opacity-35`} />
      <span className={`relative rounded-full ${dotSize} ${statusDot(status)}`} />
    </span>
  );
}

const ProjectRow = forwardRef<HTMLElement, ProjectRowProps>(function ProjectRow(
  { project, prefersReducedMotion = false },
  ref
) {
  const t = useLocale();
  const rowLabel = `${project.title}，${project.tagline}，${projectStatusText[project.status]}，${project.categoryLabel}`;
  const liveDemoAriaLabel = project.links.live?.startsWith("http")
    ? `${project.title}，${t.projects.liveDemo}（${t.common.externalAriaSuffix}）`
    : `${project.title}，${t.projects.liveDemo}`;
  const waitlistAriaLabel = project.links.waitlist?.startsWith("http")
    ? `${project.title}，${t.projects.applyBeta}（${t.common.externalAriaSuffix}）`
    : `${project.title}，${t.projects.applyBeta}`;

  return (
    <motion.article
      ref={ref}
      role="listitem"
      aria-label={rowLabel}
      layout={!prefersReducedMotion}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
      }
      className="group/project relative grid overflow-hidden gap-2 rounded-[1rem] border border-white/[0.08] bg-white/[0.025] p-3.5 transition-[background-color,border-color,box-shadow] duration-300 hover:border-primary/20 hover:bg-white/[0.045] hover:shadow-[0_18px_46px_rgba(0,0,0,0.22)] md:grid-cols-[1fr_0.75fr_0.58fr_0.9fr_0.56fr] md:items-center md:gap-4 md:rounded-none md:border-x-0 md:border-t-0 md:border-white/10 md:bg-transparent md:px-4 md:py-5 md:hover:shadow-none"
    >
      <span className="project-row-sheen" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-y-3 left-0 w-px bg-gradient-to-b from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover/project:opacity-100" aria-hidden="true" />
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-[15px] font-semibold leading-5 text-foreground md:text-lg md:leading-6">{project.title}</h3>
          <span className="text-xs text-stone-400/70">{project.year}</span>
        </div>
        <p className="mt-0.5 line-clamp-1 max-w-2xl text-[13px] leading-5 text-stone-300/75 md:mt-1 md:line-clamp-none md:text-sm md:leading-6">
          <span className="md:hidden">{project.tagline}</span>
          <span className="hidden md:inline">{project.description}</span>
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400/75 md:hidden">
          <span className="inline-flex items-center gap-1.5 text-stone-300/80">
            <StatusIndicator status={project.status} size="sm" />
            {projectStatusText[project.status]}
          </span>
          <span className="line-clamp-1 basis-full">
            {t.projects.tableAudience}：{project.audience}
          </span>
        </div>
      </div>

      <div className="hidden text-sm leading-6 text-stone-300/80 md:block">
        {project.audience}
      </div>

      <div className="hidden md:block">
        <div className="inline-flex items-center gap-2 text-sm text-stone-300/80">
          <StatusIndicator status={project.status} />
          {projectStatusText[project.status]}
        </div>
        <div className="mt-1 text-xs text-stone-400/70">{project.categoryLabel}</div>
      </div>

      <div>
        <div className="mb-2 hidden text-xs text-stone-500 md:block">
          {t.projects.tableStack}
        </div>
        <div className="flex flex-wrap gap-1.5 md:gap-2">
          {project.tech.slice(0, 4).map((tech, index) => (
            <span
              key={tech}
              className={`rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-xs text-stone-300/80 md:px-2.5 md:py-1 ${
                index > 2 ? "hidden md:inline-flex" : ""
              }`}
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span
              className="rounded-full border border-white/10 bg-white/[0.025] px-2 py-0.5 text-xs text-stone-400/80 md:hidden"
              aria-label={`${t.projects.moreTechStackPrefix}${project.tech.length - 3}${t.projects.moreTechStackSuffix}`}
            >
              +{project.tech.length - 3}
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-2 border-t border-white/10 pt-2 md:justify-end md:gap-3 md:border-t-0 md:pt-0">
        <Link
          href={project.links.detail}
          className="group inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 text-[13px] font-semibold text-primary transition-all duration-300 hover:text-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-0 md:flex-none md:border-0 md:bg-transparent md:px-0 md:text-sm"
        >
          {t.projects.viewDetail}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        {project.links.live && (
          <SmartLink
            href={project.links.live}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.035] px-3 text-[13px] text-stone-300/85 transition-all duration-300 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-0 md:flex-none md:border-0 md:bg-transparent md:px-0 md:text-sm md:text-stone-300/75"
            ariaLabel={liveDemoAriaLabel}
          >
            {t.projects.liveDemo}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </SmartLink>
        )}
        {!project.links.live && project.links.waitlist && (
          <SmartLink
            href={project.links.waitlist}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.035] px-3 text-[13px] text-stone-300/85 transition-all duration-300 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] md:min-h-0 md:flex-none md:border-0 md:bg-transparent md:px-0 md:text-sm md:text-stone-300/75"
            ariaLabel={waitlistAriaLabel}
          >
            {t.projects.applyBeta}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
  const resultCountText = `${t.projects.resultCountPrefix}${filteredProjects.length}${t.projects.resultCountSuffix}`;
  const selectTab = (tab: string, button: HTMLButtonElement) => {
    setActiveTab(tab);
    button.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="relative py-14 scroll-mt-20 md:py-28 md:scroll-mt-24"
      aria-label={t.projects.ariaLabel}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.projects.sectionTitle}
          description={t.projects.sectionDescription}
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
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-1 shadow-glow-md md:rounded-[1.75rem] md:p-2">
            <div className="overflow-hidden rounded-[1.15rem] border border-white/[0.07] bg-card shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:rounded-[1.3rem]">
              <div className="flex flex-col justify-between gap-2 border-b border-white/10 p-2.5 md:flex-row md:items-end md:gap-6 md:p-5">
                <div className="grid grid-cols-3 gap-2 md:w-[28rem] md:gap-3">
                  {projectCategories.map((cat) => (
                    <div
                      key={cat.key}
                      className="min-w-0 rounded-[1rem] border border-white/[0.07] bg-white/[0.035] p-2 md:rounded-2xl md:p-4"
                      aria-label={`${cat.label}，${cat.projects.length}${t.projects.categoryCountSuffix}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="tabular-nums text-lg font-semibold leading-6 text-foreground md:text-2xl md:leading-8">
                          {cat.projects.length}
                        </div>
                        <span
                          className="hidden rounded-full border border-primary/15 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium leading-4 text-primary/85 md:inline-flex"
                          aria-hidden="true"
                        >
                          {cat.badge}
                        </span>
                      </div>
                      <div className="mt-1 min-w-0 text-[11px] leading-4 text-stone-400/70 sm:text-xs sm:leading-5">
                        <span className="block truncate" title={cat.label}>
                          {cat.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex w-full flex-col items-start gap-2 md:w-auto md:items-end md:gap-3">
                  <div className="relative w-full md:w-auto">
                    <div
                      className="flex w-full snap-x snap-proximity gap-1 overflow-x-auto overscroll-x-contain scroll-px-1 rounded-full border border-white/[0.07] bg-background/50 p-1 pr-5 [scrollbar-width:none] md:w-auto md:max-w-xl md:flex-wrap md:justify-end md:gap-2 md:pr-1 [&::-webkit-scrollbar]:hidden"
                      role="group"
                      aria-label={t.projects.filterLabel}
                    >
                      <button
                        type="button"
                        onClick={(event) => selectTab("all", event.currentTarget)}
                        aria-pressed={activeTab === "all"}
                        aria-controls="project-results"
                        className={`inline-flex min-h-11 shrink-0 snap-start items-center justify-center rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:text-sm md:min-h-0 md:px-4 md:py-2 ${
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
                          onClick={(event) => selectTab(cat.key, event.currentTarget)}
                          aria-pressed={activeTab === cat.key}
                          aria-controls="project-results"
                          className={`inline-flex min-h-11 shrink-0 snap-start items-center justify-center rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:text-sm md:min-h-0 md:px-4 md:py-2 ${
                            activeTab === cat.key
                              ? "bg-primary text-background"
                              : "text-stone-300/75 hover:bg-white/[0.055] hover:text-foreground"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                    <div
                      className="pointer-events-none absolute inset-y-1 right-1 w-5 rounded-r-full bg-gradient-to-l from-card/95 via-card/65 to-transparent md:hidden"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-stone-400/70" aria-hidden="true">
                    {resultCountText}
                  </p>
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
                {resultCountText}
              </p>

              <div
                id="project-results"
                role="list"
                aria-label={t.projects.resultsLabel}
                className="space-y-2 p-2 md:space-y-0 md:p-0"
              >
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
