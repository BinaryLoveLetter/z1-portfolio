"use client";

import { useEffect, useRef } from "react";
import { SHOWREEL_CYCLE_SECONDS } from "./motionTokens";
import type { ShowcaseEffectKey, ShowcaseLetterStageKey } from "./types";

type BinaryParticle = {
  baseX: number;
  baseY: number;
  driftX: number;
  driftY: number;
  phase: number;
  speed: number;
  size: number;
  titleX: number;
  titleY: number;
  bit: "0" | "1";
  tone: "primary" | "soft" | "rose";
};

const SCENE_PROFILE: Record<
  ShowcaseEffectKey,
  {
    binaryBoost: number;
    letterBoost: number;
    pulseBoost: number;
    returnBoost: number;
  }
> = {
  portal: { binaryBoost: 1.05, letterBoost: 1.16, pulseBoost: 0.9, returnBoost: 0.92 },
  starfall: { binaryBoost: 1.46, letterBoost: 0.98, pulseBoost: 0.9, returnBoost: 0.96 },
  prism: { binaryBoost: 1.04, letterBoost: 1.38, pulseBoost: 0.96, returnBoost: 0.94 },
  storm: { binaryBoost: 1.18, letterBoost: 1.05, pulseBoost: 1.46, returnBoost: 0.98 },
  rift: { binaryBoost: 1.08, letterBoost: 0.95, pulseBoost: 0.94, returnBoost: 1.42 },
};

const palette = {
  primary: [110, 231, 216],
  soft: [245, 242, 234],
  rose: [253, 186, 198],
} as const;

const ENTRY_BURST_MS = 1650;

const LETTER_STAGE_PROFILE: Record<
  ShowcaseLetterStageKey,
  {
    charge: number;
    gather: number;
    decode: number;
    write: number;
    send: number;
  }
> = {
  write: { charge: 1.08, gather: 0.92, decode: 1.14, write: 1.3, send: 0.84 },
  encrypt: { charge: 1.16, gather: 1.36, decode: 1.28, write: 0.94, send: 0.9 },
  send: { charge: 0.98, gather: 1.08, decode: 0.94, write: 1.08, send: 1.58 },
};

function rgba(tone: keyof typeof palette, alpha: number) {
  const [r, g, b] = palette[tone];

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));

  return x * x * (3 - 2 * x);
}

function createBinaryParticles() {
  const particles: BinaryParticle[] = [];

  for (let index = 0; index < 168; index += 1) {
    const row = Math.floor(index / 18);
    const col = index % 18;
    const seed = (index + 1) * 12.9898;
    const jitterX = Math.sin(seed) * 0.04;
    const jitterY = Math.cos(seed * 1.37) * 0.05;
    const titleCol = (index * 7) % 46;
    const titleRow = (index * 11) % 5;

    particles.push({
      baseX: (col + 0.35 + (row % 2) * 0.32) / 18 + jitterX,
      baseY: (row + 0.55) / 10 + jitterY,
      driftX: Math.sin(seed * 0.73) * 88,
      driftY: Math.cos(seed * 0.91) * 62,
      phase: Math.abs(Math.sin(seed * 0.41)) * Math.PI * 2,
      speed: 0.62 + Math.abs(Math.cos(seed)) * 1.18,
      size: 10 + (index % 5) * 2.2,
      titleX: 0.11 + titleCol * 0.014,
      titleY: 0.7 + titleRow * 0.035,
      bit: index % 3 === 0 ? "1" : "0",
      tone: index % 7 === 0 ? "rose" : index % 4 === 0 ? "soft" : "primary",
    });
  }

  return particles;
}

export function ShowcaseBinaryCanvas({
  scene,
  letterStage,
  messageBits,
  prefersReducedMotion,
  isActive,
}: {
  scene: ShowcaseEffectKey;
  letterStage: ShowcaseLetterStageKey;
  messageBits: string;
  prefersReducedMotion: boolean;
  isActive: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const startTime = performance.now();
    const particles = createBinaryParticles();
    const profile = SCENE_PROFILE[scene];
    const stageProfile = LETTER_STAGE_PROFILE[letterStage];
    const normalizedBits = messageBits.replace(/[^01]/g, "") || "010000100110100101101110011000010111001001111001";
    const cycleMs = SHOWREEL_CYCLE_SECONDS * 1000;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (rawTime: number) => {
      const posterTime = SHOWREEL_CYCLE_SECONDS * 0.52 * 1000;
      const elapsed = Math.max(0, rawTime - startTime);
      const time = prefersReducedMotion ? posterTime : elapsed;
      const phase = (time % cycleMs) / cycleMs;
      const entryPhase = prefersReducedMotion ? 1 : Math.min(1, elapsed / ENTRY_BURST_MS);
      const entryIgnition =
        smoothstep(0, 0.18, entryPhase) * (1 - smoothstep(0.72, 1, entryPhase));
      const entryGate =
        smoothstep(0.1, 0.44, entryPhase) * (1 - smoothstep(0.82, 1, entryPhase));
      const entryFlash =
        smoothstep(0.04, 0.22, entryPhase) * (1 - smoothstep(0.46, 0.82, entryPhase));
      const t = time / 1000;
      const charge = Math.max(
        smoothstep(0, 0.12, phase) * (1 - smoothstep(0.9, 1, phase)) * stageProfile.charge,
        entryIgnition * 1.18
      );
      const gather = Math.max(
        smoothstep(0.08, 0.25, phase) * (1 - smoothstep(0.82, 0.96, phase)) * stageProfile.gather,
        entryGate * 0.88
      );
      const letter = smoothstep(0.22, 0.48, phase) * (1 - smoothstep(0.78, 0.95, phase));
      const pulse = smoothstep(0.52, 0.68, phase) * (1 - smoothstep(0.76, 0.92, phase));
      const decode = smoothstep(0.34, 0.56, phase) * (1 - smoothstep(0.74, 0.92, phase)) * stageProfile.decode;
      const write = smoothstep(0.56, 0.74, phase) * (1 - smoothstep(0.84, 0.98, phase)) * stageProfile.write;
      const returning = smoothstep(0.74, 0.94, phase) * stageProfile.send;
      const cx = width * 0.5;
      const cy = height * 0.45;

      ctx.clearRect(0, 0, width, height);

      const backdrop = ctx.createLinearGradient(0, 0, 0, height);
      backdrop.addColorStop(0, "rgba(2, 5, 5, 0.18)");
      backdrop.addColorStop(0.48, `rgba(12, 24, 24, ${0.16 + gather * 0.1 + letter * 0.08})`);
      backdrop.addColorStop(1, "rgba(2, 4, 4, 0.58)");
      ctx.fillStyle = backdrop;
      ctx.fillRect(0, 0, width, height);

      if (entryIgnition > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";

        const gateWidth = width * (0.018 + entryGate * 0.18);
        const gateGradient = ctx.createLinearGradient(cx - gateWidth, 0, cx + gateWidth, 0);
        gateGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
        gateGradient.addColorStop(0.35, rgba("primary", 0.1 + entryIgnition * 0.36));
        gateGradient.addColorStop(0.5, rgba("soft", 0.18 + entryFlash * 0.5));
        gateGradient.addColorStop(0.65, rgba("rose", 0.1 + entryIgnition * 0.34));
        gateGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gateGradient;
        ctx.shadowColor = rgba("soft", 0.18 + entryFlash * 0.42);
        ctx.shadowBlur = 24 + entryFlash * 46;
        ctx.fillRect(cx - gateWidth, 0, gateWidth * 2, height);

        const shockRadius = Math.min(width, height) * (0.08 + entryPhase * 0.56);
        ctx.strokeStyle = rgba("soft", (0.42 + entryFlash * 0.32) * (1 - entryPhase));
        ctx.lineWidth = 1.2 + entryFlash * 3.4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, shockRadius * 1.28, shockRadius * 0.72, -0.08, 0, Math.PI * 2);
        ctx.stroke();

        ctx.translate(cx, cy);
        for (let rayIndex = 0; rayIndex < 8; rayIndex += 1) {
          const rayAngle = -0.42 + rayIndex * 0.12 + Math.sin(t * 1.4 + rayIndex) * 0.025;
          const rayLength = width * (0.32 + entryGate * 0.54);

          ctx.save();
          ctx.rotate(rayAngle);
          const rayGradient = ctx.createLinearGradient(-rayLength, 0, rayLength, 0);
          rayGradient.addColorStop(0, "rgba(0,0,0,0)");
          rayGradient.addColorStop(0.5, rgba(rayIndex % 3 === 0 ? "rose" : "primary", 0.08 + entryFlash * 0.28));
          rayGradient.addColorStop(1, "rgba(0,0,0,0)");
          ctx.strokeStyle = rayGradient;
          ctx.lineWidth = 1 + entryFlash * 1.4;
          ctx.beginPath();
          ctx.moveTo(-rayLength, 0);
          ctx.lineTo(rayLength, 0);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.min(width, height) * 0.56);
      halo.addColorStop(0, rgba("soft", 0.12 + letter * 0.16 + pulse * 0.1 + entryFlash * 0.24));
      halo.addColorStop(0.28, rgba("rose", 0.08 + letter * 0.12 + pulse * 0.16 + entryIgnition * 0.2));
      halo.addColorStop(0.54, rgba("primary", 0.1 + gather * 0.16 + entryGate * 0.14));
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.ellipse(cx, cy, width * 0.48, height * 0.36, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let ringIndex = 0; ringIndex < 3; ringIndex += 1) {
        const ringPhase = (phase * 2.6 + ringIndex * 0.24) % 1;
        const ringEase = smoothstep(0.04, 0.26, ringPhase) * (1 - smoothstep(0.42, 0.68, ringPhase));
        const radius = Math.min(width, height) * (0.08 + ringPhase * 0.24);
        ctx.strokeStyle = rgba(ringIndex === 1 ? "rose" : "primary", (0.08 + charge * 0.28 + pulse * 0.16) * ringEase);
        ctx.lineWidth = 1 + ringEase * 1.6;
        ctx.shadowColor = rgba("rose", 0.18 + ringEase * 0.22);
        ctx.shadowBlur = 14 + ringEase * 24;
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius * 1.24, radius * 0.78, -0.08, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.font = "12px Consolas, 'SFMono-Regular', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let particleIndex = 0; particleIndex < particles.length; particleIndex += 1) {
        const particle = particles[particleIndex];
        const collect = Math.min(1, Math.max(gather * profile.binaryBoost, entryGate * 0.9));
        const decodePull = Math.min(1, decode * profile.letterBoost * (particle.tone === "rose" ? 0.72 : 1));
        const returnDrift = returning * profile.returnBoost;
        const baseX = particle.baseX * width;
        const baseY = particle.baseY * height;
        const orbit = Math.sin(t * particle.speed + particle.phase);
        const sealX = cx + Math.cos(particle.phase) * width * (0.05 + returnDrift * 0.26);
        const sealY = cy + Math.sin(particle.phase * 1.3) * height * (0.055 + returnDrift * 0.2);
        const titleX = particle.titleX * width + Math.sin(particle.phase * 0.7) * width * 0.018;
        const titleY = particle.titleY * height + Math.cos(particle.phase * 0.9) * height * 0.01;
        const preDecodeX = baseX * (1 - collect) + sealX * collect;
        const preDecodeY = baseY * (1 - collect) + sealY * collect;
        const x =
          preDecodeX * (1 - decodePull) +
          titleX * decodePull +
          Math.sin(t * 0.9 + particle.phase) * particle.driftX * (0.1 + returnDrift * 0.3) * (1 - decodePull * 0.78);
        const y =
          preDecodeY * (1 - decodePull) +
          titleY * decodePull +
          Math.cos(t * 0.76 + particle.phase) * particle.driftY * (0.1 + returnDrift * 0.28) * (1 - decodePull * 0.78);
        const alpha =
          (0.1 +
            Math.abs(orbit) * 0.34 +
            charge * 0.14 +
            collect * 0.22 +
            decodePull * 0.24 +
            returnDrift * 0.28 +
            entryFlash * 0.2) *
          (particle.tone === "primary" ? profile.binaryBoost : 1);
        const size =
          particle.size *
          (0.84 + collect * 0.32 + decodePull * 0.18 + pulse * profile.pulseBoost * 0.24 + entryFlash * 0.2);

        ctx.font = `${size}px Consolas, 'SFMono-Regular', monospace`;
        ctx.fillStyle = rgba(particle.tone, Math.min(0.92, alpha));
        ctx.shadowColor = rgba(particle.tone, Math.min(0.5, alpha * 0.7));
        ctx.shadowBlur = 5 + collect * 18 + pulse * 14;
        const bit = normalizedBits[(particleIndex + Math.floor(t * 10)) % normalizedBits.length] ?? particle.bit;

        ctx.fillText(bit, x, y);
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.font = `${Math.max(10, Math.min(16, width * 0.012))}px Consolas, 'SFMono-Regular', monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let index = 0; index < 52; index += 1) {
        const railPhase = (index / 52 + phase * 0.48) % 1;
        const x = width * (0.12 + railPhase * 0.68);
        const y =
          height * (0.71 + Math.sin(railPhase * Math.PI * 2.4 + t * 0.72) * 0.028) -
          write * height * 0.035;
        const alpha = (0.05 + decode * 0.42 + write * 0.26) * (1 - Math.abs(railPhase - 0.5) * 0.46);
        ctx.fillStyle = rgba(index % 5 === 0 ? "rose" : "primary", Math.min(0.76, alpha));
        ctx.shadowColor = rgba(index % 5 === 0 ? "rose" : "primary", alpha * 0.8);
        ctx.shadowBlur = 8 + decode * 18;
        ctx.fillText(normalizedBits[(index * 3 + Math.floor(t * 8)) % normalizedBits.length] ?? "0", x, y);
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const letterGlow = letter * profile.letterBoost;
      const lineGradient = ctx.createLinearGradient(width * 0.18, cy, width * 0.82, cy);
      lineGradient.addColorStop(0, "rgba(0,0,0,0)");
      lineGradient.addColorStop(0.34, rgba("primary", 0.12 + letterGlow * 0.24));
      lineGradient.addColorStop(0.5, rgba("soft", 0.16 + letterGlow * 0.34 + pulse * 0.18));
      lineGradient.addColorStop(0.66, rgba("rose", 0.08 + pulse * 0.28));
      lineGradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.strokeStyle = lineGradient;
      ctx.lineWidth = 1 + letterGlow * 1.4 + write * 1.2;
      ctx.shadowColor = rgba("primary", 0.2 + letterGlow * 0.36 + write * 0.18);
      ctx.shadowBlur = 20 + letterGlow * 28 + write * 20;
      ctx.beginPath();
      ctx.moveTo(width * 0.18, cy + height * 0.18);
      ctx.bezierCurveTo(width * 0.32, cy + height * 0.04, width * 0.6, cy + height * 0.3, width * 0.82, cy + height * 0.12);
      ctx.stroke();
      ctx.restore();

      if (isActive && !prefersReducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            resize();
            draw(performance.now());
          });

    resizeObserver?.observe(canvas);
    draw(0);
    window.addEventListener("resize", resize);
    if (isActive && !prefersReducedMotion) {
      frameId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      resizeObserver?.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [isActive, letterStage, messageBits, prefersReducedMotion, scene]);

  return <canvas ref={canvasRef} className="showcase-binary-canvas" aria-hidden="true" />;
}
