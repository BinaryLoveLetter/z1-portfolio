"use client";

import dynamic from "next/dynamic";
import { ReactNode, Ref, useEffect, useRef, useState } from "react";

type SectionPlaceholderProps = {
  id: string;
  minHeightClass: string;
  placeholderRef?: Ref<HTMLElement>;
};

function SectionPlaceholder({ id, minHeightClass, placeholderRef }: SectionPlaceholderProps) {
  return (
    <section
      ref={placeholderRef}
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

type LazySectionProps = {
  id: string;
  minHeightClass: string;
  rootMargin?: string;
  children: ReactNode;
};

function LazySection({ id, minHeightClass, rootMargin = "700px 0px", children }: LazySectionProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const placeholderRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (shouldLoad) return;

    const loadIfHashMatches = () => {
      if (window.location.hash.slice(1) === id) {
        setShouldLoad(true);
        return true;
      }

      return false;
    };

    if (loadIfHashMatches()) return;

    const node = placeholderRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    window.addEventListener("hashchange", loadIfHashMatches);
    observer.observe(node);
    return () => {
      window.removeEventListener("hashchange", loadIfHashMatches);
      observer.disconnect();
    };
  }, [id, rootMargin, shouldLoad]);

  if (shouldLoad) return <>{children}</>;

  return (
    <SectionPlaceholder
      id={id}
      minHeightClass={minHeightClass}
      placeholderRef={placeholderRef}
    />
  );
}

const DeferredShowcase = dynamic(() => import("./Showcase"), {
  ssr: false,
  loading: () => <SectionPlaceholder id="showcase" minHeightClass="min-h-[58rem]" />,
});

const DeferredProjects = dynamic(() => import("./Projects"), {
  ssr: false,
  loading: () => <SectionPlaceholder id="projects" minHeightClass="min-h-[48rem]" />,
});

const DeferredCreations = dynamic(() => import("./Creations"), {
  ssr: false,
  loading: () => <SectionPlaceholder id="creations" minHeightClass="min-h-[42rem]" />,
});

const DeferredTimeline = dynamic(() => import("./Timeline"), {
  ssr: false,
  loading: () => <SectionPlaceholder id="timeline" minHeightClass="min-h-[42rem]" />,
});

const DeferredContact = dynamic(() => import("./Contact"), {
  ssr: false,
  loading: () => <SectionPlaceholder id="contact" minHeightClass="min-h-[40rem]" />,
});

const DeferredBackToTop = dynamic(() => import("./BackToTop"), {
  ssr: false,
});

export default function DeferredHomeSections() {
  return (
    <>
      <LazySection id="showcase" minHeightClass="min-h-[58rem]" rootMargin="1000px 0px">
        <DeferredShowcase />
      </LazySection>
      <LazySection id="projects" minHeightClass="min-h-[48rem]">
        <DeferredProjects />
      </LazySection>
      <LazySection id="creations" minHeightClass="min-h-[42rem]">
        <DeferredCreations />
      </LazySection>
      <LazySection id="timeline" minHeightClass="min-h-[42rem]">
        <DeferredTimeline />
      </LazySection>
      <DeferredContact />
      <DeferredBackToTop />
    </>
  );
}
