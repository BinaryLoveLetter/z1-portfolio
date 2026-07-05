import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import {
  chirenguanShengBook,
  chirenguanShengReadSections,
  getAdjacentChirenguanShengReadSections,
  getChirenguanShengReadSection,
} from "@/data/chirenguanSheng";
import { siteConfig } from "@/data/site";
import { getChirenguanShengChapterContent } from "@/lib/chirenguanShengContent";
import BackToTop from "@/components/BackToTop";

const shareImage = `${chirenguanShengBook.detailPath}/opengraph-image`;

type ReadChapterParams = {
  chapter: string;
};

type ReadChapterPageProps = {
  params: Promise<ReadChapterParams>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return chirenguanShengReadSections.map((section) => ({
    chapter: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: ReadChapterPageProps): Promise<Metadata> {
  const { chapter: chapterSlug } = await params;
  const chapter = getChirenguanShengReadSection(chapterSlug);

  if (!chapter) {
    return {
      title: `阅读章节不存在 - ${siteConfig.name}`,
    };
  }

  return {
    title: `${chapter.title} - ${chirenguanShengBook.title}在线阅读 - ${siteConfig.name}`,
    description: chapter.subtitle,
    alternates: {
      canonical: `${siteConfig.url}${chirenguanShengBook.readPath}/${chapter.slug}`,
    },
    openGraph: {
      title: chapter.title,
      description: chapter.subtitle,
      url: `${siteConfig.url}${chirenguanShengBook.readPath}/${chapter.slug}`,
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
      title: chapter.title,
      description: chapter.subtitle,
      images: [shareImage],
    },
  };
}

export default async function ChirenguanShengReadChapterPage({
  params,
}: ReadChapterPageProps) {
  const { chapter: chapterSlug } = await params;
  const chapter = getChirenguanShengReadSection(chapterSlug);

  if (!chapter) {
    notFound();
  }

  const content = await getChirenguanShengChapterContent(chapter);
  const adjacent = getAdjacentChirenguanShengReadSections(chapter.slug);
  const sectionTrail =
    chapter.kind === "chapter"
      ? `${chapter.volumeOrder} · ${chapter.volume} · 第 ${chapter.chapterOrder} 篇`
      : `${chapter.volumeOrder} · ${chapter.volume} · ${chapter.sectionLabel}`;

  return (
    <main className="min-h-[100dvh] text-foreground">
      <nav
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        aria-label="持刃观生阅读导航"
      >
        <div className="pointer-events-auto mx-auto mt-3 max-w-4xl rounded-full border border-white/10 bg-background/[0.9] px-3 shadow-glow-md backdrop-blur-xl sm:px-4 md:mt-4">
          <div className="flex h-12 items-center justify-between md:h-14">
            <Link
              href={chirenguanShengBook.readPath}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              阅读目录
            </Link>
            <Link
              href={chirenguanShengBook.detailPath}
              className="hidden min-h-10 items-center rounded-full border border-white/[0.07] bg-white/[0.035] px-4 py-2 text-sm font-medium text-stone-300/80 transition-all duration-300 hover:bg-white/[0.055] hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:inline-flex"
            >
              返回书页
            </Link>
          </div>
        </div>
      </nav>

      <article className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
        <header className="border-b border-white/10 pb-8 md:pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {sectionTrail}
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.06] text-foreground md:text-6xl">
            {content.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-300/75 md:text-lg md:leading-8">
            {chapter.subtitle}
          </p>
        </header>

        <div className="mx-auto mt-9 max-w-3xl md:mt-12">
          <div className="space-y-5 text-[1.06rem] leading-8 text-stone-200/88 md:space-y-6 md:text-lg md:leading-9">
            {content.paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 12)}`} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <footer className="mt-12 grid gap-3 border-t border-white/10 pt-6 md:mt-16 md:grid-cols-2 md:pt-8">
          {adjacent.previous ? (
            <Link
              href={`${chirenguanShengBook.readPath}/${adjacent.previous.slug}`}
              className="group rounded-[1.15rem] border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:border-primary/35 hover:bg-white/[0.055] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <div className="flex items-center gap-2 text-sm text-stone-400/80">
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                上一篇
              </div>
              <div className="mt-2 font-semibold text-foreground">
                {adjacent.previous.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {adjacent.next ? (
            <Link
              href={`${chirenguanShengBook.readPath}/${adjacent.next.slug}`}
              className="group rounded-[1.15rem] border border-white/10 bg-white/[0.035] p-4 text-left transition-all duration-300 hover:border-primary/35 hover:bg-white/[0.055] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:text-right"
            >
              <div className="flex items-center gap-2 text-sm text-stone-400/80 md:justify-end">
                下一篇
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-2 font-semibold text-foreground">
                {adjacent.next.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
        </footer>
      </article>

      <BackToTop
        thresholdViewports={0.65}
        minScrollThreshold={240}
        hideWhenMobileContactVisible={false}
      />
    </main>
  );
}
