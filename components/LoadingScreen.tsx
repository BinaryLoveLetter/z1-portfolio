"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const PROGRESS_CAP = 90;
const PROGRESS_MIN_INCREMENT = 1;
const PROGRESS_MAX_INCREMENT = 3;
const MAX_LOAD_WAIT = 3000;
const FADE_DELAY = 400;

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const textRef = useRef<HTMLParagraphElement>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    let rafId: number;
    let mounted = true;

    const updateDisplay = (value: number) => {
      const rounded = Math.round(value);
      if (barRef.current) {
        barRef.current.style.width = `${rounded}%`;
      }
      if (textRef.current) {
        textRef.current.textContent = `${rounded}%`;
      }
      if (mounted) {
        setProgress(rounded);
      }
    };

    const animate = () => {
      if (progressRef.current < PROGRESS_CAP) {
        progressRef.current += Math.random() * PROGRESS_MAX_INCREMENT + PROGRESS_MIN_INCREMENT;
        progressRef.current = Math.min(progressRef.current, PROGRESS_CAP);
        updateDisplay(progressRef.current);
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    const handleLoad = () => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;

      cancelAnimationFrame(rafId);
      progressRef.current = 100;
      updateDisplay(100);

      fadeTimerRef.current = setTimeout(() => {
        if (mounted) setLoading(false);
      }, FADE_DELAY);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    const maxWait = setTimeout(() => {
      handleLoad();
    }, MAX_LOAD_WAIT);

    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", handleLoad);
      clearTimeout(maxWait);
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      aria-busy={loading}
      aria-label="页面加载中"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">NewHuman</h1>
          <p className="text-primary text-sm tracking-widest">
            AI & CREATIVE TECHNOLOGIST
          </p>
        </motion.div>

        <div
          className="w-64 h-1 bg-white/10 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="加载进度"
        >
          <div
            ref={barRef}
            className="h-full bg-gradient-to-r from-primary to-primary-dark transition-[width] duration-100 ease-out"
            style={{ width: "0%" }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          ref={textRef}
          className="mt-4 text-gray-400 text-sm"
        >
          0%
        </motion.p>
      </div>
    </motion.div>
  );
}
