import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Mail,
  PlayCircle,
  Tag,
} from "lucide-react";
import { allCreations, getCreationBySlug } from "@/data/creations";
import {
  creationKindText,
  creationStatusText,
} from "@/data/types";
import type { Creation } from "@/data/types";
import { siteConfig } from "@/data/site";
import SmartLink from "@/components/SmartLink";
import BackToTop from "@/components/BackToTop";
import zhCN from "@/locales/zh-CN";

const DEFAULT_CONTACT_FORM_HREF = "/#contact-form";
const DEFAULT_OG_IMAGE = "/opengraph-image";

type CreationDetailParams = {
  slug: string;
};

type CreationDetailPageProps = {
  params: Promise<CreationDetailParams>;
};

const creationIcons: Record<Creation["kind"], React.ReactNode> = {
  image: <ImageIcon className="h-4 w-4" aria-hidden="true" />,
  book: <BookOpen className="h-4 w-4" aria-hidden="true" />,
  video: <PlayCircle className="h-4 w-4" aria-hidden="true" />,
  resume: <FileText className="h-4 w-4" aria-hidden="true" />,
};

const statusClass: Record<Creation["status"], string> = {
  published: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  draft: "border-amber-300/40 bg-amber-300/10 text-amber-200",
  featured: "border-primary/40 bg-primary/10 text-primary",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return allCreations.map((creation) => ({ slug: creation.slug }));
}

export async function generateMetadata({ params }: CreationDetailPageProps) {
  const { slug } = await params;
  const creation = getCreationBySlug(slug);

  if (!creation) {
    return {
      title: zhCN.creationDetail.notFoundTitle,
    };
  }

  const isResume = creation.kind === "resume";
  const url = `${siteConfig.url}${isResume ? "/resume" : creation.links.detail}`;
  const image =
    creation.socialImage ||
    creation.coverImage ||
    creation.gallery?.[0] ||
    DEFAULT_OG_IMAGE;

  return {
    title: isResume
      ? `${zhCN.resume.title} - ${siteConfig.name}`
      : `${creation.title} - ${zhCN.creations.sectionTitle} - ${siteConfig.name}`,
    description: creation.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: creation.title,
      description: creation.description,
      url,
      type: isResume ? "profile" : "article",
      locale: "zh_CN",
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: creation.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: creation.title,
      description: creation.description,
      images: [image],
    },
  };
}

function renderImageContent(creation: Creation) {
  const t = zhCN;
  const images = [creation.coverImage, ...(creation.gallery || [])].filter(
    Boolean
  ) as string[];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="border-t border-white/10 pt-5">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">
          {t.creationDetail.imageGallery}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-stone-300/80">
          {creation.description}
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-white/10 bg-card"
          >
            <Image
              src={image}
              alt={`${creation.title} ${index + 1}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function renderBookContent(creation: Creation) {
  const t = zhCN;
  const details = creation.bookDetails;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[1.35rem] border border-white/10 bg-card">
          {creation.coverImage && (
            <Image
              src={creation.coverImage}
              alt={creation.title}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="border-t border-white/10 pt-5">
          <h2 className="text-xl font-semibold text-foreground md:text-2xl">
            {t.creationDetail.bookIntro}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-stone-300/80 md:text-lg md:leading-8">
            {creation.description}
          </p>

          {details?.quote && (
            <blockquote className="mt-6 border-l border-primary/50 pl-4 text-base leading-7 text-stone-200/90 md:text-lg md:leading-8">
              {details.quote}
            </blockquote>
          )}

          {details?.stats?.length ? (
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              {details.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.15rem] border border-white/10 bg-white/[0.035] p-4"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400/70">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 text-lg font-semibold text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            {details?.readUrl && (
              <Link
                href={details.readUrl}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-background shadow-glow-sm transition-all duration-300 hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                开始阅读
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
            {creation.documentUrl ? (
              <SmartLink
                href={creation.documentUrl}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-5 text-sm font-semibold text-stone-200 transition-all duration-300 hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                ariaLabel={`${creation.title}，${t.creationDetail.downloadDocument}`}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.creationDetail.downloadDocument}
              </SmartLink>
            ) : (
              <p className="rounded-[1.15rem] border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-stone-300/75">
                {t.creationDetail.documentPreparing}
              </p>
            )}
          </div>
        </div>
      </div>

      {details?.volumes?.length ? (
        <div className="mt-12 border-t border-white/10 pt-6 md:mt-16 md:pt-8">
          <h2 className="text-xl font-semibold text-foreground md:text-2xl">
            七卷结构
          </h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {details.volumes.map((volume, index) => (
              <article
                key={volume.title}
                className="rounded-[1.15rem] border border-white/10 bg-white/[0.035] p-4 md:p-5"
              >
                <div className="text-xs font-medium text-primary/90">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {volume.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-300/75">
                  {volume.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {details?.notes?.length ? (
        <div className="mt-10 border-t border-white/10 pt-6 md:mt-14 md:pt-8">
          <h2 className="text-xl font-semibold text-foreground md:text-2xl">
            创作说明
          </h2>
          <div className="mt-4 grid gap-3">
            {details.notes.map((note) => (
              <p
                key={note}
                className="rounded-[1.15rem] border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-stone-300/80 md:text-base md:leading-7"
              >
                {note}
              </p>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function renderVideoContent(creation: Creation) {
  const t = zhCN;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="overflow-hidden rounded-[1.35rem] border border-white/10 bg-card shadow-glow-md">
        <div className="relative aspect-video bg-background">
          {creation.videoUrl ? (
            <iframe
              src={creation.videoUrl}
              title={creation.title}
              className="h-full w-full"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <PlayCircle className="h-10 w-10 text-primary" aria-hidden="true" />
              <p className="max-w-md text-sm leading-6 text-stone-300/75">
                {t.creationDetail.videoPreparing}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-6 border-t border-white/10 pt-5">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">
          {t.creationDetail.videoIntro}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-stone-300/80">
          {creation.description}
        </p>
      </div>
    </section>
  );
}

function renderResumeContent(creation: Creation) {
  const t = zhCN;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="grid gap-5 border-t border-white/10 pt-5 lg:grid-cols-[1fr_auto] lg:items-start">
        <div>
          <h2 className="text-xl font-semibold text-foreground md:text-2xl">
            {t.creationDetail.resumeIntro}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-stone-300/80">
            {creation.description}
          </p>
        </div>
        <Link
          href="/resume"
          className="group inline-flex min-h-12 items-center justify-between gap-3 rounded-full bg-primary py-2 pl-5 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-300 hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:min-w-40"
        >
          {t.creationDetail.viewResume}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}

function renderMainContent(creation: Creation) {
  if (creation.kind === "image") return renderImageContent(creation);
  if (creation.kind === "book") return renderBookContent(creation);
  if (creation.kind === "video") return renderVideoContent(creation);
  return renderResumeContent(creation);
}

export default async function CreationDetailPage({
  params,
}: CreationDetailPageProps) {
  const { slug } = await params;
  const creation = getCreationBySlug(slug);

  if (!creation) {
    notFound();
  }

  const t = zhCN;
  const heroImage = creation.heroImage || creation.coverImage || creation.gallery?.[0];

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
          aria-label={t.creationDetail.navAriaLabel}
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
                  href={DEFAULT_CONTACT_FORM_HREF}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:min-h-10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t.projectDetail.contactMe}
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <section className="relative overflow-hidden border-b border-white/10 pt-16 md:pt-36">
          {heroImage && (
            <div className="absolute inset-0 opacity-[0.28]" aria-hidden="true">
              <Image
                src={heroImage}
                alt=""
                fill
                priority
                sizes="100vw"
                className="scale-[1.03] object-cover opacity-60 grayscale blur-[1px]"
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_12%,rgba(110,231,216,0.22),transparent_34rem),linear-gradient(180deg,rgba(8,10,8,0.5)_0%,rgba(8,10,8,0.9)_48%,#080a08_100%)]" />
            </div>
          )}
          <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          <div className="relative mx-auto max-w-6xl px-4 py-5 sm:px-6 md:py-8 lg:px-8">
            <Link
              href="/#creations"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent bg-transparent px-0 py-2 text-sm text-stone-300/70 transition-all duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:min-h-10 md:border-white/10 md:bg-white/[0.035] md:px-3 md:text-stone-300/80 md:hover:border-primary/40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.creationDetail.backToCreations}
            </Link>

            <div className="grid gap-6 py-6 md:gap-10 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2.5 md:mb-4 md:gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    {creationIcons[creation.kind]}
                    {creationKindText[creation.kind]}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-sm font-medium ${
                      statusClass[creation.status]
                    }`}
                  >
                    {creationStatusText[creation.status]}
                  </span>
                  {creation.publishedAt && (
                    <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-sm text-stone-300/80">
                      {creation.publishedAt}
                    </span>
                  )}
                </div>
                <p className="mb-2 text-base font-medium text-primary md:mb-3 md:text-lg">
                  {creation.subtitle}
                </p>
                <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.02] text-foreground md:text-6xl">
                  {creation.title}
                </h1>
                <p className="mt-4 max-w-3xl text-pretty text-base leading-7 text-stone-300/80 md:mt-6 md:text-lg md:leading-8">
                  {creation.description}
                </p>
              </div>

              <aside className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4 shadow-glow-md md:p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-stone-400/70">
                  <Tag className="h-4 w-4" aria-hidden="true" />
                  {t.creationDetail.tags}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {creation.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-sm text-stone-300/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {creation.links.external && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <SmartLink
                      href={creation.links.external}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 text-sm font-semibold text-stone-300/85 transition-all duration-300 hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                    >
                      {t.creationDetail.externalLink}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </SmartLink>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>

        {renderMainContent(creation)}
        <BackToTop
          thresholdViewports={0.65}
          minScrollThreshold={240}
          hideWhenMobileContactVisible={false}
        />
      </main>
    </>
  );
}
