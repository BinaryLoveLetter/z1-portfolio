"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/hooks/useLocale";

const PROGRESS_CAP = 90;
const PROGRESS_MIN_INCREMENT = 1;
const PROGRESS_MAX_INCREMENT = 3;

export default function LoadingScreen() {
  const t = useLocale();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const progressVal = useRef(0);

  useEffect(() => {
    let rafId: number;
    const cleanup: (() => void)[] = [];

    const updateDisplay = (value: number) => {
      const rounded = Math.round(value);
      if (barRef.current) barRef.current.style.width = `${rounded}%`;
      if (textRef.current) textRef.current.textContent = `${rounded}%`;
      setProgress(rounded);
    };

    const animate = () => {
      if (progressVal.current < PROGRESS_CAP) {
        progressVal.current += Math.random() * PROGRESS_MAX_INCREMENT + PROGRESS_MIN_INCREMENT;
        progressVal.current = Math.min(progressVal.current, PROGRESS_CAP);
        updateDisplay(progressVal.current);
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    const finish = () => {
      cancelAnimationFrame(rafId);
      progressVal.current = 100;
      updateDisplay(100);

      const id1 = setTimeout(() => setVisible(false), 500);
      cleanup.push(() => clearTimeout(id1));

      const id2 = setTimeout(() => setVisible(false), 1500);
      cleanup.push(() => clearTimeout(id2));
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      const onLoad = () => finish();
      window.addEventListener("load", onLoad, { once: true });
      cleanup.push(() => window.removeEventListener("load", onLoad));
    }

    const id3 = setTimeout(finish, 3000);
    cleanup.push(() => clearTimeout(id3));

    return () => {
      cancelAnimationFrame(rafId);
      cleanup.forEach((fn) => fn());
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      aria-busy={visible}
      aria-label={t.common.loading}
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">BinaryLoveLetter</h1>
          <p className="text-primary text-sm">
            AI & CREATIVE TECHNOLOGIST
          </p>
        </motion.div>

        <div
          className="w-64 h-1 bg-white/10 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.common.loadingProgress}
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
