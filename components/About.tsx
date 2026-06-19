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
    <section id="about" className="relative py-24 md:py-28" aria-label={t.about.ariaLabel}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.about.sectionTitle}
          description={t.about.sectionDescription}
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
          className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]"
        >
          <aside className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-5 shadow-glow-md">
            <div className="text-sm text-stone-400/70">{t.about.name}</div>
            <h3 className="mt-2 text-2xl font-semibold text-foreground">{t.about.role}</h3>
            <p className="mt-5 text-sm leading-7 text-stone-300/75">
              {t.about.bio3}
            </p>
          </aside>

          <div className="space-y-8">
            <div className="max-w-3xl space-y-5 text-base leading-8 text-stone-300/80">
              <p>{t.about.bio1}</p>
              <p>{t.about.bio2Prefix}{t.about.bio2Summary}</p>
            </div>

            <ul className="grid gap-6 md:grid-cols-3">
              {expertiseData.map((item) => (
                <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    {expertiseIcons[item.iconKey] || fallbackIconMd}
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-stone-300/75">{item.description}</p>
                  <div className="mt-5 text-xs text-stone-400/70 tabular-nums">
                    {item.count}
                    {item.suffix} {item.label}
                  </div>
                </li>
              ))}
            </ul>

            <div className="grid gap-4 border-t border-white/10 pt-5 md:grid-cols-3">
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
