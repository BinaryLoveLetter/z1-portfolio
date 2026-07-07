import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Download } from "lucide-react";
import {
  chirenguanShengBook,
  chirenguanShengChapters,
  chirenguanShengReadVolumes,
} from "@/data/chirenguanSheng";
import type { ChirenguanShengReadSection } from "@/data/chirenguanSheng";
import { getCreationBySlug } from "@/data/creations";
import { siteConfig } from "@/data/site";
import SmartLink from "@/components/SmartLink";
import BackToTop from "@/components/BackToTop";

const creation = getCreationBySlug(chirenguanShengBook.slug);
const shareImage =
  creation?.socialImage ?? chirenguanShengBook.socialImage;

export const metadata: Metadata = {
  title: `在线阅读 - ${chirenguanShengBook.title} - ${siteConfig.name}`,
  description:
    "《持刃观生》全书在线阅读目录，正文二百一十篇，另含开篇、卷首卷末和尾章。",
  alternates: {
    canonical: `${siteConfig.url}${chirenguanShengBook.readPath}`,
  },
  openGraph: {
    title: `${chirenguanShengBook.title}在线阅读`,
    description:
      "正文二百一十篇，另含开篇、卷首卷末和尾章。",
    url: `${siteConfig.url}${chirenguanShengBook.readPath}`,
    type: "article",
    locale: "zh_CN",
    siteName: siteConfig.name,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: chirenguanShengBook.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${chirenguanShengBook.title}在线阅读`,
    description:
      "正文二百一十篇，另含开篇、卷首卷末和尾章。",
    images: [shareImage],
  },
};

function getSectionBadge(section: ChirenguanShengReadSection) {
  return section.kind === "chapter" ? section.chapterOrder : section.sectionLabel;
}

function getSectionCountLabel(volume: (typeof chirenguanShengReadVolumes)[number]) {
  if (volume.slug === "kai-pian" || volume.slug === "wei-zhang") {
    return `${volume.sections.length} 篇`;
  }

  return "30 篇正文 · 含卷首卷末";
}

export default function ChirenguanShengReadIndexPage() {
  return (
    <main className="min-h-[100dvh] text-foreground">
      <nav
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        aria-label="持刃观生阅读导航"
      >
        <div className="pointer-events-auto mx-auto mt-3 max-w-5xl rounded-full border border-white/10 bg-background/[0.88] px-3 shadow-glow-md backdrop-blur-xl sm:px-4 md:mt-4">
          <div className="flex h-12 items-center justify-between md:h-14">
            <Link
              href={chirenguanShengBook.detailPath}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              返回书页
            </Link>
            {creation?.documentUrl && (
              <SmartLink
                href={creation.documentUrl}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                下载合订稿
              </SmartLink>
            )}
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden border-b border-white/10 px-4 pb-12 pt-28 sm:px-6 md:pb-16 md:pt-36">
        <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            在线阅读
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.04] text-foreground md:text-6xl">
            {chirenguanShengBook.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-stone-300/80 md:text-lg md:leading-8">
            全书七卷，正文{chirenguanShengChapters.length}篇，另含开篇、卷首卷末和尾章。你可以从开篇慢慢读，也可以先进入某一卷，让那些具体的人和事自己往前走。
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {chirenguanShengReadVolumes.map((volume) => (
              <Link
                key={volume.slug}
                href={`#juan-${volume.slug}`}
                className="inline-flex min-h-10 items-center rounded-full border border-white/10 bg-white/[0.035] px-4 text-sm font-medium text-stone-300/85 transition-all duration-300 hover:border-primary/35 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                {volume.order} · {volume.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16">
        <div className="space-y-12 md:space-y-16">
          {chirenguanShengReadVolumes.map((volume) => (
            <section
              key={volume.slug}
              id={`juan-${volume.slug}`}
              className="scroll-mt-28"
            >
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4 md:mb-5">
                <div>
                  <div className="text-sm font-semibold text-primary">
                    {volume.order}
                  </div>
                  <h2 className="mt-1 font-display text-3xl font-extrabold text-foreground md:text-4xl">
                  {volume.title}
                </h2>
              </div>
              <div className="text-sm text-stone-400/85">
                  {getSectionCountLabel(volume)}
                </div>
              </div>
              <div className="grid gap-3">
                {volume.sections.map((section) => (
                  <Link
                    key={section.slug}
                    href={`${chirenguanShengBook.readPath}/${section.slug}`}
                    className="group rounded-[1.25rem] border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:border-primary/35 hover:bg-white/[0.055] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:p-5"
                  >
                    <article className="grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-center">
                      <div className="flex h-12 min-w-12 items-center justify-center rounded-[1rem] border border-primary/20 bg-primary/10 px-3 text-sm font-semibold text-primary">
                        {getSectionBadge(section)}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {section.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-stone-300/75 md:text-base md:leading-7">
                          {section.subtitle}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-5 w-5 text-stone-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <BackToTop
        thresholdViewports={0.65}
        minScrollThreshold={240}
        hideWhenMobileContactVisible={false}
      />
    </main>
  );
}
