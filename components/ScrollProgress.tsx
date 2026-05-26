"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    let rafId: number;

    const updateScrollProgress = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
        progress.style.transform = `scaleX(${Math.min(scrollPercent, 100) / 100})`;
      });
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollProgress);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      className="fixed top-0 left-0 right-0 h-1 bg-primary/20 z-[60]"
      style={{ transformOrigin: "left", transform: "scaleX(0)" }}
    >
      <div className="h-full bg-gradient-to-r from-primary to-primary-dark" />
    </div>
  );
}