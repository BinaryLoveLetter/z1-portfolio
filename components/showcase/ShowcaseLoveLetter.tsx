"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useMemo, useRef } from "react";
import { ShowcaseBinaryCanvas } from "./ShowcaseBinaryCanvas";
import { showreelTimingStyle } from "./motionTokens";
import type { ShowcaseEffectKey, ShowcaseLetterStageKey } from "./types";

type ShowcaseLoveLetterProps = {
  activeEffect: ShowcaseEffectKey;
  inView: boolean;
  prefersReducedMotion: boolean;
  sectionTitle: string;
  title: string;
  description: string;
  sceneEyebrow: string;
  sceneLabel: string;
  letterMessage: string;
  letterBinaryGroups: string[];
  letterStage: ShowcaseLetterStageKey;
  letterClimaxKey: number;
  isLetterImmersive: boolean;
  experienceHref?: string;
  experienceActionLabel?: string;
};

export function ShowcaseLoveLetter({
  activeEffect,
  inView,
  prefersReducedMotion,
  sectionTitle,
  title,
  description,
  sceneEyebrow,
  sceneLabel,
  letterMessage,
  letterBinaryGroups,
  letterStage,
  letterClimaxKey,
  isLetterImmersive,
  experienceHref,
  experienceActionLabel,
}: ShowcaseLoveLetterProps) {
  const loveLetterRef = useRef<HTMLDivElement>(null);
  const binaryRailGroups = useMemo(
    () => (letterBinaryGroups.length > 0 ? letterBinaryGroups.slice(0, 4) : ["01000010", "01101001", "01101110"]),
    [letterBinaryGroups]
  );
  const titleWords = useMemo(() => {
    let charIndex = 0;

    return title.split(" ").map((word, wordIndex) => ({
      word,
      wordIndex,
      chars: Array.from(word).map((char) => {
        const index = charIndex;

        charIndex += 1;

        return {
          char,
          index,
          bit: char.charCodeAt(0).toString(2).padStart(8, "0"),
        };
      }),
    }));
  }, [title]);

  const setParallax = (x: number, y: number) => {
    const target = loveLetterRef.current;

    if (!target) return;

    target.style.setProperty("--love-scene-x", `${(-x * 0.42).toFixed(3)}rem`);
    target.style.setProperty("--love-scene-y", `${(-y * 0.26).toFixed(3)}rem`);
    target.style.setProperty("--love-letter-x", `${(x * 0.28).toFixed(3)}rem`);
    target.style.setProperty("--love-letter-y", `${(y * 0.18).toFixed(3)}rem`);
    target.style.setProperty("--love-title-x", `${(x * 0.2).toFixed(3)}rem`);
    target.style.setProperty("--love-title-y", `${(y * 0.12).toFixed(3)}rem`);
  };

  const updateParallax = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    const target = loveLetterRef.current;

    if (!target) return;

    const rect = target.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return;

    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));

    setParallax(x, y);
  };

  return (
    <motion.div
      ref={loveLetterRef}
      initial={false}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.82, ease: [0.22, 1, 0.36, 1] }
      }
      onPointerMove={updateParallax}
      onPointerLeave={() => setParallax(0, 0)}
      onPointerCancel={() => setParallax(0, 0)}
      className={`showcase-love-letter showcase-love-letter-scene-${activeEffect} showcase-love-letter-stage-${letterStage} ${
        isLetterImmersive ? "showcase-love-letter-immersive" : ""
      }`}
      data-letter-stage={letterStage}
      data-letter-climax={letterClimaxKey}
      style={showreelTimingStyle}
    >
      <div className="showcase-love-letter-scene" aria-hidden="true">
        <ShowcaseBinaryCanvas
          scene={activeEffect}
          letterStage={letterStage}
          messageBits={letterBinaryGroups.join("")}
          prefersReducedMotion={prefersReducedMotion}
          isActive={inView}
        />
        {letterClimaxKey > 0 ? (
          <span key={`letter-send-burst-${letterClimaxKey}`} className="showcase-love-letter-send-burst" />
        ) : null}
        <div className="showcase-love-letter-vignette" />
        <div className="showcase-love-letter-orbit showcase-love-letter-orbit-a" />
        <div className="showcase-love-letter-orbit showcase-love-letter-orbit-b" />
        <div className="showcase-love-letter-beam showcase-love-letter-beam-a" />
        <div className="showcase-love-letter-beam showcase-love-letter-beam-b" />
        <div className="showcase-love-letter-decode-rail">
          {binaryRailGroups.map((group, index) => (
            <span key={`love-letter-rail-${index}`}>{group}</span>
          ))}
        </div>
        <div className="showcase-love-letter-envelope">
          <span className="showcase-love-letter-glow" />
          <span className="showcase-love-letter-paper">
            <span className="showcase-love-letter-paper-fold showcase-love-letter-paper-fold-a" />
            <span className="showcase-love-letter-paper-fold showcase-love-letter-paper-fold-b" />
            <span className="showcase-love-letter-paper-line showcase-love-letter-paper-line-a" />
            <span className="showcase-love-letter-paper-line showcase-love-letter-paper-line-b" />
            <span className="showcase-love-letter-paper-line showcase-love-letter-paper-line-c" />
            <span className="showcase-love-letter-ink">{binaryRailGroups[0] ?? "01000010"}</span>
            <span className="showcase-love-letter-paper-message">{letterMessage}</span>
          </span>
          <span className="showcase-love-letter-flap showcase-love-letter-flap-back" />
          <span className="showcase-love-letter-pocket" />
          <span className="showcase-love-letter-flap showcase-love-letter-flap-front" />
          <span className="showcase-love-letter-seal">
            <span className="showcase-love-letter-seal-core" />
          </span>
        </div>
        <svg className="showcase-love-letter-heartline" viewBox="0 0 520 90" aria-hidden="true">
          <path d="M4 48 H116 L139 48 L158 14 L192 76 L226 38 L252 48 H516" />
        </svg>
        <div className="showcase-love-letter-foreground" />
      </div>

      <div className="showcase-love-letter-content relative z-10 flex min-h-[38rem] flex-col p-4 sm:min-h-[41rem] sm:p-6 lg:min-h-[46rem] lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="text-xl font-semibold leading-7 text-foreground sm:text-2xl">
            {sectionTitle}
          </h2>
          <div className="showcase-love-letter-top-actions">
            <div className="showcase-love-letter-scene-pill">
              <span>{sceneEyebrow}</span>
              <strong>{sceneLabel}</strong>
            </div>
            {experienceHref && experienceActionLabel ? (
              <a
                href={experienceHref}
                className="showcase-love-letter-enter-link"
                aria-label={`${experienceActionLabel}，打开独立动效画面`}
              >
                <span className="showcase-love-letter-enter-portal" aria-hidden="true" />
                <span className="showcase-love-letter-enter-pulse" aria-hidden="true" />
                <span className="showcase-love-letter-enter-text">{experienceActionLabel}</span>
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.1} />
              </a>
            ) : null}
          </div>
        </div>

        <div className="showcase-love-letter-headline mt-auto max-w-6xl pb-7 text-left sm:pb-10 lg:pb-12">
          <p className="showcase-love-letter-binary-script" aria-hidden="true">
            {binaryRailGroups.join(" ")}
          </p>
          <h3
            aria-label={title}
            className="text-balance text-4xl font-semibold leading-[0.96] tracking-normal text-foreground sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            {titleWords.map(({ chars, word, wordIndex }) => (
              <span
                key={`love-letter-title-word-${wordIndex}-${word}`}
                className="showcase-love-letter-title-word"
              >
                {chars.map(({ char, index, bit }) => (
                  <span
                    key={`love-letter-title-char-${index}`}
                    className="showcase-love-letter-title-char"
                    data-bit={bit}
                    style={{ "--love-title-char-index": index } as CSSProperties}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h3>
          <p className="mt-4 max-w-2xl text-pretty text-sm leading-6 text-stone-100/84 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
