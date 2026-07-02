import type { CSSProperties } from "react";

export const metricScales = ["0.76", "0.92", "0.58"] as const;

export const SHOWREEL_CYCLE_SECONDS = 9.8;
export const SHOWREEL_OPENING_PHASE_SECONDS = 1.32;
export const SHOWREEL_POSTER_PHASE_SECONDS = 5.9;

export const showreelTimingStyle = {
  "--showreel-cycle": `${SHOWREEL_CYCLE_SECONDS}s`,
} as CSSProperties;

export function showreelDelay(delay: string) {
  return `calc(${delay} + var(--showreel-start-offset))`;
}

export const fxParticles = [
  { left: "14%", top: "18%", x: "5.8rem", y: "2.4rem", size: "0.42rem", delay: "0s", tone: "primary" },
  { left: "34%", top: "26%", x: "7.4rem", y: "-1.2rem", size: "0.34rem", delay: "-0.7s", tone: "accent" },
  { left: "58%", top: "17%", x: "-3.8rem", y: "5.1rem", size: "0.36rem", delay: "-1.4s", tone: "primary" },
  { left: "78%", top: "44%", x: "-6.6rem", y: "-2.1rem", size: "0.48rem", delay: "-2.1s", tone: "white" },
  { left: "22%", top: "72%", x: "8.6rem", y: "-3.7rem", size: "0.3rem", delay: "-2.8s", tone: "primary" },
  { left: "48%", top: "68%", x: "4.2rem", y: "-5.8rem", size: "0.38rem", delay: "-3.5s", tone: "accent" },
] as const;

export const fxBeams = [
  { left: "-16%", top: "20%", rotate: "-8deg", delay: "0s" },
  { left: "18%", top: "54%", rotate: "-14deg", delay: "-1.2s" },
  { left: "42%", top: "34%", rotate: "11deg", delay: "-2.4s" },
] as const;

export const showreelImpactRays = [
  { rotate: "-18deg", delay: "2.55s" },
  { rotate: "4deg", delay: "2.78s" },
  { rotate: "23deg", delay: "3s" },
  { rotate: "-38deg", delay: "3.22s" },
] as const;

export const showreelLightGates = [
  { left: "6%", top: "16%", height: "24rem", rotate: "-18deg", delay: "1.1s" },
  { left: "24%", top: "9%", height: "31rem", rotate: "11deg", delay: "1.28s" },
  { left: "47%", top: "12%", height: "28rem", rotate: "-7deg", delay: "1.46s" },
  { left: "70%", top: "7%", height: "33rem", rotate: "14deg", delay: "1.62s" },
  { left: "86%", top: "21%", height: "22rem", rotate: "-12deg", delay: "1.8s" },
] as const;

export const showreelStarStreaks = [
  { left: "8%", top: "18%", width: "6.8rem", angle: "-18deg", delay: "3.15s" },
  { left: "22%", top: "27%", width: "4.8rem", angle: "9deg", delay: "3.32s" },
  { left: "38%", top: "16%", width: "7.4rem", angle: "-7deg", delay: "3.48s" },
  { left: "58%", top: "24%", width: "5.6rem", angle: "15deg", delay: "3.64s" },
  { left: "76%", top: "18%", width: "8rem", angle: "-12deg", delay: "3.82s" },
  { left: "14%", top: "48%", width: "5.2rem", angle: "18deg", delay: "4.02s" },
  { left: "33%", top: "58%", width: "8.6rem", angle: "-10deg", delay: "4.18s" },
  { left: "52%", top: "52%", width: "4.9rem", angle: "7deg", delay: "4.36s" },
  { left: "69%", top: "66%", width: "6.2rem", angle: "-16deg", delay: "4.54s" },
  { left: "84%", top: "48%", width: "5.7rem", angle: "11deg", delay: "4.72s" },
  { left: "28%", top: "74%", width: "6.6rem", angle: "14deg", delay: "4.9s" },
  { left: "61%", top: "78%", width: "7.8rem", angle: "-8deg", delay: "5.08s" },
] as const;

export const showreelFocusMarks = [
  { left: "34%", top: "25%", rotate: "-12deg", delay: "2.05s" },
  { left: "64%", top: "24%", rotate: "11deg", delay: "2.2s" },
  { left: "31%", top: "57%", rotate: "9deg", delay: "2.35s" },
  { left: "68%", top: "58%", rotate: "-10deg", delay: "2.5s" },
] as const;
