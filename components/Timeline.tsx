"use client";

import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { Calendar, MapPin, Trophy } from "lucide-react";
import { experiences } from "@/data/experiences";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

export default function Timeline() {
  const [ref, inView] = useSectionInView();

  return (
    <section className="py-20 relative" aria-label="经历与教育">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="经历与教育"
          description="我的职业成长之路"
          inView={inView}
        />

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-white/5">
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="w-full bg-gradient-to-b from-primary via-primary-dark to-transparent"
            />
          </div>

          <div className="space-y-12" role="list">
            {experiences.map((experience, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={experience.title + experience.year}
                  role="listitem"
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 shadow-glow-sm" />

                  <div
                    className={`w-full pl-8 text-left md:w-5/12 ${
                      isLeft ? "md:mr-auto md:pl-0 md:pr-0 md:text-right" : "md:ml-auto md:pl-0"
                    }`}
                  >
                    <GlassCard className="p-6 hover:shadow-glow-xl">
                      <div
                        className={`flex items-center gap-2 mb-3 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm text-primary font-medium">
                          {experience.year}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-2">
                        {experience.title}
                      </h3>

                      <div
                        className={`flex items-center gap-2 mb-3 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-400">
                          {experience.company} · {experience.location}
                        </span>
                      </div>

                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {experience.description}
                      </p>

                      {experience.achievements.length > 0 && (
                        <div className="mb-4 space-y-1.5">
                          {experience.achievements.map((achievement, i) => (
                            <div
                              key={i}
                              className={`flex items-start gap-2 text-sm ${
                                isLeft ? "md:flex-row-reverse md:text-right" : ""
                              }`}
                            >
                              <Trophy className="w-3.5 h-3.5 text-primary/70 flex-shrink-0 mt-0.5" />
                              <span className="text-primary/80">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div
                        className={`flex flex-wrap gap-2 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        {experience.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md border border-primary/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}