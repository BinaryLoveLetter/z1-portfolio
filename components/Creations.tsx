"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Image as ImageIcon,
  PlayCircle,
} from "lucide-react";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useLocale } from "@/hooks/useLocale";
import { creationCategories } from "@/data/creations";
import { creationKindText, creationStatusText } from "@/data/types";
import type { Creation } from "@/data/types";
import SectionHeader from "./SectionHeader";

type CreationCardProps = {
  creation: Creation;
  categoryLabel: string;
  prefersReducedMotion?: boolean;
};

const creationIcons: Record<Creation["kind"], React.ReactNode> = {
  image: <ImageIcon className="h-4 w-4" aria-hidden="true" />,
  book: <BookOpen className="h-4 w-4" aria-hidden="true" />,
  video: <PlayCircle className="h-4 w-4" aria-hidden="true" />,
  resume: <FileText className="h-4 w-4" aria-hidden="true" />,
};

function CreationCard({ creation, categoryLabel, prefersReducedMotion = false }: CreationCardProps) {
  const t = useLocale();
  const imageSrc = creation.coverImage || creation.gallery?.[0];
  const detailHref = creation.kind === "resume" ? "/resume" : creation.links.detail;

  return (
    <motion.div
      className="h-full"
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={detailHref}
        prefetch={false}
        className="group relative flex min-h-[25rem] overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.03] transition-[background-color,border-color,box-shadow,transform] duration-300 hover:border-primary/35 hover:bg-white/[0.045] hover:shadow-[0_22px_60px_rgba(0,0,0,0.28)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.99]"
        aria-label={`${creation.title}，${categoryLabel}，${creationStatusText[creation.status]}`}
      >
      <article className="flex w-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10 bg-card">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-80 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-stone-500">
              {creationIcons[creation.kind]}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/12 to-transparent" />
          <span className="creation-card-scan" aria-hidden="true" />
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
            <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/12 bg-background/72 px-3 text-xs font-medium text-stone-200 backdrop-blur-md">
              {creationIcons[creation.kind]}
              {creationKindText[creation.kind]}
            </span>
            <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary backdrop-blur-md">
              {creationStatusText[creation.status]}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 md:p-5">
          <div className="text-xs font-medium text-stone-400/70">
            {categoryLabel}
            {creation.publishedAt ? ` · ${creation.publishedAt}` : ""}
          </div>
          <h3 className="mt-2 text-lg font-semibold leading-6 text-foreground">
            {creation.title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-primary/90">{creation.subtitle}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-300/75">
            {creation.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {creation.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-xs text-stone-300/75"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-semibold text-primary">
            {creation.kind === "resume" ? t.creations.viewResume : t.creations.viewDetail}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
      </Link>
    </motion.div>
  );
}

export default function Creations() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const prefersReducedMotion = useReducedMotion();

  const featuredCreations = creationCategories.map((category) => ({
    categoryLabel: category.label,
    creation: category.creations[0],
  }));

  return (
    <section
      id="creations"
      className="relative py-14 scroll-mt-20 md:py-24 md:scroll-mt-24"
      aria-label={t.creations.ariaLabel}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.creations.sectionTitle}
          description={t.creations.sectionDescription}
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
          className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4"
          role="list"
          aria-label={t.creations.resultsLabel}
        >
          {featuredCreations.map(({ categoryLabel, creation }, index) => (
            <motion.div
              key={creation.slug}
              role="listitem"
              initial={false}
              animate={inView && !prefersReducedMotion ? { y: 0 } : undefined}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <CreationCard
                creation={creation}
                categoryLabel={categoryLabel}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
