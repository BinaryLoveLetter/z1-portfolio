"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { skillGroups } from "@/data/skills";
import SectionHeader from "./SectionHeader";
import { useLocale } from "@/hooks/useLocale";

export default function Skills() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-24 md:py-28" aria-label={t.skills.ariaLabel}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.skills.sectionTitle}
          description={t.skills.sectionDescription}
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
          className="grid gap-x-10 gap-y-8 md:grid-cols-2"
        >
          {skillGroups.map((skillGroup, index) => {
            const headingId = `skill-group-${index}`;

            return (
              <section
                key={skillGroup.category}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5"
                aria-labelledby={headingId}
              >
                <h3 id={headingId} className="text-base font-semibold text-foreground">
                  {skillGroup.category}
                </h3>
                <dl className="mt-5 divide-y divide-white/10">
                  {skillGroup.items.map((skill) => (
                    <div key={skill.name} className="grid grid-cols-[1fr_auto] gap-4 py-3">
                      <dt className="text-sm text-stone-300/80">{skill.name}</dt>
                      <dd className="text-xs text-stone-400/70">
                        {skill.years} {t.skills.yearsSuffix}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </motion.div>

        <p className="mt-10 max-w-2xl text-sm leading-7 text-stone-400/70">
          {t.skills.footer}
        </p>
      </div>
    </section>
  );
}
