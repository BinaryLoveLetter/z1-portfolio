"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

const SCROLL_THRESHOLD = 300;

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);
  const ticking = useRef(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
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
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 p-3 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full text-primary hover:bg-primary/20 transition-all duration-300 hover:shadow-glow-lg"
          aria-label="返回顶部"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}