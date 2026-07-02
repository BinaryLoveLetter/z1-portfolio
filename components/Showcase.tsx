"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useLocale } from "@/hooks/useLocale";
import { ShowcaseLoveLetter } from "./showcase/ShowcaseLoveLetter";
import { ShowcaseShowreel } from "./showcase/ShowcaseShowreel";
import { ShowcaseWorkbench } from "./showcase/ShowcaseWorkbench";
import { DEFAULT_LETTER_MESSAGE, clampLetterMessage, encodeLetterMessage } from "./showcase/letterMessage";
import { SHOWREEL_CYCLE_SECONDS } from "./showcase/motionTokens";
import {
  buildShowcaseEffects,
  buildShowcaseLetterScenes,
  buildShowcaseModes,
  buildShowcaseVariants,
} from "./showcase/showcaseModes";
import type {
  ShowcaseEffectKey,
  ShowcaseLetterStage,
  ShowcaseLetterStageKey,
  ShowcaseModeKey,
  ShowcaseVariantKey,
} from "./showcase/types";

function drawPosterTextLines(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const lines: string[] = [];
  let line = "";

  for (const char of Array.from(text)) {
    const nextLine = `${line}${char}`;

    if (line && context.measureText(nextLine).width > maxWidth) {
      lines.push(line);
      line = char;

      if (lines.length === maxLines) break;
    } else {
      line = nextLine;
    }
  }

  if (line && lines.length < maxLines) {
    lines.push(line);
  }

  lines.forEach((lineText, index) => {
    context.fillText(lineText, x, y + index * lineHeight);
  });
}

function triggerPosterDownload(canvas: HTMLCanvasElement, filename: string) {
  const download = (url: string, revoke?: () => void) => {
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => revoke?.(), 1000);
  };

  canvas.toBlob((blob) => {
    if (!blob) {
      download(canvas.toDataURL("image/png"));
      return;
    }

    const objectUrl = URL.createObjectURL(blob);

    download(objectUrl, () => URL.revokeObjectURL(objectUrl));
  }, "image/png");
}

export default function Showcase() {
  const t = useLocale();
  const [ref, inView] = useSectionInView();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeVariant, setActiveVariant] = useState<ShowcaseVariantKey>("cinematic");
  const [activeMode, setActiveMode] = useState<ShowcaseModeKey>("motion");
  const [activeEffect, setActiveEffect] = useState<ShowcaseEffectKey>("portal");
  const [letterMessage, setLetterMessage] = useState(DEFAULT_LETTER_MESSAGE);
  const [letterStage, setLetterStage] = useState<ShowcaseLetterStageKey>("write");
  const [letterClimaxKey, setLetterClimaxKey] = useState(0);
  const [isLetterImmersive, setIsLetterImmersive] = useState(false);
  const [hasManualModeSelection, setHasManualModeSelection] = useState(false);
  const [hasManualEffectSelection, setHasManualEffectSelection] = useState(false);
  const [isShowcaseReady, setIsShowcaseReady] = useState(false);

  const variants = useMemo(() => buildShowcaseVariants(t.showcase), [t.showcase]);
  const modes = useMemo(() => buildShowcaseModes(t.showcase), [t.showcase]);
  const cinematicEffects = useMemo(() => buildShowcaseEffects(t.showcase), [t.showcase]);
  const letterScenes = useMemo(() => buildShowcaseLetterScenes(t.showcase), [t.showcase]);
  const effects = activeVariant === "love-letter" ? letterScenes : cinematicEffects;
  const letterDisplayMessage = letterMessage.trim() || DEFAULT_LETTER_MESSAGE;
  const letterBinaryGroups = useMemo(() => encodeLetterMessage(letterDisplayMessage), [letterDisplayMessage]);
  const letterStages = useMemo<ShowcaseLetterStage[]>(
    () => [
      {
        key: "write",
        label: t.showcase.letterStageWriteLabel,
        eyebrow: t.showcase.letterStageWriteEyebrow,
        description: t.showcase.letterStageWriteDescription,
      },
      {
        key: "encrypt",
        label: t.showcase.letterStageEncryptLabel,
        eyebrow: t.showcase.letterStageEncryptEyebrow,
        description: t.showcase.letterStageEncryptDescription,
      },
      {
        key: "send",
        label: t.showcase.letterStageSendLabel,
        eyebrow: t.showcase.letterStageSendEyebrow,
        description: t.showcase.letterStageSendDescription,
      },
    ],
    [t.showcase]
  );

  const selectedVariant = variants.find((variant) => variant.key === activeVariant) ?? variants[0];
  const selectedMode = modes.find((mode) => mode.key === activeMode) ?? modes[0];
  const selectedEffect = effects.find((effect) => effect.key === activeEffect) ?? effects[0];
  const selectMode = (mode: ShowcaseModeKey) => {
    setHasManualModeSelection(true);
    setActiveMode(mode);
  };
  const selectVariant = (variant: ShowcaseVariantKey) => {
    setActiveVariant(variant);
    setHasManualEffectSelection(false);

    if (variant === "love-letter") {
      setActiveEffect("portal");
    }

    if (variant !== "love-letter") {
      setIsLetterImmersive(false);
    }
  };
  const selectEffect = (effect: ShowcaseEffectKey) => {
    setHasManualEffectSelection(true);
    setActiveEffect(effect);
  };
  const updateLetterMessage = (message: string) => {
    setLetterMessage(clampLetterMessage(message));
    setLetterStage("write");
  };
  const sendLetter = () => {
    setLetterStage("send");
    setLetterClimaxKey((currentKey) => currentKey + 1);
  };
  const toggleLetterImmersive = () => {
    setActiveVariant("love-letter");
    setHasManualEffectSelection(false);
    setIsLetterImmersive((currentValue) => !currentValue);
  };
  const downloadLetterPoster = useCallback(() => {
    const canvas = document.createElement("canvas");
    const width = 1600;
    const height = 1000;
    const context = canvas.getContext("2d");

    canvas.width = width;
    canvas.height = height;

    if (!context) return;

    const background = context.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, "#071111");
    background.addColorStop(0.52, "#040707");
    background.addColorStop(1, "#020303");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    const cyanGlow = context.createRadialGradient(860, 320, 30, 860, 320, 620);
    cyanGlow.addColorStop(0, "rgba(110, 231, 216, 0.34)");
    cyanGlow.addColorStop(0.38, "rgba(110, 231, 216, 0.12)");
    cyanGlow.addColorStop(1, "rgba(110, 231, 216, 0)");
    context.fillStyle = cyanGlow;
    context.fillRect(0, 0, width, height);

    const roseGlow = context.createRadialGradient(620, 410, 20, 620, 410, 540);
    roseGlow.addColorStop(0, "rgba(253, 186, 198, 0.42)");
    roseGlow.addColorStop(0.36, "rgba(253, 186, 198, 0.13)");
    roseGlow.addColorStop(1, "rgba(253, 186, 198, 0)");
    context.fillStyle = roseGlow;
    context.fillRect(0, 0, width, height);

    context.save();
    context.strokeStyle = "rgba(110, 231, 216, 0.08)";
    context.lineWidth = 1;
    for (let x = 0; x <= width; x += 80) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, height);
      context.stroke();
    }
    for (let y = 0; y <= height; y += 80) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(width, y);
      context.stroke();
    }
    context.restore();

    const binaryPreview = (letterBinaryGroups.length > 0 ? letterBinaryGroups : encodeLetterMessage(DEFAULT_LETTER_MESSAGE))
      .slice(0, 12)
      .join("  ");

    context.save();
    context.translate(width / 2, 450);
    context.rotate(-0.035);
    context.fillStyle = "rgba(5, 12, 12, 0.82)";
    context.strokeStyle = "rgba(245, 242, 234, 0.22)";
    context.lineWidth = 3;
    context.shadowColor = "rgba(110, 231, 216, 0.28)";
    context.shadowBlur = 42;
    context.beginPath();
    context.roundRect(-360, -170, 720, 420, 34);
    context.fill();
    context.stroke();

    context.beginPath();
    context.moveTo(-360, 250);
    context.lineTo(0, 26);
    context.lineTo(360, 250);
    context.strokeStyle = "rgba(253, 186, 198, 0.26)";
    context.stroke();

    context.beginPath();
    context.moveTo(-360, -170);
    context.lineTo(0, 76);
    context.lineTo(360, -170);
    context.strokeStyle = "rgba(245, 242, 234, 0.2)";
    context.stroke();

    context.fillStyle = "rgba(245, 242, 234, 0.86)";
    context.font = '700 42px "Microsoft YaHei", "PingFang SC", sans-serif';
    context.textAlign = "center";
    drawPosterTextLines(context, letterDisplayMessage, 0, -42, 560, 58, 3);

    context.fillStyle = "rgba(110, 231, 216, 0.76)";
    context.font = '700 24px "Consolas", "SFMono-Regular", monospace';
    drawPosterTextLines(context, binaryPreview, 0, 128, 620, 34, 2);

    context.fillStyle = "rgba(253, 186, 198, 0.9)";
    context.beginPath();
    context.arc(-18, 74, 32, Math.PI, 0);
    context.arc(18, 74, 32, Math.PI, 0);
    context.lineTo(0, 138);
    context.closePath();
    context.shadowColor = "rgba(253, 186, 198, 0.42)";
    context.shadowBlur = 32;
    context.fill();
    context.restore();

    context.save();
    context.textAlign = "left";
    context.fillStyle = "rgba(110, 231, 216, 0.78)";
    context.font = '700 26px "Consolas", "SFMono-Regular", monospace';
    context.fillText("01000010 01101001 01101110 01100001 01110010 01111001", 94, 120);
    context.fillStyle = "rgba(245, 242, 234, 0.96)";
    context.font = '800 96px "Inter", "Arial", sans-serif';
    context.fillText("Binary", 92, 240);
    context.fillStyle = "rgba(253, 186, 198, 0.96)";
    context.fillText("Love Letter", 92, 340);
    context.fillStyle = "rgba(245, 242, 234, 0.68)";
    context.font = '600 30px "Microsoft YaHei", "PingFang SC", sans-serif';
    context.fillText("一封会解码、发光、循环寄出的品牌情书", 98, 835);
    context.restore();

    context.save();
    context.strokeStyle = "rgba(245, 242, 234, 0.72)";
    context.lineWidth = 5;
    context.shadowColor = "rgba(253, 186, 198, 0.34)";
    context.shadowBlur = 28;
    context.beginPath();
    context.moveTo(930, 780);
    context.lineTo(1035, 780);
    context.lineTo(1060, 720);
    context.lineTo(1110, 860);
    context.lineTo(1164, 758);
    context.lineTo(1202, 780);
    context.lineTo(1470, 780);
    context.stroke();
    context.restore();

    triggerPosterDownload(canvas, "binary-love-letter-poster.png");
  }, [letterBinaryGroups, letterDisplayMessage]);

  useEffect(() => {
    setIsShowcaseReady(true);
  }, []);

  useEffect(() => {
    if (!inView || prefersReducedMotion || hasManualModeSelection) return;

    const intervalId = window.setInterval(() => {
      setActiveMode((currentMode) => {
        const currentIndex = modes.findIndex((mode) => mode.key === currentMode);
        const nextMode = modes[(currentIndex + 1) % modes.length];

        return nextMode?.key ?? currentMode;
      });
    }, 5200);

    return () => window.clearInterval(intervalId);
  }, [hasManualModeSelection, inView, modes, prefersReducedMotion]);

  useEffect(() => {
    if (
      activeVariant !== "love-letter" ||
      prefersReducedMotion ||
      hasManualEffectSelection ||
      effects.length <= 1
    ) {
      return;
    }

    const beatDuration = (SHOWREEL_CYCLE_SECONDS * 1000) / effects.length;
    const intervalId = window.setInterval(() => {
      setActiveEffect((currentEffect) => {
        const currentIndex = effects.findIndex((effect) => effect.key === currentEffect);
        const nextEffect = effects[(currentIndex + 1) % effects.length];

        return nextEffect?.key ?? currentEffect;
      });
    }, beatDuration);

    return () => window.clearInterval(intervalId);
  }, [activeVariant, effects, hasManualEffectSelection, prefersReducedMotion]);

  return (
    <section
      id="showcase"
      className={`relative isolate overflow-hidden pb-12 pt-10 scroll-mt-24 md:pb-24 md:pt-16 md:scroll-mt-28 ${
        activeVariant === "love-letter" && isLetterImmersive ? "showcase-immersive-active" : ""
      }`}
      data-ready={isShowcaseReady}
      aria-label={t.showcase.ariaLabel}
    >
      <div className="showcase-cinematic-layer" aria-hidden="true">
        <div className="showcase-cinematic-bg" />
        <div className="showcase-cinematic-veil" />
        <div className="showcase-cinematic-curtain showcase-cinematic-curtain-a" />
        <div className="showcase-cinematic-curtain showcase-cinematic-curtain-b" />
        <div className="showcase-cinematic-clouds" />
        <div className="showcase-cinematic-island showcase-cinematic-island-a" />
        <div className="showcase-cinematic-island showcase-cinematic-island-b" />
        <div className="showcase-cinematic-island showcase-cinematic-island-c" />
        <div className="showcase-cinematic-train" />
        <div className="showcase-cinematic-rail showcase-cinematic-rail-a" />
        <div className="showcase-cinematic-rail showcase-cinematic-rail-b" />
        <div className="showcase-cinematic-panel showcase-cinematic-panel-a" />
        <div className="showcase-cinematic-panel showcase-cinematic-panel-b" />
        <div className="showcase-cinematic-spark showcase-cinematic-spark-a" />
        <div className="showcase-cinematic-spark showcase-cinematic-spark-b" />
        <div className="showcase-cinematic-spark showcase-cinematic-spark-c" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid">
          {activeVariant === "love-letter" ? (
            <ShowcaseLoveLetter
              activeEffect={activeEffect}
              inView={inView}
              prefersReducedMotion={prefersReducedMotion}
              sectionTitle={t.showcase.sectionTitle}
              title={t.showcase.loveLetterTitle}
              description={t.showcase.loveLetterDescription}
              sceneEyebrow={selectedEffect.eyebrow}
              sceneLabel={selectedEffect.label}
              letterMessage={letterDisplayMessage}
              letterBinaryGroups={letterBinaryGroups}
              letterStage={letterStage}
              letterClimaxKey={letterClimaxKey}
              isLetterImmersive={isLetterImmersive}
              experienceHref="/showcase/binary-love-letter"
              experienceActionLabel={t.showcase.letterExperienceAction}
            />
          ) : (
            <ShowcaseShowreel
              activeMode={activeMode}
              activeEffect={activeEffect}
              inView={inView}
              prefersReducedMotion={prefersReducedMotion}
              sectionTitle={t.showcase.sectionTitle}
              showreelTitle={t.showcase.showreelTitle}
              showreelDescription={t.showcase.showreelDescription}
              experienceHref="/showcase/cinematic-prelude"
              experienceActionLabel={t.showcase.cinematicExperienceAction}
            />
          )}
          <ShowcaseWorkbench
            variants={variants}
            modes={modes}
            effects={effects}
            activeVariant={activeVariant}
            activeMode={activeMode}
            activeEffect={activeEffect}
            selectedVariant={selectedVariant}
            selectedMode={selectedMode}
            selectedEffect={selectedEffect}
            letterMessage={letterMessage}
            letterDisplayMessage={letterDisplayMessage}
            letterBinaryGroups={letterBinaryGroups}
            letterStage={letterStage}
            letterStages={letterStages}
            isLetterImmersive={isLetterImmersive}
            inView={inView}
            prefersReducedMotion={prefersReducedMotion}
            copy={{
              variantListLabel: t.showcase.variantListLabel,
              tabListLabel: t.showcase.tabListLabel,
              workbenchTitle: t.showcase.workbenchTitle,
              stageLive: t.showcase.stageLive,
              layersTitle: t.showcase.layersTitle,
              layerReady: t.showcase.layerReady,
              canvasTitle: t.showcase.canvasTitle,
              previewTitle: t.showcase.previewTitle,
              stageBadge: t.showcase.stageBadge,
              inspectorTitle: t.showcase.inspectorTitle,
              effectListLabel: t.showcase.effectListLabel,
              lovePhaseTitle: t.showcase.lovePhaseTitle,
              letterComposerTitle: t.showcase.letterComposerTitle,
              letterInputLabel: t.showcase.letterInputLabel,
              letterInputPlaceholder: t.showcase.letterInputPlaceholder,
              letterStageListLabel: t.showcase.letterStageListLabel,
              letterBinaryLabel: t.showcase.letterBinaryLabel,
              letterSendAction: t.showcase.letterSendAction,
              letterPosterAction: t.showcase.letterPosterAction,
              letterImmersiveAction: t.showcase.letterImmersiveAction,
              letterExitImmersiveAction: t.showcase.letterExitImmersiveAction,
              letterCharacterCount: t.showcase.letterCharacterCount,
              propertyGuard: t.showcase.propertyGuard,
              propertyGuardValue: t.showcase.propertyGuardValue,
            }}
            onSelectVariant={selectVariant}
            onSelectMode={selectMode}
            onSelectEffect={selectEffect}
            onChangeLetterMessage={updateLetterMessage}
            onSelectLetterStage={setLetterStage}
            onSendLetter={sendLetter}
            onToggleLetterImmersive={toggleLetterImmersive}
            onDownloadLetterPoster={downloadLetterPoster}
          />
        </div>
      </div>
    </section>
  );
}
