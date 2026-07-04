import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Database, Layers3, Mail, MonitorDot, Sparkles, TerminalSquare } from "lucide-react";
import { allProjects, projectCategories } from "@/data/projects";
import { siteConfig, stats } from "@/data/site";
import { Project, projectStatusText } from "@/data/types";

type ProjectWithCategory = Project & {
  categoryLabel: string;
};

const featuredSlugs = [
  "newhuman-hub",
  "writ",
  "studgoon",
  "kaleido",
  "modao-lunhui",
  "aihot",
];

const archiveSegments = [
  { label: "AI 工具", countLabel: "Agent / Prompt / 图像", icon: Sparkles },
  { label: "Web 产品", countLabel: "平台 / 中台 / 站点", icon: MonitorDot },
  { label: "游戏交互", countLabel: "Unity / 文本 / 社交", icon: Layers3 },
  { label: "基础设施", countLabel: "MCP / 数据 / 运维", icon: Database },
] as const;

function statusClass(status: Project["status"]) {
  if (status === "live") return "border-emerald-300/30 bg-emerald-300/10 text-emerald-200";
  if (status === "beta") return "border-cyan-300/30 bg-cyan-300/10 text-cyan-100";
  if (status === "building") return "border-amber-300/30 bg-amber-300/10 text-amber-100";
  return "border-stone-300/25 bg-stone-300/10 text-stone-200";
}

function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug) ?? allProjects[0];
}

function getCategoryLabel(project: Project) {
  return projectCategories.find((category) =>
    category.projects.some((item) => item.slug === project.slug)
  )?.label ?? "项目档案";
}

function ProjectStrip({ project, index }: { project: ProjectWithCategory; index: number }) {
  return (
    <Link
      href={project.links.detail}
      prefetch={false}
      className="group grid min-h-[5rem] grid-cols-[minmax(0,1fr)_5.25rem] gap-3 border-t border-white/10 px-3 py-3 transition-colors hover:bg-white/[0.035] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary md:grid-cols-[minmax(0,1.3fr)_0.72fr_0.7fr_6.5rem] md:items-center md:px-4"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-stone-500">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="truncate text-sm font-semibold text-foreground md:text-[15px]">{project.title}</h3>
        </div>
        <p className="mt-1 line-clamp-1 text-xs leading-5 text-stone-400/80">{project.tagline}</p>
      </div>
      <div className="hidden min-w-0 text-xs leading-5 text-stone-400/80 md:block">
        <span className="line-clamp-2">{project.role}</span>
      </div>
      <div className="hidden md:block">
        <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusClass(project.status)}`}>
          {projectStatusText[project.status]}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-md border border-white/10 bg-white/[0.035]">
        <div className="relative h-[4.25rem]">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="140px"
            className="object-cover opacity-75 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transform-none"
          />
        </div>
      </div>
    </Link>
  );
}

export default function ProjectArchiveHome() {
  const featuredProjects = featuredSlugs.map(getProject).filter(Boolean) as Project[];
  const primaryProject = featuredProjects[0];
  const projectIndex = allProjects.slice(0, 14).map((project) => ({
    ...project,
    categoryLabel: getCategoryLabel(project),
  }));
  const previewGallery = (primaryProject.gallery?.length ? primaryProject.gallery : [primaryProject.image]).slice(0, 4);

  return (
    <section
      id="projects"
      className="relative border-b border-white/10 px-4 pb-10 pt-20 scroll-mt-20 sm:px-5 md:pb-14 md:pt-24 lg:px-5 2xl:px-8"
      aria-label="项目资产库"
    >
      <div className="mx-auto grid max-w-[1500px] gap-4 lg:grid-cols-[20rem_minmax(0,1fr)_19rem] xl:grid-cols-[21rem_minmax(0,1fr)_20rem]">
        <aside className="grid content-start gap-3 lg:sticky lg:top-20 lg:self-start">
          <div id="about" className="overflow-hidden border border-white/10 bg-white/[0.035] p-4 scroll-mt-24">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase text-primary/80">Project Archive</p>
                <h1 className="mt-2 text-[2rem] font-semibold leading-none text-foreground xl:text-[2.15rem]">
                  {siteConfig.name}
                </h1>
              </div>
              <span className="flex h-10 w-10 items-center justify-center border border-primary/25 bg-primary/10 text-primary">
                <TerminalSquare aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-stone-300/78">
              我把做过、正在迭代、适合展示的项目集中在这里。你可以按截图、方向和状态快速浏览 AI Agent、Web 产品、桌面工具和游戏实验。
            </p>
            <div className="mt-4 grid grid-cols-3 border border-white/10 bg-background/45">
              {stats.map((item) => (
                <div key={item.label} className="border-l border-white/10 p-3 first:border-l-0">
                  <div className="text-xl font-semibold text-foreground">
                    {item.value}
                    {item.suffix}
                  </div>
                  <div className="mt-1 text-[11px] text-stone-500">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-primary px-3 text-sm font-semibold text-background transition-colors hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                联系合作
              </Link>
              <Link
                href="/resume"
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/12 bg-white/[0.035] px-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/35 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                公开简历
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div id="skills" className="border border-white/10 bg-white/[0.025] p-3 scroll-mt-24">
            <h2 className="px-1 text-sm font-semibold text-foreground">能力索引</h2>
            <div className="mt-3 grid gap-2">
              {archiveSegments.map(({ label, countLabel, icon: Icon }) => (
                <div key={label} className="grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-3 border border-white/[0.08] bg-background/35 p-2.5">
                  <span className="flex h-8 w-8 items-center justify-center bg-white/[0.045] text-primary">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-stone-200">{label}</span>
                    <span className="block truncate text-xs text-stone-500">{countLabel}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="grid gap-4">
          <div className="grid gap-4">
            <Link
              href={primaryProject.links.detail}
              prefetch={false}
              className="group overflow-hidden border border-white/10 bg-white/[0.035] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <div className="relative aspect-[16/10] min-h-[20rem] bg-background">
                <Image
                  src={primaryProject.image}
                  alt={`${primaryProject.title} 项目截图`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 520px, (min-width: 1024px) 60vw, 100vw"
                  className="object-cover opacity-88 transition duration-700 group-hover:scale-[1.025] motion-reduce:transform-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex border px-2.5 py-1 text-[11px] font-medium ${statusClass(primaryProject.status)}`}>
                      {projectStatusText[primaryProject.status]}
                    </span>
                    <span className="border border-white/12 bg-background/60 px-2.5 py-1 text-[11px] text-stone-300">
                      {getCategoryLabel(primaryProject)}
                    </span>
                  </div>
                  <h2 className="mt-3 max-w-xl text-2xl font-semibold leading-tight text-foreground md:text-4xl">
                    {primaryProject.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-300/82 md:text-base">
                    {primaryProject.tagline}
                  </p>
                </div>
              </div>
            </Link>

            <div className="border border-white/10 bg-white/[0.025]">
              <div className="border-b border-white/10 p-4">
                <p className="font-mono text-[11px] uppercase text-primary/80">Selected Project</p>
                <h2 className="mt-2 text-xl font-semibold text-foreground">{primaryProject.title}</h2>
                <p className="mt-2 text-sm leading-6 text-stone-300/75">{primaryProject.value}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 p-3">
                {previewGallery.map((image, index) => (
                  <div key={image} className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-background">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="180px"
                      className="object-cover opacity-80"
                    />
                    <span className="absolute left-2 top-2 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-stone-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 p-4">
                <div className="flex flex-wrap gap-1.5">
                  {primaryProject.tech.slice(0, 5).map((tech) => (
                    <span key={tech} className="border border-white/10 bg-white/[0.035] px-2 py-1 text-xs text-stone-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={primaryProject.links.detail}
                  prefetch={false}
                  className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                  查看项目详情
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.025]">
            <div className="grid gap-3 border-b border-white/10 p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase text-primary/80">Project Index</p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">项目索引</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {projectCategories.map((category) => (
                  <span key={category.key} className="border border-white/10 bg-background/45 px-2.5 py-1 text-xs text-stone-300">
                    {category.label} · {category.projects.length}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden grid-cols-[minmax(0,1fr)_0.72fr_0.7fr_6.5rem] border-b border-white/10 px-4 py-2 text-[11px] text-stone-500 md:grid">
              <span>项目</span>
              <span>角色</span>
              <span>状态</span>
              <span>截图</span>
            </div>
            <div>
              {projectIndex.map((project, index) => (
                <ProjectStrip key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>

        <aside className="grid content-start gap-4 lg:sticky lg:top-20 lg:self-start">
          <div className="border border-white/10 bg-white/[0.035] p-4">
            <p className="font-mono text-[11px] uppercase text-primary/80">Archive Health</p>
            <div className="mt-4 grid gap-3">
              {[
                ["项目总数", allProjects.length.toString()],
                ["截图资产", "100+"],
                ["主线方向", "AI / Web / Game"],
                ["线上状态", "已部署"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                  <span className="text-xs text-stone-500">{label}</span>
                  <strong className="text-sm font-semibold text-stone-100">{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.025] p-4">
            <p className="font-mono text-[11px] uppercase text-primary/80">Featured Queue</p>
            <div className="mt-3 grid gap-2">
              {featuredProjects.slice(1).map((project) => (
                <Link
                  key={project.slug}
                  href={project.links.detail}
                  prefetch={false}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border border-white/[0.08] bg-background/35 p-2 transition-colors hover:border-primary/25 hover:bg-white/[0.035] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                  <span className="relative overflow-hidden bg-white/[0.035]">
                    <span className="relative block aspect-square">
                      <Image src={project.image} alt="" fill sizes="48px" className="object-cover opacity-75" />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-stone-100">{project.title}</span>
                    <span className="mt-1 block truncate text-xs text-stone-500">{project.tech.slice(0, 2).join(" / ")}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
