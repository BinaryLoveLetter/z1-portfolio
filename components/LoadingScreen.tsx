"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    let rafId: number;

    const animate = () => {
      if (currentProgress < 90) {
        currentProgress += Math.random() * 3 + 1;
        currentProgress = Math.min(currentProgress, 90);
        setProgress(Math.round(currentProgress));
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    const handleLoad = () => {
      cancelAnimationFrame(rafId);
      currentProgress = 100;
      setProgress(100);
      setTimeout(() => setLoading(false), 400);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    const maxWait = setTimeout(() => {
      handleLoad();
    }, 3000);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", handleLoad);
      clearTimeout(maxWait);
    };
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="页面加载中"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Portfolio</h1>
          <p className="text-primary text-sm tracking-widest">
            AI & CREATIVE TECHNOLOGIST
          </p>
        </motion.div>

        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
            className="h-full bg-gradient-to-r from-primary to-primary-dark"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-gray-400 text-sm"
        >
          {progress}%
        </motion.p>
      </div>
    </motion.div>
  );
}
