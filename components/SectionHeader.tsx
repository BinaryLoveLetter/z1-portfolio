"use client";

import { motion } from "framer-motion";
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={show ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl font-bold text-white mb-4">{title}</h2>
      <div className="w-20 h-1 bg-primary mx-auto mb-6" />
      <p className="text-xl text-gray-300 max-w-3xl mx-auto">
        {description}
      </p>
    </motion.div>
  );
}
