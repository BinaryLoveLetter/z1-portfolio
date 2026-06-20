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
    <section
      id="skills"
      className="relative py-14 scroll-mt-20 md:py-28 md:scroll-mt-24"
      aria-label={t.skills.ariaLabel}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.skills.sectionTitle}
          description={t.skills.sectionDescription}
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
          className="grid gap-y-3.5 md:grid-cols-2 md:gap-x-10 md:gap-y-8"
        >
          {skillGroups.map((skillGroup, index) => {
            const headingId = `skill-group-${index}`;

            return (
              <section
                key={skillGroup.category}
                className="rounded-[1.25rem] border border-white/10 bg-white/[0.035] p-3.5 md:rounded-[1.5rem] md:p-5"
                aria-labelledby={headingId}
              >
                <h3 id={headingId} className="text-[15px] font-semibold leading-5 text-foreground md:text-base md:leading-6">
                  {skillGroup.category}
                </h3>
                <dl className="mt-3 grid grid-cols-2 gap-2 md:mt-5 md:block md:divide-y md:divide-white/10">
                  {skillGroup.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="grid min-h-10 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 md:min-h-0 md:grid-cols-[1fr_auto] md:gap-4 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-3"
                    >
                      <dt className="min-w-0 text-[13px] leading-5 text-stone-300/85 md:text-sm md:text-stone-300/80">
                        {skill.name}
                      </dt>
                      <dd className="inline-flex min-w-[2.625rem] justify-center rounded-full border border-white/[0.08] bg-white/[0.035] px-2 py-0.5 text-[11px] leading-4 text-stone-400/80 tabular-nums md:min-w-[3rem] md:text-xs">
                        {skill.years} {t.skills.yearsSuffix}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </motion.div>

        <p className="mt-5 max-w-2xl text-sm leading-6 text-stone-400/70 md:mt-10 md:leading-7">
          {t.skills.footer}
        </p>
      </div>
    </section>
  );
}
