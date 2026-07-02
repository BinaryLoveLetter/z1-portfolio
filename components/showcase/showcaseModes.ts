import { Binary, Gauge, HeartPulse, MailOpen, MousePointer2, PenLine, Radio, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/locales/zh-CN";
import type {
  ShowcaseEffect,
  ShowcaseEffectKey,
  ShowcaseMode,
  ShowcaseModeKey,
  ShowcaseVariant,
  ShowcaseVariantKey,
} from "./types";

type ShowcaseCopy = Locale["showcase"];

const modeIcons: Record<ShowcaseModeKey, LucideIcon> = {
  motion: Sparkles,
  interaction: MousePointer2,
  performance: Gauge,
};

const effectIcons: Record<ShowcaseEffectKey, LucideIcon> = {
  portal: Sparkles,
  starfall: MousePointer2,
  prism: Gauge,
  storm: Sparkles,
  rift: Gauge,
};

const variantIcons: Record<ShowcaseVariantKey, LucideIcon> = {
  cinematic: Sparkles,
  "love-letter": MailOpen,
};

const letterSceneIcons: Record<ShowcaseEffectKey, LucideIcon> = {
  portal: MailOpen,
  starfall: Binary,
  prism: PenLine,
  storm: HeartPulse,
  rift: Radio,
};

export function buildShowcaseVariants(showcase: ShowcaseCopy): ShowcaseVariant[] {
  return [
    {
      key: "cinematic",
      label: showcase.cinematicVariantLabel,
      eyebrow: showcase.cinematicVariantEyebrow,
      title: showcase.cinematicVariantTitle,
      description: showcase.cinematicVariantDescription,
      Icon: variantIcons.cinematic,
      accentClass: "text-primary",
      panelClass: "border-primary/25 bg-primary/10",
      metrics: [
        { label: showcase.cinematicMetricA, value: "9.8" },
        { label: showcase.cinematicMetricB, value: "5" },
        { label: showcase.cinematicMetricC, value: "60" },
      ],
      layers: [showcase.cinematicLayerA, showcase.cinematicLayerB, showcase.cinematicLayerC],
    },
    {
      key: "love-letter",
      label: showcase.loveLetterVariantLabel,
      eyebrow: showcase.loveLetterVariantEyebrow,
      title: showcase.loveLetterVariantTitle,
      description: showcase.loveLetterVariantDescription,
      Icon: variantIcons["love-letter"],
      accentClass: "text-rose-200",
      panelClass: "border-rose-200/25 bg-rose-200/10",
      metrics: [
        { label: showcase.loveMetricA, value: "9.8" },
        { label: showcase.loveMetricB, value: "5" },
        { label: showcase.loveMetricC, value: "0" },
      ],
      layers: [showcase.loveLayerA, showcase.loveLayerB, showcase.loveLayerC],
    },
  ];
}

export function buildShowcaseModes(showcase: ShowcaseCopy): ShowcaseMode[] {
  return [
    {
      key: "motion",
      label: showcase.motionLabel,
      eyebrow: showcase.motionEyebrow,
      title: showcase.motionTitle,
      description: showcase.motionDescription,
      Icon: modeIcons.motion,
      accentClass: "text-primary",
      panelClass: "border-primary/25 bg-primary/10",
      metrics: [
        { label: showcase.motionMetricA, value: "3" },
        { label: showcase.motionMetricB, value: "60" },
        { label: showcase.motionMetricC, value: "0" },
      ],
      layers: [showcase.motionLayerA, showcase.motionLayerB, showcase.motionLayerC],
    },
    {
      key: "interaction",
      label: showcase.interactionLabel,
      eyebrow: showcase.interactionEyebrow,
      title: showcase.interactionTitle,
      description: showcase.interactionDescription,
      Icon: modeIcons.interaction,
      accentClass: "text-accent",
      panelClass: "border-accent/25 bg-accent/10",
      metrics: [
        { label: showcase.interactionMetricA, value: "5" },
        { label: showcase.interactionMetricB, value: "11" },
        { label: showcase.interactionMetricC, value: "1" },
      ],
      layers: [showcase.interactionLayerA, showcase.interactionLayerB, showcase.interactionLayerC],
    },
    {
      key: "performance",
      label: showcase.performanceLabel,
      eyebrow: showcase.performanceEyebrow,
      title: showcase.performanceTitle,
      description: showcase.performanceDescription,
      Icon: modeIcons.performance,
      accentClass: "text-emerald-300",
      panelClass: "border-emerald-300/25 bg-emerald-300/10",
      metrics: [
        { label: showcase.performanceMetricA, value: "20" },
        { label: showcase.performanceMetricB, value: "0" },
        { label: showcase.performanceMetricC, value: "A" },
      ],
      layers: [showcase.performanceLayerA, showcase.performanceLayerB, showcase.performanceLayerC],
    },
  ];
}

export function buildShowcaseEffects(showcase: ShowcaseCopy): ShowcaseEffect[] {
  return [
    {
      key: "portal",
      label: showcase.effectPortalLabel,
      eyebrow: showcase.effectPortalEyebrow,
      description: showcase.effectPortalDescription,
      Icon: effectIcons.portal,
      accentClass: "text-primary",
      panelClass: "border-primary/25 bg-primary/10",
    },
    {
      key: "starfall",
      label: showcase.effectStarfallLabel,
      eyebrow: showcase.effectStarfallEyebrow,
      description: showcase.effectStarfallDescription,
      Icon: effectIcons.starfall,
      accentClass: "text-accent",
      panelClass: "border-accent/25 bg-accent/10",
    },
    {
      key: "prism",
      label: showcase.effectPrismLabel,
      eyebrow: showcase.effectPrismEyebrow,
      description: showcase.effectPrismDescription,
      Icon: effectIcons.prism,
      accentClass: "text-emerald-300",
      panelClass: "border-emerald-300/25 bg-emerald-300/10",
    },
    {
      key: "storm",
      label: showcase.effectStormLabel,
      eyebrow: showcase.effectStormEyebrow,
      description: showcase.effectStormDescription,
      Icon: effectIcons.storm,
      accentClass: "text-primary",
      panelClass: "border-primary/25 bg-primary/10",
    },
    {
      key: "rift",
      label: showcase.effectRiftLabel,
      eyebrow: showcase.effectRiftEyebrow,
      description: showcase.effectRiftDescription,
      Icon: effectIcons.rift,
      accentClass: "text-accent",
      panelClass: "border-accent/25 bg-accent/10",
    },
  ];
}

export function buildShowcaseLetterScenes(showcase: ShowcaseCopy): ShowcaseEffect[] {
  return [
    {
      key: "portal",
      label: showcase.loveEffectOpenLabel,
      eyebrow: showcase.loveEffectOpenEyebrow,
      description: showcase.loveEffectOpenDescription,
      Icon: letterSceneIcons.portal,
      accentClass: "text-rose-200",
      panelClass: "border-rose-200/25 bg-rose-200/10",
    },
    {
      key: "starfall",
      label: showcase.loveEffectBinaryLabel,
      eyebrow: showcase.loveEffectBinaryEyebrow,
      description: showcase.loveEffectBinaryDescription,
      Icon: letterSceneIcons.starfall,
      accentClass: "text-primary",
      panelClass: "border-primary/25 bg-primary/10",
    },
    {
      key: "prism",
      label: showcase.loveEffectWriteLabel,
      eyebrow: showcase.loveEffectWriteEyebrow,
      description: showcase.loveEffectWriteDescription,
      Icon: letterSceneIcons.prism,
      accentClass: "text-accent",
      panelClass: "border-accent/25 bg-accent/10",
    },
    {
      key: "storm",
      label: showcase.loveEffectPulseLabel,
      eyebrow: showcase.loveEffectPulseEyebrow,
      description: showcase.loveEffectPulseDescription,
      Icon: letterSceneIcons.storm,
      accentClass: "text-rose-200",
      panelClass: "border-rose-200/25 bg-rose-200/10",
    },
    {
      key: "rift",
      label: showcase.loveEffectReplyLabel,
      eyebrow: showcase.loveEffectReplyEyebrow,
      description: showcase.loveEffectReplyDescription,
      Icon: letterSceneIcons.rift,
      accentClass: "text-emerald-300",
      panelClass: "border-emerald-300/25 bg-emerald-300/10",
    },
  ];
}
