"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import SectionHeader from "./SectionHeader";
import { expertiseData } from "@/data/site";
import { useLocale } from "@/hooks/useLocale";
import { expertiseIcons, fallbackIconMd } from "./iconMap";

export default function About() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative pb-16 pt-10 scroll-mt-20 md:pb-28 md:pt-14 md:scroll-mt-24"
      aria-label={t.about.ariaLabel}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.about.sectionTitle}
          description={t.about.sectionDescription}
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
          className="grid gap-7 md:gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start"
        >
          <aside className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-4 shadow-glow-md md:rounded-[1.75rem] md:p-5">
            <div className="text-sm text-stone-400/70">{t.about.name}</div>
            <h3 className="mt-2 text-xl font-semibold text-foreground md:text-2xl">{t.about.role}</h3>
            <p className="mt-4 text-sm leading-7 text-stone-300/75 md:mt-5">
              {t.about.bio3}
            </p>
          </aside>

          <div className="space-y-5 md:space-y-8">
            <div className="max-w-3xl space-y-3 text-[15px] leading-7 text-stone-300/80 md:space-y-5 md:text-base md:leading-8">
              <p>{t.about.bio1}</p>
              <p>{t.about.bio2Prefix}{t.about.bio2Summary}</p>
            </div>

            <ul className="grid gap-3 md:grid-cols-3 md:gap-6">
              {expertiseData.map((item) => (
                <li key={item.title} className="grid grid-cols-[auto_1fr] gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 md:block md:p-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:mb-4 md:h-11 md:w-11">
                    {expertiseIcons[item.iconKey] || fallbackIconMd}
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between gap-3 md:block">
                      <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                      <div className="shrink-0 text-xs text-stone-400/70 tabular-nums md:mt-5">
                        {item.count}
                        {item.suffix} {item.label}
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-stone-300/75 md:mt-3">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="grid gap-3 border-t border-white/10 pt-4 md:grid-cols-3 md:gap-4 md:pt-5">
              {t.about.highlights.map((item) => (
                <div key={item.title}>
                  <h4 className="text-sm font-semibold text-primary">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-stone-300/75">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
