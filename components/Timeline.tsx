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
    <section
      id="timeline"
      className="relative py-16 scroll-mt-20 md:py-24 md:scroll-mt-24"
      aria-label={t.timeline.ariaLabel}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.timeline.sectionTitle}
          description={t.timeline.sectionDescription}
          inView={inView}
        />

        <motion.div
          ref={ref}
          initial={false}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative"
        >
          <div
            className="absolute bottom-5 left-3.5 top-5 w-px bg-gradient-to-b from-primary/45 via-white/10 to-transparent md:left-[9.25rem]"
            aria-hidden="true"
          />
          <ul className="space-y-4 md:space-y-5">
            {experiences.map((experience) => (
              <li
                key={experience.title + experience.year}
                className="relative grid gap-3 pl-10 md:grid-cols-[11.5rem_minmax(0,1fr)] md:gap-6 md:pl-0"
              >
                <div className="md:pt-5">
                  <span
                    className="absolute left-0 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-primary/25 bg-background shadow-glow-sm md:left-[8.4rem] md:top-5"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <time className="inline-flex min-h-8 items-center rounded-full border border-white/10 bg-white/[0.035] px-3 text-xs font-medium text-stone-300/80 md:text-sm">
                    {experience.year}
                  </time>
                </div>

                <article className="rounded-[1.25rem] border border-white/10 bg-white/[0.025] p-3.5 transition-colors duration-300 hover:bg-white/[0.04] md:rounded-[1.6rem] md:bg-white/[0.035] md:p-6 md:shadow-glow-md md:hover:border-primary/25 md:hover:bg-white/[0.045]">
                  <div className="flex flex-col gap-1.5 border-b border-white/10 pb-3 md:flex-row md:items-start md:justify-between md:gap-6 md:pb-4">
                    <div>
                      <h3 className="text-base font-semibold text-foreground md:text-lg">{experience.title}</h3>
                      <p className="mt-0.5 text-xs leading-5 text-stone-400/70 md:mt-1 md:text-sm">
                        {experience.company} · {experience.location}
                      </p>
                    </div>
                    <p className="max-w-2xl text-sm leading-6 text-stone-300/80 md:text-right">
                      {experience.description}
                    </p>
                  </div>

                  {experience.achievements.length > 0 && (
                    <ul className="mt-3 grid gap-1.5 md:mt-4 md:grid-cols-2 md:gap-x-5 md:gap-y-2">
                      {experience.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="relative pl-4 text-sm leading-5 text-stone-300/75 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary/75"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5 md:mt-4 md:gap-2">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-[11px] text-stone-300/75 md:px-2.5 md:py-1 md:text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
