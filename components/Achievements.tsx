"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Trophy, Star, Target } from "lucide-react";
import { achievements } from "@/data/achievements";
import SectionHeader from "./SectionHeader";

const iconMap: Record<string, React.ReactNode> = {
  award: <Award className="w-8 h-8" />,
  trophy: <Trophy className="w-8 h-8" />,
  star: <Star className="w-8 h-8" />,
  target: <Target className="w-8 h-8" />,
};

export default function Achievements() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative" aria-label="成就与荣誉">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="成就与荣誉"
          description="专业认可与里程碑"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-card backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] group"
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {iconMap[achievement.icon]}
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
