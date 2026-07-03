"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { useMemo, useState } from "react";

type ProjectGalleryProps = {
  title: string;
  images: string[];
};

export default function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const galleryImages = useMemo(
    () => images.filter((image, index, list) => image && list.indexOf(image) === index),
    [images]
  );
  const [activeIndex, setActiveIndex] = useState(0);

  if (galleryImages.length === 0) return null;

  const activeImage = galleryImages[Math.min(activeIndex, galleryImages.length - 1)];
  const hasMultipleImages = galleryImages.length > 1;

  const showPreviousImage = () => {
    setActiveIndex((current) => (current === 0 ? galleryImages.length - 1 : current - 1));
  };

  const showNextImage = () => {
    setActiveIndex((current) => (current + 1) % galleryImages.length);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-stone-300/80">
          <ImageIcon className="h-4 w-4 text-primary" aria-hidden="true" />
          项目截图
        </div>
        {hasMultipleImages && (
          <div className="text-xs text-stone-500">
            {activeIndex + 1} / {galleryImages.length}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-1.5 shadow-glow-md md:rounded-[1.7rem] md:p-2">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[1rem] border border-white/[0.07] bg-card md:rounded-[1.25rem]">
          <Image
            src={activeImage}
            alt={`${title} 项目截图 ${activeIndex + 1}`}
            fill
            sizes="(min-width: 1024px) 1100px, 100vw"
            className="object-cover"
          />

          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={showPreviousImage}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-background/70 text-stone-200 shadow-glow-sm backdrop-blur transition hover:border-primary/50 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                aria-label="查看上一张项目截图"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNextImage}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-background/70 text-stone-200 shadow-glow-sm backdrop-blur transition hover:border-primary/50 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                aria-label="查看下一张项目截图"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {hasMultipleImages && (
          <div className="grid grid-cols-4 gap-2 p-2 sm:grid-cols-6 md:grid-cols-8">
            {galleryImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative aspect-video overflow-hidden rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
                  index === activeIndex
                    ? "border-primary/70 opacity-100"
                    : "border-white/10 opacity-65 hover:border-white/25 hover:opacity-100"
                }`}
                aria-label={`查看第 ${index + 1} 张项目截图`}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <Image src={image} alt="" fill sizes="160px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
