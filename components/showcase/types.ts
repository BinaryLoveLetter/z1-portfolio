import type { LucideIcon } from "lucide-react";

export type ShowcaseModeKey = "motion" | "interaction" | "performance";
export type ShowcaseEffectKey = "portal" | "starfall" | "prism" | "storm" | "rift";
export type ShowcaseVariantKey = "cinematic" | "love-letter";
export type ShowcaseLetterStageKey = "write" | "encrypt" | "send";

export type ShowcaseMode = {
  key: ShowcaseModeKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  accentClass: string;
  panelClass: string;
  metrics: Array<{
    label: string;
    value: string;
  }>;
  layers: string[];
};

export type ShowcaseEffect = {
  key: ShowcaseEffectKey;
  label: string;
  eyebrow: string;
  description: string;
  Icon: LucideIcon;
  accentClass: string;
  panelClass: string;
};

export type ShowcaseVariant = {
  key: ShowcaseVariantKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  accentClass: string;
  panelClass: string;
  metrics: Array<{
    label: string;
    value: string;
  }>;
  layers: string[];
};

export type ShowcaseLetterStage = {
  key: ShowcaseLetterStageKey;
  label: string;
  eyebrow: string;
  description: string;
};
