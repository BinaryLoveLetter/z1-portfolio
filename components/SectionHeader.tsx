"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description: ReactNode;
  inView?: boolean;
}

export default function SectionHeader({
  title,
  description,
  inView,
}: SectionHeaderProps) {
  const show = inView === undefined ? true : inView;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={show ? { opacity: 1, y: 0 } : {}}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
      }
      className="mb-10 grid gap-5 border-t border-white/10 pt-5 md:mb-12 md:grid-cols-[0.42fr_1fr] md:items-start"
    >
      <h2 className="max-w-xl text-balance font-display text-2xl font-semibold text-foreground md:text-3xl">
        {title}
      </h2>
      <p className="max-w-3xl text-pretty text-base leading-7 text-stone-300/80 md:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
