"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Native links keep this scene independent of client-router interception. */

import { ArrowLeft, MailOpen, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { ShowcaseBinaryCanvas } from "./ShowcaseBinaryCanvas";
import { DEFAULT_LETTER_MESSAGE, encodeLetterMessage } from "./letterMessage";
import { SHOWREEL_CYCLE_SECONDS } from "./motionTokens";
import { buildShowcaseLetterScenes } from "./showcaseModes";
import type { ShowcaseEffectKey, ShowcaseLetterStageKey } from "./types";

type ExperienceScene = {
  effect: ShowcaseEffectKey;
  stage: ShowcaseLetterStageKey;
};

const EXPERIENCE_SEQUENCE: ExperienceScene[] = [
  { effect: "portal", stage: "write" },
  { effect: "starfall", stage: "encrypt" },
  { effect: "prism", stage: "write" },
  { effect: "storm", stage: "send" },
  { effect: "rift", stage: "send" },
];

const BEAT_DURATION_MS = Math.round((SHOWREEL_CYCLE_SECONDS * 1000) / EXPERIENCE_SEQUENCE.length);

export function BinaryLoveLetterExperience() {
  const t = useLocale();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [sceneIndex, setSceneIndex] = useState(0);
  const [climaxKey, setClimaxKey] = useState(0);
  const scenes = useMemo(() => buildShowcaseLetterScenes(t.showcase), [t.showcase]);
  const activeScene = EXPERIENCE_SEQUENCE[sceneIndex];
  const activeEffect = activeScene.effect;
  const letterStage = activeScene.stage;
  const activeCopy = scenes.find((scene) => scene.key === activeEffect) ?? scenes[0];
  const letterBinaryGroups = useMemo(() => encodeLetterMessage(DEFAULT_LETTER_MESSAGE), []);
  const binaryRail = letterBinaryGroups.slice(0, 5);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setSceneIndex((currentIndex) => (currentIndex + 1) % EXPERIENCE_SEQUENCE.length);
    }, BEAT_DURATION_MS);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (letterStage !== "send") return;

    setClimaxKey((currentKey) => currentKey + 1);
  }, [letterStage, sceneIndex]);

  return (
    <main className="binary-letter-page">
      <section
        id="binary-love-letter-experience"
        className={`binary-letter-experience binary-letter-effect-${activeEffect} binary-letter-stage-${letterStage}`}
        data-scene={activeEffect}
        data-stage={letterStage}
        aria-label={t.showcase.letterExperienceAriaLabel}
      >
        <ShowcaseBinaryCanvas
          scene={activeEffect}
          letterStage={letterStage}
          messageBits={letterBinaryGroups.join("")}
          prefersReducedMotion={prefersReducedMotion}
          isActive
        />

        <div className="binary-letter-atmosphere" aria-hidden="true">
          <div className="binary-letter-ignition">
            <span className="binary-letter-ignition-core" />
            <span className="binary-letter-ignition-ring" />
            <span className="binary-letter-ignition-line binary-letter-ignition-line-a" />
            <span className="binary-letter-ignition-line binary-letter-ignition-line-b" />
            <span className="binary-letter-ignition-line binary-letter-ignition-line-c" />
          </div>
          <span className="binary-letter-gate binary-letter-gate-a" />
          <span className="binary-letter-gate binary-letter-gate-b" />
          <span className="binary-letter-arc binary-letter-arc-a" />
          <span className="binary-letter-arc binary-letter-arc-b" />
          <span className="binary-letter-comet binary-letter-comet-a" />
          <span className="binary-letter-comet binary-letter-comet-b" />
          <span className="binary-letter-comet binary-letter-comet-c" />
        </div>

        <header className="binary-letter-chrome">
          <a href="/#showcase" className="binary-letter-brand" aria-label="返回动效艺境">
            <MailOpen aria-hidden="true" size={18} strokeWidth={2.1} />
            <span>BinaryLoveLetter</span>
          </a>
          <a href="/#showcase" className="binary-letter-back">
            <ArrowLeft aria-hidden="true" size={17} strokeWidth={2.2} />
            <span>{t.showcase.letterExperienceBack}</span>
          </a>
        </header>

        <div className="binary-letter-focus" aria-hidden="true">
          <div className="binary-letter-code-rain">
            {binaryRail.map((group, index) => (
              <span key={`binary-letter-code-${index}`}>{group}</span>
            ))}
          </div>
          <div className="binary-letter-envelope" data-climax={climaxKey}>
            <span className="binary-letter-envelope-shadow" />
            <span className="binary-letter-envelope-glow" />
            <span className="binary-letter-envelope-rim binary-letter-envelope-rim-top" />
            <span className="binary-letter-envelope-rim binary-letter-envelope-rim-bottom" />
            <span className="binary-letter-paper">
              <span className="binary-letter-paper-line binary-letter-paper-line-a" />
              <span className="binary-letter-paper-line binary-letter-paper-line-b" />
              <span className="binary-letter-paper-line binary-letter-paper-line-c" />
              <span className="binary-letter-paper-message">{DEFAULT_LETTER_MESSAGE}</span>
            </span>
            <span className="binary-letter-flap binary-letter-flap-back" />
            <span className="binary-letter-pocket" />
            <span className="binary-letter-flap binary-letter-flap-front" />
            <span className="binary-letter-seal">
              <span className="binary-letter-seal-heart" />
              <span className="binary-letter-seal-shine" />
            </span>
          </div>
          <svg className="binary-letter-heartline" viewBox="0 0 560 96">
            <path d="M6 51 H122 L145 51 L167 16 L202 82 L236 41 L264 51 H554" />
          </svg>
        </div>

        <div className="binary-letter-title">
          <p aria-hidden="true">{binaryRail.join(" ")}</p>
          <h1>Binary Love Letter</h1>
        </div>

        <div className="binary-letter-scene-mark" aria-live="polite">
          <Sparkles aria-hidden="true" size={15} strokeWidth={2.1} />
          <span>{activeCopy.eyebrow}</span>
          <strong>{activeCopy.label}</strong>
        </div>
      </section>
    </main>
  );
}
