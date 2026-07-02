"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

type SectionPlaceholderProps = {
  id: string;
  minHeightClass: string;
};

function SectionPlaceholder({ id, minHeightClass }: SectionPlaceholderProps) {
  return (
    <section
      id={id}
      aria-hidden="true"
      className={`relative overflow-hidden py-16 scroll-mt-20 md:py-24 md:scroll-mt-24 ${minHeightClass}`}
    >
      <div className="mx-auto grid h-full max-w-7xl gap-4 px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-48 rounded-full border border-white/[0.06] bg-white/[0.035]" />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="min-h-[22rem] rounded-[1.2rem] border border-white/[0.06] bg-white/[0.025]" />
          <div className="min-h-[22rem] rounded-[1.2rem] border border-white/[0.06] bg-white/[0.025]" />
        </div>
      </div>
    </section>
  );
}

const DeferredShowcase = dynamic(() => import("./Showcase"));

const DeferredProjects = dynamic(() => import("./Projects"));

const DeferredCreations = dynamic(() => import("./Creations"));

const DeferredTimeline = dynamic(() => import("./Timeline"));

const DeferredContact = dynamic(() => import("./Contact"));

const DeferredBackToTop = dynamic(() => import("./BackToTop"));

export default function DeferredHomeSections() {
  return (
    <>
      <Suspense fallback={<SectionPlaceholder id="showcase" minHeightClass="min-h-[58rem]" />}>
        <DeferredShowcase />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="projects" minHeightClass="min-h-[48rem]" />}>
        <DeferredProjects />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="creations" minHeightClass="min-h-[42rem]" />}>
        <DeferredCreations />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="timeline" minHeightClass="min-h-[42rem]" />}>
        <DeferredTimeline />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="contact" minHeightClass="min-h-[40rem]" />}>
        <DeferredContact />
      </Suspense>
      <Suspense>
        <DeferredBackToTop />
      </Suspense>
    </>
  );
}
