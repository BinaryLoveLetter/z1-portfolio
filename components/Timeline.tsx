"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, MapPin, Trophy } from "lucide-react";
import { experiences } from "@/data/experiences";
import SectionHeader from "./SectionHeader";

export default function Timeline() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative" aria-label="经历与教育">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="经历与教育"
          description="我的职业成长之路"
        />

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-white/5">
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="w-full bg-gradient-to-b from-primary via-primary-dark to-transparent"
            />
          </div>

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />

                <div
                  className={`w-5/12 ${
                    index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                  }`}
                >
                  <div className="bg-card backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                    <div className="flex items-center gap-2 mb-3 justify-end">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm text-primary font-medium">
                        {experience.year}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2">
                      {experience.title}
                    </h3>

                    <div className="flex items-center gap-2 mb-3 justify-end">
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
                              index % 2 === 0 ? "flex-row-reverse text-right" : ""
                            }`}
                          >
                            <Trophy className="w-3.5 h-3.5 text-primary/70 flex-shrink-0 mt-0.5" />
                            <span className="text-primary/80">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 justify-end">
                      {experience.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
