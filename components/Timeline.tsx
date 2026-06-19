"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { experiences } from "@/data/experiences";
import SectionHeader from "./SectionHeader";
import { useLocale } from "@/hooks/useLocale";

export default function Timeline() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-24 md:py-28" aria-label={t.timeline.ariaLabel}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.timeline.sectionTitle}
          description={t.timeline.sectionDescription}
          inView={inView}
        />

        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
          className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] shadow-glow-md"
          role="list"
        >
          {experiences.map((experience) => (
            <article
              key={experience.title + experience.year}
              role="listitem"
              className="grid gap-5 border-b border-white/10 px-5 py-7 last:border-b-0 md:grid-cols-[0.22fr_0.38fr_1fr]"
            >
              <time className="text-sm text-stone-400/70">{experience.year}</time>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{experience.title}</h3>
                <p className="mt-1 text-sm text-stone-400/70">
                  {experience.company} · {experience.location}
                </p>
              </div>
              <div>
                <p className="text-sm leading-7 text-stone-300/80">{experience.description}</p>
                {experience.achievements.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-4 marker:text-primary/70">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement} className="text-sm leading-6 text-stone-300/75">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs text-stone-300/75"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
