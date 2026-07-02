import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Github,
  Mail,
  MapPin,
} from "lucide-react";
import { projectStatusText } from "@/data/types";
import {
  resumeExperienceItems,
  resumeFeaturedProjects,
  resumeHighlights,
  resumePdf,
  resumeProfile,
  resumeSkillGroups,
} from "@/data/resume";
import { siteConfig } from "@/data/site";
import zhCN from "@/locales/zh-CN";

export const metadata: Metadata = {
  title: `${zhCN.resume.title} - ${siteConfig.name}`,
  description: zhCN.resume.description,
  alternates: {
    canonical: `${siteConfig.url}/resume`,
  },
  openGraph: {
    title: `${zhCN.resume.title} - ${siteConfig.name}`,
    description: zhCN.resume.description,
    url: `${siteConfig.url}/resume`,
    type: "profile",
    locale: "zh_CN",
    siteName: siteConfig.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${zhCN.resume.title} - ${siteConfig.name}`,
    description: zhCN.resume.description,
    images: ["/opengraph-image"],
  },
};

export default function ResumePage() {
  const t = zhCN;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:shadow-glow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        {t.common.skipToContent}
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-[100dvh] bg-transparent text-foreground focus:outline-none print:bg-white print:text-black"
      >
        <nav
          className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 print:hidden sm:px-6"
          role="navigation"
          aria-label={t.resume.navAriaLabel}
        >
          <div className="pointer-events-auto mx-auto mt-3 max-w-6xl rounded-full border border-white/10 bg-background/[0.88] px-3 shadow-glow-md backdrop-blur-xl sm:px-4 md:mt-4">
            <div className="flex h-12 items-center justify-between md:h-14">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-full px-2 py-1 font-display text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:text-base md:min-h-10"
              >
                {siteConfig.name}
              </Link>
              <div className="flex items-center gap-2">
                <Link
                  href="/#creations"
                  className="hidden min-h-10 items-center rounded-full border border-white/[0.07] bg-white/[0.035] px-4 py-2 text-sm font-medium text-stone-300/80 transition-all duration-300 hover:bg-white/[0.055] hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:inline-flex"
                >
                  {t.creations.sectionTitle}
                </Link>
                <Link
                  href="/#contact-form"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:min-h-10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t.projectDetail.contactMe}
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <section className="border-b border-white/10 px-4 pb-10 pt-20 print:border-black/20 print:pt-8 sm:px-6 md:pb-14 md:pt-32 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/#creations"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent bg-transparent px-0 py-2 text-sm text-stone-300/70 transition-all duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background print:hidden md:min-h-10 md:border-white/10 md:bg-white/[0.035] md:px-3 md:text-stone-300/80"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.creationDetail.backToCreations}
            </Link>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-sm font-semibold text-primary">{resumeProfile.role}</p>
                <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight text-foreground print:text-black md:text-6xl">
                  {resumeProfile.name}
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300/80 print:text-black/75 md:text-lg md:leading-8">
                  {resumeProfile.summary}
                </p>
              </div>

              <div className="flex flex-col gap-2 text-sm print:hidden sm:flex-row lg:flex-col">
                {resumePdf.available ? (
                  <a
                    href={resumePdf.href}
                    download
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-background shadow-glow-sm transition-all duration-300 hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t.resume.downloadPdf}
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-5 font-semibold text-stone-300/70">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t.resume.pdfPreparing}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 text-sm print:text-black/75">
              <a
                href={`mailto:${resumeProfile.email}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 text-stone-300/80 transition-colors hover:border-primary/30 hover:text-primary print:border-black/20 print:bg-transparent print:text-black"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {resumeProfile.email}
              </a>
              <a
                href={resumeProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 text-stone-300/80 transition-colors hover:border-primary/30 hover:text-primary print:border-black/20 print:bg-transparent print:text-black"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 text-stone-300/80 print:border-black/20 print:bg-transparent print:text-black">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {resumeProfile.location}
              </span>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 print:gap-7 print:py-8 sm:px-6 md:py-14 lg:grid-cols-[1fr_18rem] lg:gap-12 lg:px-8">
          <div className="space-y-10 print:space-y-7">
            <section className="border-t border-white/10 pt-5 print:border-black/20">
              <h2 className="text-xl font-semibold text-foreground print:text-black">
                {t.resume.highlights}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {resumeHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative pl-4 text-sm leading-6 text-stone-300/80 before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary print:text-black/75"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-white/10 pt-5 print:border-black/20">
              <h2 className="text-xl font-semibold text-foreground print:text-black">
                {t.resume.projects}
              </h2>
              <div className="mt-4 grid gap-3">
                {resumeFeaturedProjects.map((project) => (
                  <article
                    key={project.slug}
                    className="rounded-[1.15rem] border border-white/10 bg-white/[0.025] p-4 print:border-black/20 print:bg-transparent"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-foreground print:text-black">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-stone-300/75 print:text-black/70">
                          {project.tagline}
                        </p>
                      </div>
                      <Link
                        href={project.href}
                        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary print:hidden"
                      >
                        {t.resume.viewProject}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                      <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-primary print:border-black/20 print:bg-transparent print:text-black">
                        {projectStatusText[project.status]}
                      </span>
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-stone-300/75 print:border-black/20 print:bg-transparent print:text-black/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="border-t border-white/10 pt-5 print:border-black/20">
              <h2 className="text-xl font-semibold text-foreground print:text-black">
                {t.resume.experience}
              </h2>
              <div className="mt-4 space-y-4">
                {resumeExperienceItems.map((experience) => (
                  <article key={`${experience.year}-${experience.title}`}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-base font-semibold text-foreground print:text-black">
                        {experience.title}
                      </h3>
                      <p className="text-sm text-stone-400/75 print:text-black/60">
                        {experience.year}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-stone-400/75 print:text-black/60">
                      {experience.company} · {experience.location}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-stone-300/75 print:text-black/75">
                      {experience.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start print:static">
            <section className="border-t border-white/10 pt-5 print:border-black/20">
              <h2 className="text-lg font-semibold text-foreground print:text-black">
                {t.resume.skills}
              </h2>
              <div className="mt-4 space-y-5">
                {resumeSkillGroups.map((group) => (
                  <div key={group.category}>
                    <h3 className="text-sm font-semibold text-primary print:text-black">
                      {group.category}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-xs text-stone-300/75 print:border-black/20 print:bg-transparent print:text-black/70"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
