import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { allProjects, getProjectBySlug } from "@/data/projects";
import { projectStatusText, projectStatusClass } from "@/data/types";
import { siteConfig } from "@/data/site";
import SmartLink from "@/components/SmartLink";
import BackToTop from "@/components/BackToTop";
import zhCN from "@/locales/zh-CN";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: zhCN.projectDetail.notFoundTitle,
    };
  }

  const url = `${siteConfig.url}/apps/${params.slug}`;

  return {
    title: `${project.title} - BinaryLoveLetter's Blog`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      type: "website",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const t = zhCN;
  const isSelfLive = project.links.live && project.links.live !== "/";

  return (
    <main className="min-h-screen bg-transparent text-foreground">
      <nav
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        role="navigation"
        aria-label={t.projectDetail.navAriaLabel}
      >
        <div className="pointer-events-auto mx-auto mt-4 max-w-6xl rounded-full border border-white/10 bg-background/[0.88] px-3 shadow-glow-md backdrop-blur-xl sm:px-4">
          <div className="flex h-14 items-center justify-between">
            <Link
              href="/"
              className="rounded-full px-2 py-1 font-display text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:text-base"
            >
              BinaryLoveLetter
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/#projects"
                className="hidden rounded-full border border-white/[0.07] bg-white/[0.035] px-4 py-2 text-sm font-medium text-stone-300/80 transition-all duration-300 hover:bg-white/[0.055] hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:inline-flex"
              >
                {t.projectDetail.projectCenter}
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {t.projectDetail.contactMe}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden border-b border-white/10 pt-28 md:pt-36">
        <div className="absolute inset-0 opacity-[0.22]">
          <Image
            src={project.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/[0.86] to-background" />
        </div>
        <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-sm text-stone-300/80 transition-all duration-300 hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.projectDetail.backToCenter}
          </Link>

          <div className="grid gap-10 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-sm font-medium ${
                    projectStatusClass[project.status]
                  }`}
                >
                  {projectStatusText[project.status]}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-sm text-stone-300/80">
                  {project.year}
                </span>
              </div>
              <p className="mb-3 text-lg font-medium text-primary">
                {project.tagline}
              </p>
              <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.02] text-foreground md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-stone-300/80">
                {project.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {isSelfLive ? (
                  <SmartLink
                    href={project.links.live!}
                    className="group inline-flex items-center gap-3 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98]"
                  >
                    {t.projectDetail.liveDemo}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </SmartLink>
                ) : (
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98]"
                  >
                    {t.projectDetail.applyBeta}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                )}
                {project.links.docs && (
                  <SmartLink
                    href={project.links.docs}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-semibold text-stone-300/80 transition-all duration-300 hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  >
                    {t.projectDetail.viewDocs}
                  </SmartLink>
                )}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-2 shadow-glow-hero">
              <div className="rounded-[1.3rem] border border-white/[0.07] bg-card p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="mb-4 text-sm font-medium text-stone-400/70">
                  {t.projectDetail.positioning}
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400/70">{t.projectDetail.targetUser}</div>
                      <p className="mt-1 leading-7 text-stone-200/90">{project.audience}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 border-t border-white/10 pt-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400/70">{t.projectDetail.coreValue}</div>
                      <p className="mt-1 leading-7 text-stone-200/90">{project.value}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <div className="border-t border-white/10 pt-5">
            <h2 className="text-2xl font-semibold text-foreground">{t.projectDetail.currentStage}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-300/80">{project.stage}</p>
          </div>

          <h2 className="mt-12 text-2xl font-semibold text-foreground">{t.projectDetail.mainCapabilities}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-colors duration-300 hover:bg-white/[0.055]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                <span className="text-stone-300/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-2 shadow-glow-md">
          <div className="rounded-[1.3rem] border border-white/[0.07] bg-card p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <h2 className="text-xl font-semibold text-foreground">{t.projectDetail.nextStep}</h2>
            <div className="mt-5 space-y-4">
              {project.nextSteps.map((step, index) => (
                <div key={step} className="flex gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {index + 1}
                  </div>
                  <p className="pt-1 text-sm leading-6 text-stone-300/80">{step}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="mb-3 text-sm text-stone-400/70">{t.projectDetail.techStack}</div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-sm text-stone-300/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </section>
      <BackToTop />
    </main>
  );
}
