"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

const SCROLL_THRESHOLD = 300;

export default function BackToTop() {
  const t = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);
  const ticking = useRef(false);

  useEffect(() => {
    let rafId: number | undefined;

    const toggleVisibility = () => {
      if (!ticking.current) {
        rafId = requestAnimationFrame(() => {
          const shouldShow = window.scrollY > SCROLL_THRESHOLD;
          if (shouldShow !== visibleRef.current) {
            visibleRef.current = shouldShow;
            setIsVisible(shouldShow);
          }
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
      if (rafId !== undefined) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-background/80 text-primary shadow-glow-md backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/10 hover:shadow-glow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-95 sm:bottom-8 sm:right-8 sm:h-12 sm:w-12"
          aria-label={t.common.backToTop}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
