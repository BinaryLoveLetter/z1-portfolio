"use client";

import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { achievementIcons, fallbackIcon } from "../iconMap";
import GlassCard from "../GlassCard";
import SectionHeader from "../SectionHeader";
import { Achievement } from "@/data/types";
import { useLocale } from "@/hooks/useLocale";

interface AchievementsClientProps {
  achievements: Achievement[];
}

export default function AchievementsClient({ achievements }: AchievementsClientProps) {
  const t = useLocale();
  const [ref, inView] = useSectionInView();

  return (
    <section className="py-20 relative" aria-label={t.achievements.ariaLabel}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.achievements.sectionTitle}
          description={t.achievements.sectionDescription}
          inView={inView}
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <GlassCard className="p-6 hover:shadow-glow-xl group">
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {achievementIcons[achievement.icon] || fallbackIcon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {achievement.title}
              </h3>
              <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                {achievement.description}
              </p>
              <span className="text-xs text-primary/80 font-medium">
                {achievement.year}
              </span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
