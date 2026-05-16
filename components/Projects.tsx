"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ExternalLink,
  FolderKanban,
  MapPin,
  MonitorUp,
  Server,
  UserCircle,
} from "lucide-react";
import Image from "next/image";
import { projectCategories } from "@/data/projects";
import { Project } from "@/data/types";
import SectionHeader from "./SectionHeader";

const statusText: Record<NonNullable<Project["status"]>, string> = {
  online: "站内入口",
  local: "本地服务",
  building: "整理中",
  archive: "归档",
};

const statusClass: Record<NonNullable<Project["status"]>, string> = {
  online: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  local: "border-primary/40 bg-primary/10 text-primary",
  building: "border-amber-300/40 bg-amber-300/10 text-amber-200",
  archive: "border-gray-400/30 bg-gray-400/10 text-gray-300",
};

const ProjectCard = ({ project }: { project: Project }) => (
  <motion.div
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
      <div className="absolute top-3 right-3 flex flex-wrap justify-end gap-2">
        <span className="px-2.5 py-1 bg-black/60 backdrop-blur-sm text-primary text-xs font-medium rounded-md border border-primary/20">
          {project.year}
        </span>
        {project.status && (
          <span
            className={`px-2.5 py-1 backdrop-blur-sm text-xs font-medium rounded-md border ${
              statusClass[project.status]
            }`}
          >
            {statusText[project.status]}
          </span>
        )}
      </div>
    </div>

    <div className="relative p-6">
      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <UserCircle className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
          <span className="text-gray-400">{project.role}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <FolderKanban className="w-3.5 h-3.5 text-primary/70 flex-shrink-0" />
          <span className="text-primary/80">{project.result}</span>
        </div>
        {project.port && (
          <div className="flex items-center gap-2 text-sm">
            <Server className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
            <span className="text-gray-400">本地端口 {project.port}</span>
          </div>
        )}
        {project.path && (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
            <span className="text-gray-500 truncate" title={project.path}>
              {project.path}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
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
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors rounded px-2 py-1"
          >
            <ExternalLink className="w-4 h-4" />
            <span>源码</span>
          </a>
        )}
        {project.links.demo && (
          <a
            href={project.links.demo}
            target={project.links.demo.startsWith("#") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors rounded px-2 py-1"
          >
            <MonitorUp className="w-4 h-4" />
            <span>
              {project.links.demo.startsWith("http://localhost")
                ? "本地入口"
                : "访问"}
            </span>
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeTab, setActiveTab] = useState<string>("all");

  const allProjects = projectCategories.flatMap((cat) =>
    cat.projects.map((p) => ({ ...p, category: cat.key }))
  );

  const filteredProjects =
    activeTab === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-20 relative" aria-label="项目展示">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="项目中心"
          description="把 AI、Web、桌面端和研究型项目统一放到个人网站里，先形成清晰入口，再逐步接入真实部署地址、截图和在线演示。"
        />

        <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {projectCategories.map((cat) => (
            <div
              key={cat.key}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <div className="text-2xl font-semibold text-white">
                {cat.projects.length}
              </div>
              <div className="mt-1 text-sm text-gray-400">{cat.label}</div>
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

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={`${project.category}-${project.id}`}
                project={project}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
