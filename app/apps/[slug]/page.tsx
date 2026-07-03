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
import ProjectGallery from "@/components/ProjectGallery";
import zhCN from "@/locales/zh-CN";

const DEFAULT_CONTACT_FORM_HREF = "/#contact-form";

type ProjectDetailParams = {
  slug: string;
};

type ProjectDetailPageProps = {
  params: Promise<ProjectDetailParams>;
};

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: zhCN.projectDetail.notFoundTitle,
    };
  }

  const url = `${siteConfig.url}/apps/${slug}`;

  return {
    title: `${project.title} - ${siteConfig.name}`,
    description: project.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      type: "website",
      locale: "zh_CN",
      siteName: siteConfig.name,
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

function getHomeScopedHref(href: string | undefined) {
  if (!href) return DEFAULT_CONTACT_FORM_HREF;

  return href.startsWith("#") ? `/${href}` : href;
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const t = zhCN;
  const hasLiveDemo = Boolean(project.links.live);
  const waitlistHref = getHomeScopedHref(project.links.waitlist);
  const liveDemoAriaLabel = project.links.live?.startsWith("http")
    ? `${project.title}，${t.projectDetail.liveDemo}（${t.common.externalAriaSuffix}）`
    : `${project.title}，${t.projectDetail.liveDemo}`;
  const docsAriaLabel = project.links.docs?.startsWith("http")
    ? `${project.title}，${t.projectDetail.viewDocs}（${t.common.externalAriaSuffix}）`
    : `${project.title}，${t.projectDetail.viewDocs}`;
  const galleryImages = project.gallery?.length ? project.gallery : [project.image];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:shadow-glow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        {t.common.skipToContent}
      </a>
      <main id="main-content" tabIndex={-1} className="min-h-[100dvh] bg-transparent text-foreground focus:outline-none">
      <nav
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        role="navigation"
        aria-label={t.projectDetail.navAriaLabel}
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
                href="/#projects"
                className="hidden min-h-10 items-center rounded-full border border-white/[0.07] bg-white/[0.035] px-4 py-2 text-sm font-medium text-stone-300/80 transition-all duration-300 hover:bg-white/[0.055] hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:inline-flex"
              >
                {t.projectDetail.projectCenter}
              </Link>
              <Link
                href={DEFAULT_CONTACT_FORM_HREF}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:min-h-10"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {t.projectDetail.contactMe}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden border-b border-white/10 pt-16 md:pt-36">
        <div className="absolute inset-0 opacity-[0.3]" aria-hidden="true">
          <Image
            src={project.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-[1.03] object-cover opacity-60 grayscale blur-[1px]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_12%,rgba(110,231,216,0.22),transparent_34rem),linear-gradient(180deg,rgba(8,10,8,0.52)_0%,rgba(8,10,8,0.9)_46%,#080a08_100%)]" />
        </div>
        <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 py-5 sm:px-6 md:py-8 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent bg-transparent px-0 py-2 text-sm text-stone-300/70 transition-all duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:min-h-10 md:border-white/10 md:bg-white/[0.035] md:px-3 md:text-stone-300/80 md:hover:border-primary/40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.projectDetail.backToCenter}
          </Link>

          <div className="grid gap-6 py-6 md:gap-10 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2.5 md:mb-4 md:gap-3">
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
              <p className="mb-2 text-base font-medium text-primary md:mb-3 md:text-lg">
                {project.tagline}
              </p>
              <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.02] text-foreground md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-3xl text-pretty text-base leading-7 text-stone-300/80 md:mt-6 md:text-lg md:leading-8">
                {project.description}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8">
                {hasLiveDemo ? (
                  <SmartLink
                    href={project.links.live!}
                    className="group inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:w-auto sm:justify-center"
                    ariaLabel={liveDemoAriaLabel}
                  >
                    {t.projectDetail.liveDemo}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </SmartLink>
                ) : (
                  <Link
                    href={waitlistHref}
                    className="group inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:w-auto sm:justify-center"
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
                    className="group inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.035] py-2 pl-5 pr-2 text-sm font-semibold text-stone-300/80 transition-all duration-300 hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98] sm:w-auto sm:justify-center"
                    ariaLabel={docsAriaLabel}
                  >
                    {t.projectDetail.viewDocs}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] transition-transform duration-300 group-hover:translate-x-0.5">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </SmartLink>
                )}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-1.5 shadow-glow-hero md:rounded-[1.75rem] md:p-2">
              <div className="rounded-[1.1rem] border border-white/[0.07] bg-card p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:rounded-[1.3rem] md:p-5">
                <div className="mb-3 text-sm font-medium text-stone-400/70 md:mb-4">
                  {t.projectDetail.positioning}
                </div>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary md:h-10 md:w-10">
                      <Users className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400/70">{t.projectDetail.targetUser}</div>
                      <p className="mt-1 text-sm leading-6 text-stone-200/90 md:text-base md:leading-7">{project.audience}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 border-t border-white/10 pt-3 md:pt-4">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary md:h-10 md:w-10">
                      <Sparkles className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400/70">{t.projectDetail.coreValue}</div>
                      <p className="mt-1 text-sm leading-6 text-stone-200/90 md:text-base md:leading-7">{project.value}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {project.gallery?.length ? (
        <ProjectGallery title={project.title} images={galleryImages} />
      ) : null}

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:px-6 md:gap-6 md:py-20 lg:grid-cols-3 lg:gap-8 lg:px-8">
        <div className="lg:col-span-2">
          <div className="border-t border-white/10 pt-4 md:pt-5">
            <h2 className="text-xl font-semibold text-foreground md:text-2xl">{t.projectDetail.currentStage}</h2>
            <p className="mt-2.5 max-w-3xl text-base leading-6 text-stone-300/80 md:mt-4 md:text-lg md:leading-8">{project.stage}</p>
            <dl className="mt-4 grid gap-2 sm:grid-cols-3 md:mt-6 md:gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
                <dt className="text-xs text-stone-400/70">{t.projectDetail.projectRole}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-stone-100 md:text-base">{project.role}</dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
                <dt className="text-xs text-stone-400/70">{t.projectDetail.projectStatus}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-stone-100 md:text-base">{projectStatusText[project.status]}</dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
                <dt className="text-xs text-stone-400/70">{t.projectDetail.projectYear}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-stone-100 md:text-base">{project.year}</dd>
              </div>
            </dl>
          </div>

          <h2 className="mt-7 text-xl font-semibold text-foreground md:mt-12 md:text-2xl">{t.projectDetail.mainCapabilities}</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 md:mt-5 md:gap-3">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition-colors duration-300 hover:bg-white/[0.055] md:gap-3 md:p-4"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-primary md:mt-0.5 md:h-5 md:w-5" aria-hidden="true" />
                <span className="text-sm leading-6 text-stone-300/80 md:text-base">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-1 shadow-glow-md md:rounded-[1.75rem] md:p-2 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[1.1rem] border border-white/[0.07] bg-card p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:rounded-[1.3rem] md:p-5">
            <h2 className="text-lg font-semibold text-foreground md:text-xl">{t.projectDetail.nextStep}</h2>
            <div className="mt-3 space-y-2.5 md:mt-5 md:space-y-4">
              {project.nextSteps.map((step, index) => (
                <div key={step} className="flex gap-2.5 md:gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary md:h-7 md:w-7 md:text-sm">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-6 text-stone-300/80 md:pt-1">{step}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-white/10 pt-3 md:mt-8 md:pt-5">
              <div className="mb-2 text-sm text-stone-400/70 md:mb-3">{t.projectDetail.techStack}</div>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-xs text-stone-300/80 md:px-2.5 md:py-1 md:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </section>
      <BackToTop
        thresholdViewports={0.65}
        minScrollThreshold={240}
        hideWhenMobileContactVisible={false}
      />
      </main>
    </>
  );
}
