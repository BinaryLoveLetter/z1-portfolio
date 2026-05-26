"use client";

import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useEffect, useRef, useCallback } from "react";
import { skillGroups } from "@/data/skills";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  const [ref, inView] = useSectionInView();

  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const setBarRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      barRefs.current[index] = el;
    },
    []
  );

  useEffect(() => {
    if (!inView) return;

    let flatIndex = 0;
    skillGroups.forEach((group, groupIndex) => {
      group.items.forEach((skill, skillIndex) => {
        const index = flatIndex;
        const el = barRefs.current[index];
        if (el) {
          const delay = (groupIndex * 0.2 + skillIndex * 0.1 + 0.3) * 1000;
          const timer = setTimeout(() => {
            el.style.width = `${Math.min(Math.max(skill.level, 0), 100)}%`;
          }, delay);
          timersRef.current.push(timer);
        }
        flatIndex++;
      });
    });

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, [inView]);

  return (
    <section id="skills" className="py-20 relative" aria-label="技能专长">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="技能专长"
          description="融合创意与技术的多领域技能组合"
          inView={inView}
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: groupIndex * 0.2 }}
            >
              <GlassCard className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {skillGroup.category}
              </h3>
              <div className="space-y-4">
                {skillGroup.items.map((skill, skillIndex) => {
                  const flatIndex = skillGroups
                    .slice(0, groupIndex)
                    .reduce((sum, g) => sum + g.items.length, 0) + skillIndex;

                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.5,
                        delay: groupIndex * 0.2 + skillIndex * 0.1,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-gray-300 text-sm font-medium">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-xs">
                            {skill.years} 年
                          </span>
                          <span className="text-primary text-xs font-medium">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          ref={setBarRef(flatIndex)}
                          className="h-full bg-gradient-to-r from-primary to-primary-dark rounded-full transition-[width] duration-1000 ease-out"
                          style={{ width: "0%" }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400">
            持续学习新技术，保持对前沿技术的敏感度和热情
          </p>
        </motion.div>
      </div>
    </section>
  );
}
