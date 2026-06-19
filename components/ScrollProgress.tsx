"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    let rafId: number | null = null;

    const setScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      const clampedProgress = Math.min(Math.max(scrollPercent, 0), 100);

      progress.style.transform = `scaleX(${clampedProgress / 100})`;
    };

    const updateScrollProgress = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        rafId = null;
        setScrollProgress();
      });
    };

    setScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-primary/20 will-change-transform"
      style={{ transformOrigin: "left", transform: "scaleX(0)" }}
    >
      <div className="h-full bg-gradient-to-r from-primary to-primary-dark" />
    </div>
  );
}
