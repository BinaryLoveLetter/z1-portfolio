"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Cpu,
  Download,
  Layers3,
  LockKeyhole,
  Maximize2,
  Minimize2,
  PenLine,
  Play,
  SendHorizontal,
  SlidersHorizontal,
} from "lucide-react";
import type { CSSProperties } from "react";
import { fxBeams, fxParticles, showreelTimingStyle } from "./motionTokens";
import type {
  ShowcaseEffect,
  ShowcaseEffectKey,
  ShowcaseLetterStage,
  ShowcaseLetterStageKey,
  ShowcaseMode,
  ShowcaseModeKey,
  ShowcaseVariant,
  ShowcaseVariantKey,
} from "./types";

type ShowcaseWorkbenchCopy = {
  variantListLabel: string;
  tabListLabel: string;
  workbenchTitle: string;
  stageLive: string;
  layersTitle: string;
  layerReady: string;
  canvasTitle: string;
  previewTitle: string;
  stageBadge: string;
  inspectorTitle: string;
  effectListLabel: string;
  lovePhaseTitle: string;
  letterComposerTitle: string;
  letterInputLabel: string;
  letterInputPlaceholder: string;
  letterStageListLabel: string;
  letterBinaryLabel: string;
  letterSendAction: string;
  letterPosterAction: string;
  letterImmersiveAction: string;
  letterExitImmersiveAction: string;
  letterCharacterCount: string;
  propertyGuard: string;
  propertyGuardValue: string;
};

type ShowcaseWorkbenchProps = {
  variants: ShowcaseVariant[];
  modes: ShowcaseMode[];
  effects: ShowcaseEffect[];
  activeVariant: ShowcaseVariantKey;
  activeMode: ShowcaseModeKey;
  activeEffect: ShowcaseEffectKey;
  selectedVariant: ShowcaseVariant;
  selectedMode: ShowcaseMode;
  selectedEffect: ShowcaseEffect;
  letterMessage: string;
  letterDisplayMessage: string;
  letterBinaryGroups: string[];
  letterStage: ShowcaseLetterStageKey;
  letterStages: ShowcaseLetterStage[];
  isLetterImmersive: boolean;
  inView: boolean;
  prefersReducedMotion: boolean;
  copy: ShowcaseWorkbenchCopy;
  onSelectVariant: (variant: ShowcaseVariantKey) => void;
  onSelectMode: (mode: ShowcaseModeKey) => void;
  onSelectEffect: (effect: ShowcaseEffectKey) => void;
  onChangeLetterMessage: (message: string) => void;
  onSelectLetterStage: (stage: ShowcaseLetterStageKey) => void;
  onSendLetter: () => void;
  onToggleLetterImmersive: () => void;
  onDownloadLetterPoster: () => void;
};

const letterStageIcons = {
  write: PenLine,
  encrypt: LockKeyhole,
  send: SendHorizontal,
} as const;

const lovePreviewBits = [
  { left: "10%", top: "17%", value: "1", delay: "0s" },
  { left: "24%", top: "32%", value: "0", delay: "-0.4s" },
  { left: "38%", top: "18%", value: "1", delay: "-0.8s" },
  { left: "58%", top: "28%", value: "0", delay: "-1.2s" },
  { left: "76%", top: "20%", value: "1", delay: "-1.6s" },
  { left: "16%", top: "66%", value: "0", delay: "-2s" },
  { left: "33%", top: "78%", value: "1", delay: "-2.4s" },
  { left: "68%", top: "72%", value: "0", delay: "-2.8s" },
  { left: "84%", top: "58%", value: "1", delay: "-3.2s" },
] as const;

export function ShowcaseWorkbench({
  variants,
  modes,
  effects,
  activeVariant,
  activeMode,
  activeEffect,
  selectedVariant,
  selectedMode,
  selectedEffect,
  letterMessage,
  letterDisplayMessage,
  letterBinaryGroups,
  letterStage,
  letterStages,
  isLetterImmersive,
  inView,
  prefersReducedMotion,
  copy,
  onSelectVariant,
  onSelectMode,
  onSelectEffect,
  onChangeLetterMessage,
  onSelectLetterStage,
  onSendLetter,
  onToggleLetterImmersive,
  onDownloadLetterPoster,
}: ShowcaseWorkbenchProps) {
  const selectedPresentation = activeVariant === "love-letter" ? selectedVariant : selectedMode;
  const SelectedIcon = selectedPresentation.Icon;
  const SelectedEffectIcon = selectedEffect.Icon;
  const stageKey = activeVariant === "love-letter" ? "love-letter" : selectedMode.key;
  const letterBinaryPreview = letterBinaryGroups.slice(0, 5);
  const letterBinaryBits = letterBinaryGroups.join("");
  const letterStageOption = letterStages.find((stage) => stage.key === letterStage) ?? letterStages[0];
  const LetterStageIcon = letterStageIcons[letterStageOption?.key ?? "write"];
  const ImmersiveIcon = isLetterImmersive ? Minimize2 : Maximize2;
  const letterMessageLength = Array.from(letterMessage).length;
  const activeEffectIndex = Math.max(
    0,
    effects.findIndex((effect) => effect.key === activeEffect)
  );
  const sequenceProgress =
    effects.length > 1 ? `${(activeEffectIndex / (effects.length - 1)) * 100}%` : "0%";
  const editorGridClass =
    activeVariant === "love-letter"
      ? "md:grid-cols-[8.25rem_minmax(14.5rem,1fr)_16rem]"
      : "md:grid-cols-[8.25rem_minmax(14.5rem,1fr)_10.75rem]";

  return (
    <motion.div
      initial={false}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
      }
      className="showcase-workbench-rise grid gap-4 lg:grid-cols-[0.68fr_1.32fr] lg:gap-5"
      style={showreelTimingStyle}
    >
      <div
        className="showcase-workbench-shell grid content-start gap-2 rounded-[1.35rem] border border-white/[0.07] bg-white/[0.025] p-2 shadow-glow-md md:rounded-[1.65rem] md:p-3"
      >
        <div className="showcase-variant-switch" role="radiogroup" aria-label={copy.variantListLabel}>
          {variants.map((variant) => {
            const isActive = variant.key === activeVariant;
            const VariantIcon = variant.Icon;

            return (
              <button
                key={variant.key}
                type="button"
                role="radio"
                aria-checked={isActive}
                title={`${variant.label}: ${variant.description}`}
                onClick={() => onSelectVariant(variant.key)}
                className={`showcase-variant-card group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 rounded-[1.05rem] border p-2.5 text-left transition-[background-color,border-color,transform] duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.99] md:p-3 ${
                  isActive
                    ? `showcase-variant-card-active ${variant.panelClass} text-foreground`
                    : "border-white/[0.07] bg-white/[0.025] text-stone-300/80 hover:border-white/[0.14] hover:bg-white/[0.045]"
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-background/55 transition-colors duration-300 ${
                    isActive ? variant.accentClass : "text-stone-400/80 group-hover:text-primary"
                  }`}
                  aria-hidden="true"
                >
                  <VariantIcon className="h-4 w-4" />
                </span>
                <span className="block min-w-0">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-stone-500/80">
                    {variant.eyebrow}
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-5 text-stone-100">
                    {variant.label}
                  </span>
                  <span className="sr-only">
                    {variant.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {activeVariant === "cinematic" ? (
          <div className="grid gap-2" role="tablist" aria-label={copy.tabListLabel}>
            {modes.map((mode) => {
              const isActive = mode.key === activeMode;
              const ModeIcon = mode.Icon;

              return (
                <button
                  key={mode.key}
                  type="button"
                  id={`showcase-tab-${mode.key}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="showcase-panel"
                  title={`${mode.label}: ${mode.description}`}
                  onClick={() => onSelectMode(mode.key)}
                  className={`showcase-mode-tab group grid min-h-[4.5rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-[1.05rem] border p-3 text-left transition-[background-color,border-color,transform] duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.99] md:min-h-[5rem] md:gap-4 md:p-4 ${
                    isActive
                      ? `showcase-mode-tab-active ${mode.panelClass} text-foreground`
                      : "border-white/[0.07] bg-white/[0.025] text-stone-300/80 hover:border-white/[0.14] hover:bg-white/[0.045]"
                  }`}
                >
                  <span
                    className={`mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-background/55 transition-colors duration-300 ${
                      isActive ? mode.accentClass : "text-stone-400/80 group-hover:text-primary"
                    }`}
                    aria-hidden="true"
                  >
                    <ModeIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-stone-400/75">{mode.eyebrow}</span>
                    <span className="mt-1 block text-base font-semibold leading-6 text-foreground">{mode.label}</span>
                    <span className="sr-only">
                      {mode.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="showcase-letter-phase-stack rounded-[1.05rem] border border-white/[0.055] bg-background/25 p-2.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-stone-400/75">
              <SelectedIcon className={`h-4 w-4 ${selectedPresentation.accentClass}`} aria-hidden="true" />
              {copy.lovePhaseTitle}
            </div>
            <div className="showcase-letter-phase-rail" role="radiogroup" aria-label={copy.lovePhaseTitle}>
              {effects.map((effect) => {
                const isEffectActive = effect.key === activeEffect;
                const EffectIcon = effect.Icon;

                return (
                  <button
                    key={`letter-phase-${effect.key}`}
                    type="button"
                    role="radio"
                    aria-checked={isEffectActive}
                    onClick={() => onSelectEffect(effect.key)}
                    className={`showcase-letter-phase-row group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-[background-color,border-color,transform] duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.99] ${
                      isEffectActive
                        ? `showcase-letter-phase-row-active ${effect.panelClass}`
                        : "border-white/[0.07] bg-white/[0.025] text-stone-300/80 hover:border-white/[0.14] hover:bg-white/[0.045]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-background/55 ${
                        isEffectActive ? effect.accentClass : "text-stone-400/80 group-hover:text-primary"
                      }`}
                      aria-hidden="true"
                    >
                      <EffectIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold leading-4 text-stone-100">
                        {effect.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[10px] leading-4 text-stone-500/80">
                        {effect.eyebrow}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="showcase-workbench-panel rounded-[1.35rem] border border-white/[0.07] bg-white/[0.024] p-2 shadow-glow-lg md:rounded-[1.8rem] md:p-3">
        <div className="overflow-hidden rounded-[1.05rem] border border-white/[0.055] bg-card md:rounded-[1.45rem]">
          <div className="showcase-stage-toolbar flex flex-col gap-3 border-b border-white/10 p-4 md:flex-row md:items-start md:justify-between md:gap-6 md:p-5">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium text-stone-400/70">
                <SelectedIcon className={`h-4 w-4 ${selectedPresentation.accentClass}`} aria-hidden="true" />
                {selectedPresentation.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-7 text-foreground md:text-2xl">
                {selectedPresentation.title}
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-2 md:w-[18rem]">
              {selectedPresentation.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="showcase-metric-card min-w-0 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-2.5"
                >
                  <div className="text-lg font-semibold leading-6 text-foreground">{metric.value}</div>
                  <div className="mt-1 truncate text-[11px] leading-4 text-stone-400/70" title={metric.label}>
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            key={`${activeVariant}-${selectedMode.key}`}
            id="showcase-panel"
            role={activeVariant === "cinematic" ? "tabpanel" : "region"}
            aria-labelledby={activeVariant === "cinematic" ? `showcase-tab-${selectedMode.key}` : undefined}
            className="p-3 md:p-5"
          >
              <div
                className={`showcase-stage showcase-stage-${stageKey} showcase-stage-variant-${activeVariant} showcase-stage-effect-${activeEffect} relative min-h-[32rem] overflow-hidden rounded-[1.15rem] border border-white/[0.08] bg-background md:min-h-[26rem]`}
              >
                <div className="showcase-stage-grid" aria-hidden="true" />
                <div className="showcase-stage-scan" aria-hidden="true" />

                <div className="showcase-stage-content relative flex min-h-[32rem] flex-col gap-2 p-2 md:min-h-[26rem] md:p-3">
                  <div className="showcase-stage-toolbar flex flex-wrap items-center justify-between gap-2 rounded-[0.95rem] border border-white/[0.09] bg-white/[0.035] px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-stone-500/70" />
                        <span className="h-2 w-2 rounded-full bg-accent/80" />
                        <span className="h-2 w-2 rounded-full bg-primary/80" />
                      </span>
                      <span className="truncate text-xs font-medium text-stone-300/80">{copy.workbenchTitle}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-400/75">
                      <span className="hidden rounded-full border border-white/10 bg-background/50 px-2.5 py-1 sm:inline-flex">
                        {selectedPresentation.eyebrow}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-emerald-200">
                        <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                        {copy.stageLive}
                      </span>
                    </div>
                  </div>

                  <div
                    className="showcase-sequence-rail"
                    style={{ "--showcase-sequence-progress": sequenceProgress } as CSSProperties}
                    aria-label={copy.effectListLabel}
                  >
                    {effects.map((effect, index) => {
                      const isCurrentEffect = effect.key === activeEffect;
                      const EffectIcon = effect.Icon;

                      return (
                        <button
                          key={`sequence-step-${effect.key}`}
                          type="button"
                          aria-current={isCurrentEffect ? "step" : undefined}
                          onClick={() => onSelectEffect(effect.key)}
                          className={`showcase-sequence-step ${
                            isCurrentEffect ? `showcase-sequence-step-active ${effect.panelClass}` : ""
                          }`}
                        >
                          <span className="showcase-sequence-dot" aria-hidden="true">
                            <EffectIcon className={`h-3.5 w-3.5 ${isCurrentEffect ? effect.accentClass : ""}`} />
                          </span>
                          <span>{effect.label}</span>
                          <span className="sr-only">{index + 1}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className={`grid flex-1 gap-2 ${editorGridClass}`}>
                    <div className="showcase-editor-panel order-2 rounded-[0.95rem] border border-white/[0.09] bg-white/[0.035] p-3 md:order-none">
                      <div className="flex items-center gap-2 text-xs font-medium text-stone-400/75">
                        <Layers3 className="h-4 w-4 text-primary" aria-hidden="true" />
                        {copy.layersTitle}
                      </div>
                      <div className="mt-3 space-y-2">
                        {selectedPresentation.layers.map((layer, index) => (
                          <div
                            key={layer}
                            className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-2xl border px-2.5 py-2 ${
                              index === 0
                                ? `showcase-active-layer ${selectedPresentation.panelClass}`
                                : "border-white/[0.08] bg-background/45"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${index === 1 ? "bg-accent" : "bg-primary"}`}
                              aria-hidden="true"
                            />
                            <span className="min-w-0">
                              <span className="block truncate text-xs font-medium text-stone-200" title={layer}>
                                {layer}
                              </span>
                              <span className="sr-only">
                                {copy.layerReady}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="showcase-editor-canvas order-1 overflow-hidden rounded-[0.95rem] border border-white/[0.09] bg-background/72 md:order-none">
                      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-3 py-2">
                        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-stone-400/75">
                          <Play className={`h-3.5 w-3.5 ${selectedPresentation.accentClass}`} aria-hidden="true" />
                          <span className="truncate">{copy.canvasTitle}</span>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-[11px] text-stone-400/75">
                          {copy.previewTitle}
                        </span>
                      </div>
                      <div className={`showcase-canvas-surface relative min-h-[17.5rem] overflow-hidden p-3 ${activeVariant === "love-letter" ? "showcase-canvas-surface-love" : ""}`}>
                        {activeVariant === "love-letter" ? (
                          <div
                            className={`showcase-love-preview showcase-love-preview-${activeEffect} showcase-love-preview-stage-${letterStage}`}
                            aria-hidden="true"
                          >
                            <div className="showcase-love-preview-bits">
                              {lovePreviewBits.map((bit, index) => (
                                <span
                                  key={`love-preview-bit-${index}`}
                                  style={
                                    {
                                      left: bit.left,
                                      top: bit.top,
                                      animationDelay: bit.delay,
                                    } as CSSProperties
                                  }
                                >
                                  {letterBinaryBits[(index * 5) % Math.max(1, letterBinaryBits.length)] ?? bit.value}
                                </span>
                              ))}
                            </div>
                            <div className="showcase-love-preview-letter">
                              <span className="showcase-love-preview-decode">
                                {(letterBinaryPreview.length > 0 ? letterBinaryPreview.slice(0, 3) : ["01000010", "01101100", "01101111"]).map((group, index) => (
                                  <span key={`love-preview-decode-${index}`}>{group}</span>
                                ))}
                              </span>
                              <span className="showcase-love-preview-paper" />
                              <span className="showcase-love-preview-flap" />
                              <span className="showcase-love-preview-copy">{letterDisplayMessage}</span>
                              <span className="showcase-love-preview-seal" />
                              <svg className="showcase-love-preview-heartline" viewBox="0 0 240 56">
                                <path d="M4 30 H54 L68 30 L78 10 L96 48 L116 24 L130 30 H236" />
                              </svg>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className={`showcase-fx-field showcase-fx-${selectedMode.key} showcase-fx-effect-${activeEffect}`} aria-hidden="true">
                              <span className="showcase-fx-ribbon" />
                              <span className="showcase-fx-ring showcase-fx-ring-a" />
                              <span className="showcase-fx-ring showcase-fx-ring-b" />
                              <span className="showcase-fx-wave" />
                              {fxBeams.map((beam, index) => (
                                <span
                                  key={`${selectedMode.key}-beam-${index}`}
                                  className="showcase-fx-beam"
                                  style={
                                    {
                                      left: beam.left,
                                      top: beam.top,
                                      "--fx-rotate": beam.rotate,
                                      animationDelay: beam.delay,
                                    } as CSSProperties
                                  }
                                />
                              ))}
                              {fxParticles.map((particle, index) => (
                                <span
                                  key={`${selectedMode.key}-particle-${index}`}
                                  className={`showcase-fx-particle showcase-fx-particle-${particle.tone}`}
                                  style={
                                    {
                                      left: particle.left,
                                      top: particle.top,
                                      width: particle.size,
                                      height: particle.size,
                                      "--fx-x": particle.x,
                                      "--fx-y": particle.y,
                                      animationDelay: particle.delay,
                                    } as CSSProperties
                                  }
                                />
                              ))}
                            </div>
                            <div className="showcase-preview-orbit" aria-hidden="true" />
                            <div className="showcase-premiere-core" aria-hidden="true">
                              <span className="showcase-premiere-ring showcase-premiere-ring-a" />
                              <span className="showcase-premiere-ring showcase-premiere-ring-b" />
                              <span className="showcase-premiere-gate" />
                              <span className="showcase-premiere-ray showcase-premiere-ray-a" />
                              <span className="showcase-premiere-ray showcase-premiere-ray-b" />
                              <span className="showcase-premiere-ray showcase-premiere-ray-c" />
                              <span className="showcase-premiere-ray showcase-premiere-ray-d" />
                              <span className="showcase-premiere-ray showcase-premiere-ray-e" />
                              <span className="showcase-premiere-ray showcase-premiere-ray-f" />
                              <span className="showcase-premiere-shard showcase-premiere-shard-a" />
                              <span className="showcase-premiere-shard showcase-premiere-shard-b" />
                              <span className="showcase-premiere-shard showcase-premiere-shard-c" />
                              <span className="showcase-premiere-shard showcase-premiere-shard-d" />
                              <span className="showcase-premiere-shard showcase-premiere-shard-e" />
                              <span className="showcase-premiere-shard showcase-premiere-shard-f" />
                            </div>
                            <div className="showcase-scene-board" aria-hidden="true">
                              <span className="showcase-scene-frame showcase-scene-frame-a" />
                              <span className="showcase-scene-frame showcase-scene-frame-b" />
                              <span className="showcase-scene-frame showcase-scene-frame-c" />
                              <span className="showcase-scene-frame showcase-scene-frame-d" />
                            </div>
                          </>
                        )}
                        <div className="showcase-flow-line left-[8%] top-[5rem]" aria-hidden="true" />
                        <div className="showcase-flow-line left-[42%] top-[10rem]" aria-hidden="true" />
                        <div className="showcase-flow-line left-[16%] bottom-[4.5rem]" aria-hidden="true" />

                        <div className="showcase-canvas-card absolute left-[8%] top-[1.25rem] w-[74%] rounded-[1.15rem] border border-white/[0.1] bg-[rgba(8,10,8,0.78)] p-3 md:left-[13%] md:w-[64%]">
                          <div className="flex items-center justify-between gap-3">
                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${selectedPresentation.panelClass}`}>
                              <SelectedIcon className={`h-5 w-5 ${selectedPresentation.accentClass}`} aria-hidden="true" />
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-[11px] text-stone-400/75">
                              {copy.stageBadge}
                            </span>
                          </div>
                          <div className="showcase-canvas-status-row mt-4">
                            <span>{activeVariant === "love-letter" ? letterStageOption?.label : selectedPresentation.label}</span>
                            <span>{selectedEffect.label}</span>
                            <span>{letterBinaryPreview[0] ?? "60 FPS"}</span>
                          </div>
                        </div>

                        <div className="showcase-canvas-node left-[12%] bottom-[3.5rem] border-primary/25 bg-primary/10" />
                        <div className="showcase-canvas-node right-[12%] top-[5.75rem] border-accent/25 bg-accent/10" />
                        <div className="showcase-canvas-node right-[20%] bottom-[2.25rem] border-white/15 bg-white/[0.055]" />
                        <div className="showcase-canvas-cursor" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="showcase-editor-panel order-3 rounded-[0.95rem] border border-white/[0.09] bg-white/[0.035] p-3 md:order-none">
                      <div className="flex items-center gap-2 text-xs font-medium text-stone-400/75">
                        <SlidersHorizontal className="h-4 w-4 text-accent" aria-hidden="true" />
                        {copy.inspectorTitle}
                      </div>
                      {activeVariant === "love-letter" ? (
                        <div className="showcase-letter-composer mt-3 space-y-2.5">
                          <div className="showcase-letter-composer-title">{copy.letterComposerTitle}</div>
                          <div className="flex items-center justify-between gap-2">
                            <label htmlFor="showcase-letter-message" className="text-xs font-semibold text-stone-200">
                              {copy.letterInputLabel}
                            </label>
                            <span className="text-[10px] text-stone-500/80">
                              {letterMessageLength}/28 {copy.letterCharacterCount}
                            </span>
                          </div>
                          <textarea
                            id="showcase-letter-message"
                            value={letterMessage}
                            maxLength={28}
                            rows={3}
                            onChange={(event) => onChangeLetterMessage(event.currentTarget.value)}
                            onFocus={() => onSelectLetterStage("write")}
                            placeholder={copy.letterInputPlaceholder}
                            className="showcase-letter-input"
                          />

                          <div className="showcase-letter-stage-switch" role="radiogroup" aria-label={copy.letterStageListLabel}>
                            {letterStages.map((stage) => {
                              const isStageActive = stage.key === letterStage;
                              const StageIcon = letterStageIcons[stage.key];

                              return (
                                <button
                                  key={stage.key}
                                  type="button"
                                  role="radio"
                                  aria-checked={isStageActive}
                                  onClick={() => onSelectLetterStage(stage.key)}
                                  className={`showcase-letter-stage-button group ${
                                    isStageActive ? "showcase-letter-stage-button-active" : ""
                                  }`}
                                >
                                  <StageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{stage.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="showcase-letter-stage-readout">
                            <div className="flex items-center gap-2 text-[11px] text-stone-300/80">
                              <LetterStageIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              {letterStageOption?.eyebrow}
                            </div>
                            <p className="sr-only">
                              {letterStageOption?.description}
                            </p>
                          </div>

                          <div className="showcase-letter-binary-strip">
                            <span>{copy.letterBinaryLabel}</span>
                            <code>{letterBinaryPreview.join(" ")}</code>
                          </div>

                          <button
                            type="button"
                            onClick={onSendLetter}
                            className="showcase-letter-send-button group"
                          >
                            <span>{copy.letterSendAction}</span>
                            <span className="showcase-letter-send-icon" aria-hidden="true">
                              <SendHorizontal className="h-4 w-4" />
                            </span>
                          </button>

                          <div className="showcase-letter-action-row">
                            <button
                              type="button"
                              onClick={onDownloadLetterPoster}
                              className="showcase-letter-secondary-button"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{copy.letterPosterAction}</span>
                            </button>
                            <button
                              type="button"
                              aria-pressed={isLetterImmersive}
                              onClick={onToggleLetterImmersive}
                              className="showcase-letter-secondary-button"
                            >
                              <ImmersiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {isLetterImmersive
                                  ? copy.letterExitImmersiveAction
                                  : copy.letterImmersiveAction}
                              </span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-3 space-y-2.5">
                          <div className="showcase-director-stack" role="radiogroup" aria-label={copy.effectListLabel}>
                            {effects.map((effect) => {
                              const isEffectActive = effect.key === activeEffect;
                              const EffectIcon = effect.Icon;

                              return (
                                <button
                                  key={effect.key}
                                  type="button"
                                  role="radio"
                                  aria-checked={isEffectActive}
                                  onClick={() => onSelectEffect(effect.key)}
                                  className={`showcase-effect-card group w-full rounded-2xl border p-2.5 text-left transition-[background-color,border-color,transform] duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:scale-[0.99] ${
                                    isEffectActive
                                      ? `showcase-effect-card-active ${effect.panelClass}`
                                      : "border-white/[0.08] bg-background/45 hover:border-white/[0.16] hover:bg-white/[0.04]"
                                  }`}
                                >
                                  <span className="flex items-start gap-2.5">
                                    <span
                                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-background/55 transition-transform duration-300 group-hover:translate-x-0.5 ${
                                        isEffectActive ? effect.accentClass : "text-stone-400/80 group-hover:text-primary"
                                      }`}
                                      aria-hidden="true"
                                    >
                                      <EffectIcon className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500/80">
                                        {effect.eyebrow}
                                      </span>
                                      <span className="mt-1 block text-xs font-semibold leading-5 text-stone-100">
                                        {effect.label}
                                      </span>
                                      <span className="sr-only">
                                        {effect.description}
                                      </span>
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <div className={`showcase-effect-readout rounded-2xl border p-2.5 ${selectedEffect.panelClass}`}>
                            <div className="flex items-center gap-2 text-[11px] text-stone-300/80">
                              <SelectedEffectIcon className={`h-3.5 w-3.5 ${selectedEffect.accentClass}`} aria-hidden="true" />
                              {selectedEffect.eyebrow}
                            </div>
                            <p className="mt-1.5 text-xs font-semibold leading-5 text-stone-100">
                              {selectedEffect.label}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-white/[0.08] bg-background/45 p-2.5">
                            <div className="flex items-center gap-2 text-[11px] text-stone-400/75">
                              <Cpu className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              {copy.propertyGuard}
                            </div>
                            <p className="sr-only">
                              {copy.propertyGuardValue}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
