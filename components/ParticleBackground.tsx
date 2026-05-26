"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  gridX: number;
  gridY: number;
}

const CONNECTION_DISTANCE = 120;
const MOBILE_BREAKPOINT = 768;
const MOBILE_PARTICLE_COUNT = 30;
const DESKTOP_PARTICLE_COUNT = 80;
const MAX_PARTICLE_AREA = 20000;
const MAX_LINES_PER_FRAME = 50;
const MAX_TOTAL_LINES = 200;
const PRIMARY_COLOR = "34, 211, 238";
const GRID_SIZE = CONNECTION_DISTANCE;

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();
  const gridRef = useRef<Map<string, number[]>>(new Map());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < MOBILE_BREAKPOINT;
    const maxParticles = isMobile
      ? MOBILE_PARTICLE_COUNT
      : Math.min(DESKTOP_PARTICLE_COUNT, Math.floor((window.innerWidth * window.innerHeight) / MAX_PARTICLE_AREA));

    let logicalWidth = window.innerWidth;
    let logicalHeight = window.innerHeight;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      logicalWidth = window.innerWidth;
      logicalHeight = window.innerHeight;
      canvas.width = logicalWidth * dpr;
      canvas.height = logicalHeight * dpr;
      canvas.style.width = `${logicalWidth}px`;
      canvas.style.height = `${logicalHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getGridKey = (x: number, y: number) =>
      `${Math.floor(x / GRID_SIZE)},${Math.floor(y / GRID_SIZE)}`;

    const buildGrid = (particles: Particle[]) => {
      const grid = new Map<string, number[]>();
      particles.forEach((p, i) => {
        const key = getGridKey(p.x, p.y);
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key)!.push(i);
      });
      gridRef.current = grid;
    };

    const getNeighborIndices = (particle: Particle): number[] => {
      const gx = Math.floor(particle.x / GRID_SIZE);
      const gy = Math.floor(particle.y / GRID_SIZE);
      const neighbors: number[] = [];

      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const key = `${gx + dx},${gy + dy}`;
          const cell = gridRef.current.get(key);
          if (cell) neighbors.push(...cell);
        }
      }

      return neighbors;
    };

    const createParticles = () => {
      const particles: Particle[] = [];

      for (let i = 0; i < maxParticles; i++) {
        const x = Math.random() * logicalWidth;
        const y = Math.random() * logicalHeight;
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          gridX: 0,
          gridY: 0,
        });
      }

      particlesRef.current = particles;
      buildGrid(particles);
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      const particles = particlesRef.current;

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > logicalWidth) {
          particle.vx = -particle.vx;
        }
        if (particle.y < 0 || particle.y > logicalHeight) {
          particle.vy = -particle.vy;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${PRIMARY_COLOR}, ${particle.opacity})`;
        ctx.fill();
      });

      buildGrid(particles);

      let lineCount = 0;
      const maxLines = isMobile ? MAX_LINES_PER_FRAME : MAX_TOTAL_LINES;

      for (let i = 0; i < particles.length; i++) {
        if (lineCount >= maxLines) break;

        const particle = particles[i];
        const neighbors = getNeighborIndices(particle);

        for (const j of neighbors) {
          if (j <= i) continue;

          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < CONNECTION_DISTANCE * CONNECTION_DISTANCE) {
            const distance = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${PRIMARY_COLOR}, ${0.15 * (1 - distance / CONNECTION_DISTANCE)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            lineCount++;
            if (lineCount >= maxLines) break;
          }
        }
      }

      animationRef.current = requestAnimationFrame(drawParticles);
    };

    resizeCanvas();
    createParticles();
    drawParticles();

    const handleResize = () => {
      resizeCanvas();
      createParticles();
    };

    let isPageVisible = true;

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;

      if (isPageVisible) {
        if (!animationRef.current) {
          drawParticles();
        }
      } else {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
          animationRef.current = undefined;
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}
