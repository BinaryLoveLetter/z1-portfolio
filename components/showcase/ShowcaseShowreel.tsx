"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useMemo, useRef } from "react";
import { ShowcaseCinematicCanvas } from "./ShowcaseCinematicCanvas";
import {
  showreelDelay,
  showreelFocusMarks,
  showreelImpactRays,
  showreelLightGates,
  showreelStarStreaks,
  showreelTimingStyle,
} from "./motionTokens";
import type { ShowcaseEffectKey, ShowcaseModeKey } from "./types";

type ShowcaseShowreelProps = {
  activeMode: ShowcaseModeKey;
  activeEffect: ShowcaseEffectKey;
  inView: boolean;
  prefersReducedMotion: boolean;
  sectionTitle: string;
  showreelTitle: string;
  showreelDescription: string;
  experienceHref?: string;
  experienceActionLabel?: string;
};

export function ShowcaseShowreel({
  activeMode,
  activeEffect,
  inView,
  prefersReducedMotion,
  sectionTitle,
  showreelTitle,
  showreelDescription,
  experienceHref,
  experienceActionLabel,
}: ShowcaseShowreelProps) {
  const showreelRef = useRef<HTMLDivElement>(null);
  const titleSegments = useMemo(() => {
    let charIndex = 0;

    return showreelTitle.split("，").map((segment, segmentIndex, segments) =>
      Array.from(segmentIndex < segments.length - 1 ? `${segment}，` : segment).map((char) => ({
        char,
        index: charIndex++,
      }))
    );
  }, [showreelTitle]);

  const setShowreelParallax = (x: number, y: number) => {
    const target = showreelRef.current;

    if (!target) return;

    target.style.setProperty("--showreel-scene-x", `${(-x * 0.46).toFixed(3)}rem`);
    target.style.setProperty("--showreel-scene-y", `${(-y * 0.3).toFixed(3)}rem`);
    target.style.setProperty("--showreel-content-x", `${(x * 0.34).toFixed(3)}rem`);
    target.style.setProperty("--showreel-content-y", `${(y * 0.2).toFixed(3)}rem`);
    target.style.setProperty("--showreel-foreground-x", `${(x * 0.58).toFixed(3)}rem`);
    target.style.setProperty("--showreel-foreground-y", `${(y * 0.28).toFixed(3)}rem`);
  };

  const updateShowreelPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    const target = showreelRef.current;

    if (!target) return;

    const rect = target.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return;

    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));

    setShowreelParallax(x, y);
  };

  const resetShowreelPointer = () => {
    setShowreelParallax(0, 0);
  };

  return (
    <motion.div
      ref={showreelRef}
      initial={false}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.82, ease: [0.22, 1, 0.36, 1] }
      }
      onPointerMove={updateShowreelPointer}
      onPointerLeave={resetShowreelPointer}
      onPointerCancel={resetShowreelPointer}
      className={`showcase-showreel showcase-effect-${activeEffect}`}
      style={showreelTimingStyle}
    >
      <div className="showcase-showreel-scene" aria-hidden="true">
        <div className="showcase-showreel-backdrop" />
        <ShowcaseCinematicCanvas
          mode={activeMode}
          effect={activeEffect}
          prefersReducedMotion={prefersReducedMotion}
          isActive={inView}
        />
        <div className="showcase-showreel-depth" />
        <div className="showcase-showreel-aurora showcase-showreel-aurora-a" />
        <div className="showcase-showreel-aurora showcase-showreel-aurora-b" />
        <div className="showcase-showreel-impact" />
        <div className="showcase-showreel-aperture" />
        <div className="showcase-showreel-vortex" />
        <div className="showcase-showreel-portal" />
        <div className="showcase-showreel-prism" />
        <div className="showcase-showreel-core" />
        <div className="showcase-showreel-ring showcase-showreel-ring-a" />
        <div className="showcase-showreel-ring showcase-showreel-ring-b" />
        <div className="showcase-showreel-ribbon showcase-showreel-ribbon-a" />
        <div className="showcase-showreel-ribbon showcase-showreel-ribbon-b" />
        <div className="showcase-showreel-flare showcase-showreel-flare-a" />
        <div className="showcase-showreel-flare showcase-showreel-flare-b" />
        <div className="showcase-showreel-flare showcase-showreel-flare-c" />
        <div className="showcase-showreel-story-cue" />
        <div className="showcase-showreel-focus-marks" aria-hidden="true">
          {showreelFocusMarks.map((mark, index) => (
            <span
              key={`showreel-focus-mark-${index}`}
              className="showcase-showreel-focus-mark"
              style={
                {
                  left: mark.left,
                  top: mark.top,
                  "--showreel-focus-rotate": mark.rotate,
                  animationDelay: showreelDelay(mark.delay),
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="showcase-showreel-light-gates" aria-hidden="true">
          {showreelLightGates.map((gate, index) => (
            <span
              key={`showreel-light-gate-${index}`}
              className="showcase-showreel-light-gate"
              style={
                {
                  left: gate.left,
                  top: gate.top,
                  height: gate.height,
                  "--showreel-light-gate-rotate": gate.rotate,
                  animationDelay: showreelDelay(gate.delay),
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="showcase-showreel-impact-rays" aria-hidden="true">
          {showreelImpactRays.map((ray, index) => (
            <span
              key={`showreel-impact-ray-${index}`}
              className="showcase-showreel-impact-ray"
              style={
                {
                  "--showreel-impact-ray-rotate": ray.rotate,
                  animationDelay: showreelDelay(ray.delay),
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="showcase-showreel-plane showcase-showreel-plane-a" />
        <div className="showcase-showreel-plane showcase-showreel-plane-b" />
        <div className="showcase-showreel-plane showcase-showreel-plane-c" />
        <div className="showcase-showreel-rail showcase-showreel-rail-a" />
        <div className="showcase-showreel-rail showcase-showreel-rail-b" />
        <div className="showcase-showreel-rail showcase-showreel-rail-c" />
        <div className="showcase-showreel-comet showcase-showreel-comet-a" />
        <div className="showcase-showreel-comet showcase-showreel-comet-b" />
        <div className="showcase-showreel-comet showcase-showreel-comet-c" />
        <div className="showcase-showreel-energy" aria-hidden="true" />
        <div className="showcase-showreel-stardust" aria-hidden="true">
          {showreelStarStreaks.map((streak, index) => (
            <span
              key={`showreel-star-streak-${index}`}
              className="showcase-showreel-star-streak"
              style={
                {
                  left: streak.left,
                  top: streak.top,
                  width: streak.width,
                  "--showreel-star-angle": streak.angle,
                  animationDelay: showreelDelay(streak.delay),
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="showcase-showreel-speedfield" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="showcase-showreel-letterbox" />
        <div className="showcase-showreel-foreground" />
      </div>

      <div className="showcase-showreel-content relative z-10 flex min-h-[39rem] flex-col p-4 sm:min-h-[42rem] sm:p-6 lg:min-h-[48rem] lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold leading-7 text-foreground sm:text-2xl">
              {sectionTitle}
            </h2>
          </div>
          {experienceHref && experienceActionLabel ? (
            <a
              href={experienceHref}
              className="showcase-love-letter-enter-link showcase-showreel-enter-link"
              aria-label={`${experienceActionLabel}，打开光影序章独立动效画面`}
            >
              <span className="showcase-love-letter-enter-portal" aria-hidden="true" />
              <span className="showcase-love-letter-enter-pulse" aria-hidden="true" />
              <span className="showcase-love-letter-enter-text">{experienceActionLabel}</span>
              <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.1} />
            </a>
          ) : null}
        </div>

        <div className="showcase-showreel-headline mt-auto max-w-5xl pb-7 text-left sm:pb-10 lg:pb-12">
          <h2
            aria-label={showreelTitle}
            className="text-balance text-4xl font-semibold leading-[1.02] tracking-normal text-foreground sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            {titleSegments.map((segment, segmentIndex) => (
              <span key={`showreel-title-segment-${segmentIndex}`} className="showcase-title-segment" aria-hidden="true">
                {segment.map(({ char, index }) => (
                  <span
                    key={`showreel-title-char-${index}`}
                    className="showcase-title-char"
                    style={{ "--title-char-index": index } as CSSProperties}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-sm leading-6 text-stone-100/84 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
            {showreelDescription}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
