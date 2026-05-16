"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ArrowRight,
  ExternalLink,
  Layers3,
  Sparkles,
  UserCircle,
} from "lucide-react";
import { projectCategories } from "@/data/projects";
import { Project, ProjectStatus } from "@/data/types";
import SectionHeader from "./SectionHeader";

const statusText: Record<ProjectStatus, string> = {
  live: "已上线",
  beta: "内测中",
  building: "开发中",
  research: "研究中",
};

const statusClass: Record<ProjectStatus, string> = {
  live: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  beta: "border-primary/40 bg-primary/10 text-primary",
  building: "border-amber-300/40 bg-amber-300/10 text-amber-200",
  research: "border-violet-300/40 bg-violet-300/10 text-violet-200",
};

const ProjectCard = ({ project }: { project: Project }) => (
  <motion.article
    layout
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.3 }}
    whileHover={{ y: -5 }}
    className="relative bg-card backdrop-blur-sm rounded-lg overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-300 group"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:via-primary/5 group-hover:to-primary/0 transition-all duration-500" />

    <div className="relative h-48 overflow-hidden">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute top-3 right-3 flex flex-wrap justify-end gap-2">
        <span className="px-2.5 py-1 bg-black/60 backdrop-blur-sm text-primary text-xs font-medium rounded-md border border-primary/20">
          {project.year}
        </span>
        <span
          className={`px-2.5 py-1 backdrop-blur-sm text-xs font-medium rounded-md border ${
            statusClass[project.status]
          }`}
        >
          {statusText[project.status]}
        </span>
      </div>
    </div>

    <div className="relative p-6">
      <p className="mb-2 text-sm font-medium text-primary">{project.tagline}</p>
      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-400 mb-4 line-clamp-3">{project.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <UserCircle className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
          <span className="text-gray-400">{project.audience}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Sparkles className="w-3.5 h-3.5 text-primary/70 flex-shrink-0" />
          <span className="text-primary/80">{project.value}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 bg-white/5 text-gray-300 text-sm rounded-md border border-white/10 group-hover:border-primary/30 group-hover:text-primary transition-all duration-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href={project.links.detail}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-primary-light"
        >
          查看详情
          <ArrowRight className="h-4 w-4" />
        </Link>
        {project.links.live ? (
          <Link
            href={project.links.live}
            className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-primary/50 hover:text-primary"
          >
            在线体验
            <ExternalLink className="h-4 w-4" />
          </Link>
        ) : (
          <a
            href={project.links.waitlist || "#contact"}
            className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-primary/50 hover:text-primary"
          >
            申请内测
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  </motion.article>
);

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeTab, setActiveTab] = useState<string>("all");

  const allProjects = projectCategories.flatMap((cat) =>
    cat.projects.map((project) => ({ ...project, category: cat.key }))
  );

  const filteredProjects =
    activeTab === "all"
      ? allProjects
      : allProjects.filter((project) => project.category === activeTab);

  return (
    <section id="projects" className="py-20 relative" aria-label="项目中心">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="项目中心"
          description="从本地作品集升级为公开产品目录。这里展示每个项目面向谁、解决什么问题、当前阶段，以及下一步如何体验或申请内测。"
        />

        <div className="mb-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {projectCategories.map((cat) => (
            <div
              key={cat.key}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-2xl font-semibold text-white">
                    {cat.projects.length}
                  </div>
                  <div className="mt-1 text-sm font-medium text-gray-200">
                    {cat.label}
                  </div>
                </div>
                <div className="rounded-md border border-primary/30 bg-primary/10 p-2 text-primary">
                  <Layers3 className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                {cat.description}
              </p>
            </div>
          ))}
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              activeTab === "all"
                ? "bg-primary text-background shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                : "bg-white/5 text-gray-300 border border-white/10 hover:border-primary/50 hover:text-primary"
            }`}
          >
            全部
          </button>
          {projectCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === cat.key
                  ? "bg-primary text-background shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                  : "bg-white/5 text-gray-300 border border-white/10 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={`${project.category}-${project.slug}`}
                project={project}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
