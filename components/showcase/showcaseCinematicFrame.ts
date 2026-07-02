import {
  SHOWREEL_CYCLE_SECONDS,
  SHOWREEL_OPENING_PHASE_SECONDS,
  SHOWREEL_POSTER_PHASE_SECONDS,
} from "./motionTokens";
import type { ShowcaseEffectKey, ShowcaseModeKey } from "./types";

type Rgb = [number, number, number];

export type CinematicParticle = {
  baseX: number;
  baseY: number;
  xRange: number;
  yRange: number;
  size: number;
  speed: number;
  phase: number;
  tone: "primary" | "accent" | "soft";
};

export type CinematicPalette = {
  primary: Rgb;
  accent: Rgb;
  soft: Rgb;
  speed: number;
};

export type CinematicEffectProfile = {
  gateScale: number;
  starScale: number;
  ringScale: number;
  tunnelBoost: number;
  particleBoost: number;
  skylineAlpha: number;
};

export type CinematicFrameState = {
  beatAlpha: number;
  cameraSettle: number;
  chargeGlow: number;
  gateOpen: number;
  openingImpact: number;
  starDrive: number;
  storyIntensity: number;
  storyProgress: number;
  t: number;
  titleReveal: number;
};

export const cinematicPalettes: Record<ShowcaseModeKey, CinematicPalette> = {
  motion: { primary: [110, 231, 216], accent: [246, 193, 119], soft: [245, 242, 234], speed: 1 },
  interaction: { primary: [246, 193, 119], accent: [110, 231, 216], soft: [245, 242, 234], speed: 1.28 },
  performance: { primary: [167, 243, 208], accent: [110, 231, 216], soft: [245, 242, 234], speed: 0.72 },
};

export const cinematicEffectProfiles: Record<ShowcaseEffectKey, CinematicEffectProfile> = {
  portal: {
    gateScale: 1.1,
    starScale: 0.92,
    ringScale: 1.12,
    tunnelBoost: 1,
    particleBoost: 1,
    skylineAlpha: 1,
  },
  starfall: {
    gateScale: 0.82,
    starScale: 1.45,
    ringScale: 0.9,
    tunnelBoost: 1.42,
    particleBoost: 1.22,
    skylineAlpha: 0.84,
  },
  prism: {
    gateScale: 1,
    starScale: 1.08,
    ringScale: 1.38,
    tunnelBoost: 0.9,
    particleBoost: 1.08,
    skylineAlpha: 1.12,
  },
  storm: {
    gateScale: 0.92,
    starScale: 1.18,
    ringScale: 1.04,
    tunnelBoost: 1.12,
    particleBoost: 1.58,
    skylineAlpha: 0.88,
  },
  rift: {
    gateScale: 0.98,
    starScale: 0.86,
    ringScale: 1.24,
    tunnelBoost: 0.78,
    particleBoost: 0.92,
    skylineAlpha: 1.18,
  },
};

export function createCinematicParticles(): CinematicParticle[] {
  return Array.from({ length: 72 }, (_, index) => ({
    baseX: ((index * 53) % 100) / 100,
    baseY: ((index * 37) % 100) / 100,
    xRange: 22 + (index % 7) * 8,
    yRange: 18 + (index % 5) * 6,
    size: 1.2 + (index % 5) * 0.55,
    speed: 0.55 + (index % 6) * 0.08,
    phase: index * 0.72,
    tone: index % 5 === 0 ? "accent" : index % 3 === 0 ? "soft" : "primary",
  }));
}

export function color([r, g, b]: Rgb, alpha: number) {
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function wrap01(value: number) {
  return ((value % 1) + 1) % 1;
}

export function getCinematicFrameState(rawTime: number, prefersReducedMotion: boolean): CinematicFrameState {
  const time = rawTime / 1000;
  const sceneTime = prefersReducedMotion ? SHOWREEL_POSTER_PHASE_SECONDS : time + SHOWREEL_OPENING_PHASE_SECONDS;
  const storyProgress = (sceneTime % SHOWREEL_CYCLE_SECONDS) / SHOWREEL_CYCLE_SECONDS;
  const openingImpact = storyPulse(storyProgress, 0.04, 0.14, 0.25);
  const chargeGlow = storyPulse(storyProgress, 0, 0.1, 0.24) * (1 - storyBeat(storyProgress, 0.76, 0.94));
  const gateOpen = storyPulse(storyProgress, 0.08, 0.23, 0.42);
  const starDrive = storyPulse(storyProgress, 0.32, 0.52, 0.72);
  const titleReveal = storyPulse(storyProgress, 0.52, 0.66, 0.86);
  const cameraSettle = storyBeat(storyProgress, 0.68, 0.94);
  const beatAlpha = storyPulse(storyProgress, 0.16, 0.32, 0.52);
  const storyIntensity =
    0.14 + openingImpact * 0.34 + chargeGlow * 0.14 + gateOpen * 0.28 + starDrive * 0.34 + titleReveal * 0.2;

  return {
    beatAlpha,
    cameraSettle,
    chargeGlow,
    gateOpen,
    openingImpact,
    starDrive,
    storyIntensity,
    storyProgress,
    t: sceneTime,
    titleReveal,
  };
}

export function drawCartoonSkyline(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
  palette: CinematicPalette,
  alphaScale = 1
) {
  const baseY = height * 0.78;
  const drift = (t * 18 * palette.speed) % 96;

  ctx.save();
  ctx.globalAlpha = 0.34 * alphaScale;
  ctx.fillStyle = "rgba(7, 18, 16, 0.72)";
  for (let i = -1; i < 18; i += 1) {
    const blockWidth = 34 + ((i * 17) % 42);
    const blockHeight = 34 + ((i * 29) % 92);
    const x = i * 88 - drift;
    const y = baseY - blockHeight;
    roundedRect(ctx, x, y, blockWidth, blockHeight, 5);
    ctx.fill();

    ctx.fillStyle = color(i % 3 === 0 ? palette.accent : palette.primary, 0.36);
    for (let k = 0; k < 3; k += 1) {
      if ((i + k) % 2 === 0) {
        ctx.fillRect(x + 8 + k * 9, y + 10 + ((i + k) % 5) * 10, 3, 4);
      }
    }
    ctx.fillStyle = "rgba(7, 18, 16, 0.72)";
  }
  ctx.restore();
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothStep(value: number) {
  const clamped = clamp01(value);

  return clamped * clamped * (3 - 2 * clamped);
}

function storyBeat(progress: number, start: number, end: number) {
  return smoothStep((progress - start) / (end - start));
}

function storyPulse(progress: number, start: number, peak: number, end: number) {
  if (progress <= peak) {
    return storyBeat(progress, start, peak);
  }

  return 1 - storyBeat(progress, peak, end);
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
