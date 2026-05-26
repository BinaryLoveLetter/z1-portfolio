"use client";

import { useEffect, useRef } from "react";

const GLOW_COLOR = "rgba(34, 211, 238, 0.15)";
const GLOW_RADIUS = "600px";
const GLOW_FADE_EDGE = "40%";

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        glow.style.background = `radial-gradient(${GLOW_RADIUS} circle at ${e.clientX}px ${e.clientY}px, ${GLOW_COLOR}, transparent ${GLOW_FADE_EDGE})`;
      });
    };

    const handleMouseLeave = () => {
      glow.style.background = "none";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <div ref={glowRef} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true" />;
}