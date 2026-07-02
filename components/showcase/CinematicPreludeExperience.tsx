"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Native links keep this scene independent of client-router interception. */

import { ArrowLeft, Clapperboard, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { SHOWREEL_CYCLE_SECONDS } from "./motionTokens";
import { buildShowcaseEffects, buildShowcaseModes } from "./showcaseModes";
import { ShowcaseShowreel } from "./ShowcaseShowreel";
import type { ShowcaseEffectKey, ShowcaseModeKey } from "./types";

type PreludeScene = {
  effect: ShowcaseEffectKey;
  mode: ShowcaseModeKey;
};

const PRELUDE_SEQUENCE: PreludeScene[] = [
  { effect: "portal", mode: "motion" },
  { effect: "starfall", mode: "interaction" },
  { effect: "prism", mode: "performance" },
  { effect: "storm", mode: "motion" },
  { effect: "rift", mode: "interaction" },
];

const BEAT_DURATION_MS = Math.round((SHOWREEL_CYCLE_SECONDS * 1000) / PRELUDE_SEQUENCE.length);

export function CinematicPreludeExperience() {
  const t = useLocale();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [sceneIndex, setSceneIndex] = useState(0);
  const effects = useMemo(() => buildShowcaseEffects(t.showcase), [t.showcase]);
  const modes = useMemo(() => buildShowcaseModes(t.showcase), [t.showcase]);
  const activeScene = PRELUDE_SEQUENCE[sceneIndex];
  const activeEffect = activeScene.effect;
  const activeMode = activeScene.mode;
  const activeEffectCopy = effects.find((effect) => effect.key === activeEffect) ?? effects[0];
  const activeModeCopy = modes.find((mode) => mode.key === activeMode) ?? modes[0];

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setSceneIndex((currentIndex) => (currentIndex + 1) % PRELUDE_SEQUENCE.length);
    }, BEAT_DURATION_MS);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <main className="cinematic-prelude-page">
      <section
        id="cinematic-prelude-experience"
        className={`cinematic-prelude-experience cinematic-prelude-effect-${activeEffect}`}
        data-scene={activeEffect}
        data-mode={activeMode}
        aria-label={t.showcase.cinematicExperienceAriaLabel}
      >
        <h1 className="sr-only">{t.showcase.cinematicVariantTitle}</h1>

        <header className="cinematic-prelude-chrome">
          <a href="/#showcase" className="cinematic-prelude-brand" aria-label="返回动效艺境">
            <Clapperboard aria-hidden="true" size={18} strokeWidth={2.1} />
            <span>Cinematic Prelude</span>
          </a>
          <a href="/#showcase" className="cinematic-prelude-back">
            <ArrowLeft aria-hidden="true" size={17} strokeWidth={2.2} />
            <span>{t.showcase.cinematicExperienceBack}</span>
          </a>
        </header>

        <ShowcaseShowreel
          activeMode={activeMode}
          activeEffect={activeEffect}
          inView
          prefersReducedMotion={prefersReducedMotion}
          sectionTitle={t.showcase.cinematicVariantEyebrow}
          showreelTitle={t.showcase.showreelTitle}
          showreelDescription={t.showcase.showreelDescription}
        />

        <div className="cinematic-prelude-scene-mark" aria-live="polite">
          <Sparkles aria-hidden="true" size={15} strokeWidth={2.1} />
          <span>{activeModeCopy.label}</span>
          <strong>{activeEffectCopy.label}</strong>
        </div>
      </section>
    </main>
  );
}
