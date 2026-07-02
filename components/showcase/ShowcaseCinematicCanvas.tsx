"use client";

import { useEffect, useRef } from "react";
import {
  cinematicEffectProfiles,
  cinematicPalettes,
  color,
  createCinematicParticles,
  drawCartoonSkyline,
  getCinematicFrameState,
  wrap01,
} from "./showcaseCinematicFrame";
import type { ShowcaseEffectKey, ShowcaseModeKey } from "./types";

export function ShowcaseCinematicCanvas({
  mode,
  effect,
  prefersReducedMotion,
  isActive,
}: {
  mode: ShowcaseModeKey;
  effect: ShowcaseEffectKey;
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
    const palette = cinematicPalettes[mode];
    const effectProfile = cinematicEffectProfiles[effect];
    const particles = createCinematicParticles();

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
      const {
        beatAlpha,
        cameraSettle,
        chargeGlow,
        gateOpen,
        openingImpact,
        starDrive,
        storyIntensity,
        storyProgress,
        t,
        titleReveal,
      } = getCinematicFrameState(rawTime, prefersReducedMotion);
      const gateEnergy = Math.min(1.4, gateOpen * effectProfile.gateScale);
      const starEnergy = Math.min(1.55, starDrive * effectProfile.starScale);
      const storyEnergy = Math.min(1.5, storyIntensity * (0.96 + effectProfile.gateScale * 0.08 + effectProfile.starScale * 0.06));
      const titleEnergy = Math.min(1.25, titleReveal * (0.96 + effectProfile.ringScale * 0.08));

      ctx.clearRect(0, 0, width, height);

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, `rgba(4, 9, 8, ${0.04 + (gateEnergy + openingImpact) * 0.04})`);
      gradient.addColorStop(0.52, `rgba(8, 26, 23, ${0.08 + storyEnergy * 0.12})`);
      gradient.addColorStop(1, `rgba(2, 6, 5, ${0.42 + cameraSettle * 0.12})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.globalAlpha = 0.18 + storyEnergy * 0.6;
      ctx.strokeStyle = color(palette.primary, 0.08 + storyEnergy * 0.12);
      ctx.lineWidth = 1;
      const gridOffset = (t * (10 + starEnergy * 28) * palette.speed) % 44;
      for (let x = -44 + gridOffset; x < width + 44; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 0.22, height);
        ctx.stroke();
      }
      for (let y = -44 + gridOffset; y < height + 44; y += 44) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y - width * 0.1);
        ctx.stroke();
      }
      ctx.restore();

      drawCartoonSkyline(ctx, width, height, t, palette, effectProfile.skylineAlpha);

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const railCount = prefersReducedMotion ? 3 : Math.round(5 * effectProfile.tunnelBoost);
      for (let i = 0; i < railCount; i += 1) {
        const progress = wrap01(t * (0.08 + starEnergy * 0.26) * palette.speed + i / railCount);
        const x = -width * 0.28 + progress * width * 1.58;
        const y = height * (0.22 + (i % 4) * 0.14) + Math.sin(t + i) * 10;
        const railAlpha = (0.18 + Math.sin(progress * Math.PI) * 0.54) * (0.28 + starEnergy * 0.82);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((-10 + (i % 3) * 8) * (Math.PI / 180));
        const railGradient = ctx.createLinearGradient(-120, 0, 180, 0);
        railGradient.addColorStop(0, "rgba(0,0,0,0)");
        railGradient.addColorStop(0.5, color(i % 2 === 0 ? palette.primary : palette.accent, railAlpha));
        railGradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = railGradient;
        ctx.lineWidth = (i % 2 === 0 ? 1.4 : 0.9) + starDrive * 0.55;
        ctx.beginPath();
        ctx.moveTo(-140, 0);
        ctx.bezierCurveTo(-40, Math.sin(t + i) * 16, 68, Math.cos(t * 0.8 + i) * 18, 220, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const particle of particles) {
        const tone = particle.tone === "accent" ? palette.accent : particle.tone === "soft" ? palette.soft : palette.primary;
        const particleBoost = (0.22 + chargeGlow * 0.18 + starEnergy * 0.7 + titleEnergy * 0.24) * effectProfile.particleBoost;
        const px =
          particle.baseX * width +
          Math.sin(t * particle.speed * palette.speed + particle.phase) * particle.xRange * (0.75 + starDrive * 0.5);
        const py =
          particle.baseY * height +
          Math.cos(t * particle.speed * palette.speed + particle.phase * 0.7) * particle.yRange * (0.75 + starDrive * 0.42);
        const alpha = (0.12 + Math.max(0, Math.sin(t * particle.speed + particle.phase)) * 0.52) * particleBoost;

        ctx.fillStyle = color(tone, alpha);
        ctx.shadowColor = color(tone, 0.34);
        ctx.shadowBlur = 8 + storyEnergy * 28;
        ctx.beginPath();
        ctx.arc(px, py, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const pulse = 0.62 + gateEnergy * 0.32 + Math.sin(t * 1.4 * palette.speed) * 0.08;
      ctx.strokeStyle = color(palette.primary, 0.08 + gateEnergy * 0.28 + titleEnergy * 0.1);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(width * 0.5, height * 0.58, width * 0.24 * pulse, height * 0.2 * pulse, -0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = color(palette.accent, 0.06 + gateEnergy * 0.22 + starEnergy * 0.08);
      ctx.beginPath();
      ctx.ellipse(width * 0.52, height * 0.6, width * 0.34 * pulse, height * 0.27 * pulse, 0.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const cx = width * 0.5;
      const cy = height * 0.42;
      const baseRadius = Math.min(width, height) * 0.27 * effectProfile.ringScale;
      const beatProgress = storyProgress;
      if (beatAlpha > 0) {
        const beatGradient = ctx.createRadialGradient(cx, cy, baseRadius * 0.12, cx, cy, baseRadius * (1.65 + beatProgress));

        beatGradient.addColorStop(0, color(palette.soft, beatAlpha * 0.18));
        beatGradient.addColorStop(0.36, color(palette.accent, beatAlpha * 0.16));
        beatGradient.addColorStop(0.7, color(palette.primary, beatAlpha * 0.1));
        beatGradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = beatGradient;
        ctx.beginPath();
        ctx.ellipse(cx, cy, baseRadius * 2.2, baseRadius * 1.36, -0.08, 0, Math.PI * 2);
        ctx.fill();
      }

      const tunnelCount = prefersReducedMotion ? 8 : Math.round(26 * effectProfile.tunnelBoost);

      for (let i = 0; i < tunnelCount; i += 1) {
        const lane = (i / tunnelCount) * Math.PI * 2;
        const progress = wrap01(t * (0.12 + starEnergy * 0.38 + (i % 6) * 0.022) * palette.speed + i / tunnelCount);
        const angle = lane + Math.sin(t * 0.2 + i) * 0.12;
        const inner = baseRadius * (0.1 + progress * 0.44);
        const outer = baseRadius * (0.62 + progress * 1.58);
        const alpha = Math.sin(progress * Math.PI) * (0.08 + starEnergy * 0.52 + gateEnergy * 0.16);
        const x1 = cx + Math.cos(angle) * inner;
        const y1 = cy + Math.sin(angle) * inner * 0.72;
        const x2 = cx + Math.cos(angle) * outer;
        const y2 = cy + Math.sin(angle) * outer * 0.72;
        const laneGradient = ctx.createLinearGradient(x1, y1, x2, y2);

        laneGradient.addColorStop(0, "rgba(0,0,0,0)");
        laneGradient.addColorStop(0.62, color(i % 3 === 0 ? palette.accent : palette.primary, alpha));
        laneGradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = laneGradient;
        ctx.lineWidth = 0.65 + (i % 4) * 0.22;
        ctx.shadowColor = color(i % 3 === 0 ? palette.accent : palette.primary, alpha * 0.8);
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      const arcCount = prefersReducedMotion ? 2 : 7;
      for (let i = 0; i < arcCount; i += 1) {
        const startAngle = -1.42 + i * 0.36 + Math.sin(t * 0.58 + i) * 0.08;
        const sweep = 0.24 + (i % 4) * 0.045;
        const segmentCount = 8;
        const tone = i % 2 === 0 ? palette.accent : palette.primary;

        ctx.strokeStyle = color(tone, (0.16 + (i % 3) * 0.04) * (0.4 + gateEnergy * 0.9 + titleEnergy * 0.42));
        ctx.lineWidth = 1.15 + (i % 3) * 0.55;
        ctx.shadowColor = color(tone, 0.18 + storyIntensity * 0.62);
        ctx.shadowBlur = 12 + storyEnergy * 34 + (i % 2) * 5;
        ctx.beginPath();

        for (let point = 0; point <= segmentCount; point += 1) {
          const pointProgress = point / segmentCount;
          const angle = startAngle + sweep * pointProgress;
          const jitter = Math.sin(t * 4.2 + i * 1.7 + point * 2.4) * baseRadius * 0.035;
          const radius = baseRadius * (0.92 + (i % 3) * 0.12 + Math.sin(t * 0.7 + point + i) * 0.035) + jitter;
          const x = cx + Math.cos(angle) * radius * 1.38;
          const y = cy + Math.sin(angle) * radius * 0.82;

          if (point === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      const ringCount = prefersReducedMotion ? 3 : 7;

      for (let i = 0; i < ringCount; i += 1) {
        const radius = baseRadius * (0.72 + i * 0.055 + Math.sin(t * 0.9 + i) * 0.018);
        const start = t * (0.46 + i * 0.025) * palette.speed + i * 0.68;
        const length = Math.PI * (0.18 + (i % 3) * 0.055);
        const tone = i % 2 === 0 ? palette.accent : palette.primary;

        ctx.strokeStyle = color(tone, (0.08 + (i % 4) * 0.03) * (0.45 + gateEnergy * 0.92 + cameraSettle * 0.25));
        ctx.lineWidth = 1.2 + (i % 3) * 0.85;
        ctx.shadowColor = color(tone, 0.38);
        ctx.shadowBlur = 20 + (i % 3) * 9;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, start, start + length);
        ctx.stroke();
      }

      const shockCount = prefersReducedMotion ? 1 : 3;
      for (let i = 0; i < shockCount; i += 1) {
        const progress = wrap01((storyProgress - 0.24) / 0.46 + i / shockCount);
        const radius = baseRadius * (0.52 + progress * 1.42);
        ctx.strokeStyle = color(i % 2 === 0 ? palette.primary : palette.accent, (1 - progress) * (gateEnergy * 0.24 + starEnergy * 0.12));
        ctx.lineWidth = 1 + progress * 2;
        ctx.shadowColor = color(palette.primary, (1 - progress) * 0.28);
        ctx.shadowBlur = 26;
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius * 1.36, radius * 0.86, -0.06, 0, Math.PI * 2);
        ctx.stroke();
      }

      const bladeCount = prefersReducedMotion ? 4 : 12;
      for (let i = 0; i < bladeCount; i += 1) {
        const progress = wrap01((storyProgress - 0.32) / 0.42 + i / bladeCount * 0.55);
        const angle = -0.92 + (i / Math.max(1, bladeCount - 1)) * 1.84 + Math.sin(t * 0.45 + i) * 0.06;
        const inner = baseRadius * (0.24 + progress * 0.72);
        const outer = baseRadius * (0.82 + progress * 1.08);
        const alpha = Math.sin(progress * Math.PI) * (0.1 + starEnergy * 0.62);
        const x1 = cx + Math.cos(angle) * inner;
        const y1 = cy + Math.sin(angle) * inner * 0.68;
        const x2 = cx + Math.cos(angle) * outer;
        const y2 = cy + Math.sin(angle) * outer * 0.68;
        const bladeGradient = ctx.createLinearGradient(x1, y1, x2, y2);

        bladeGradient.addColorStop(0, "rgba(0,0,0,0)");
        bladeGradient.addColorStop(0.5, color(i % 2 === 0 ? palette.primary : palette.accent, alpha));
        bladeGradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = bladeGradient;
        ctx.lineWidth = 0.8 + (i % 4) * 0.45;
        ctx.shadowColor = color(i % 2 === 0 ? palette.primary : palette.accent, alpha * 0.75);
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      const ribbonCount = prefersReducedMotion ? 2 : 4;
      for (let i = 0; i < ribbonCount; i += 1) {
        const phase = t * (0.22 + gateEnergy * 0.28 + i * 0.04) * palette.speed + i * 0.9;
        const drift = Math.sin(phase) * baseRadius * 0.34;
        const yDrift = Math.cos(phase * 0.7) * baseRadius * 0.16;
        const tone = i % 2 === 0 ? palette.primary : palette.accent;
        const ribbonGradient = ctx.createLinearGradient(cx - baseRadius * 1.8, cy, cx + baseRadius * 1.8, cy);

        ribbonGradient.addColorStop(0, "rgba(0,0,0,0)");
        ribbonGradient.addColorStop(0.42, color(tone, (0.08 + (i % 3) * 0.04) * (0.5 + gateEnergy * 0.92 + starEnergy * 0.3)));
        ribbonGradient.addColorStop(0.58, color(palette.soft, (0.08 + titleEnergy * 0.2)));
        ribbonGradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = ribbonGradient;
        ctx.lineWidth = 1.1 + (i % 3) * 0.7;
        ctx.shadowColor = color(tone, 0.36);
        ctx.shadowBlur = 24;
        ctx.beginPath();
        ctx.moveTo(cx - baseRadius * 1.8, cy + yDrift + i * 12 - 32);
        ctx.bezierCurveTo(
          cx - baseRadius * 0.88,
          cy - baseRadius * 0.42 + drift,
          cx + baseRadius * 0.7,
          cy + baseRadius * 0.5 - drift,
          cx + baseRadius * 1.75,
          cy + yDrift - i * 9 + 28
        );
        ctx.stroke();
      }

      ctx.restore();

      if (isActive && !prefersReducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    if (isActive && !prefersReducedMotion) {
      frameId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [effect, isActive, mode, prefersReducedMotion]);

  return <canvas ref={canvasRef} className="showcase-cinematic-canvas" aria-hidden="true" />;
}
