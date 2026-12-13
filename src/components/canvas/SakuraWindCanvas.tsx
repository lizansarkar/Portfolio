"use client";

import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  swayPhase: number;
  swaySpeed: number;
  layer: 0 | 1; // 0 = soft background depth, 1 = crisp foreground depth
  opacity: number;
  fill: string;
  stroke: string;
}

const PETAL_PALETTE = [
  { fill: "#FCE7F3", stroke: "#F9A8D4" },
  { fill: "#FFF1F5", stroke: "#FBCFE8" },
  { fill: "#FBCFE8", stroke: "#F472B6" },
  { fill: "#FFE4EC", stroke: "#F9A8D4" },
];

/**
 * Full-screen HTML5 2D canvas rendering two depth layers of drifting sakura petals
 * with smooth radial mouse-repulsion wind physics.
 */
export default function SakuraWindCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastX: -9999,
      lastY: -9999,
      active: false,
    };

    const createPetal = (spawnAtTop: boolean): Petal => {
      const layer: 0 | 1 = Math.random() < 0.42 ? 0 : 1;
      const palette =
        PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];
      const baseSize =
        layer === 0 ? 5.5 + Math.random() * 4 : 8 + Math.random() * 5.5;

      return {
        x: Math.random() * (width + 120) - 60,
        y: spawnAtTop
          ? -20 - Math.random() * 100
          : Math.random() * (height + 40) - 20,
        vx: -0.25 - Math.random() * 0.45,
        vy: layer === 0 ? 0.42 + Math.random() * 0.45 : 0.65 + Math.random() * 0.65,
        size: baseSize,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.018,
        layer,
        opacity:
          layer === 0
            ? 0.42 + Math.random() * 0.22
            : 0.68 + Math.random() * 0.24,
        fill: palette.fill,
        stroke: palette.stroke,
      };
    };

    let petals: Petal[] = [];

    const syncCanvasDimensions = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 15 : 42;
      if (petals.length !== targetCount) {
        petals = Array.from({ length: targetCount }, () => createPetal(false));
      }
    };

    syncCanvasDimensions();

    const drawPetalShape = (p: Petal) => {
      const s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      if (p.layer === 0) {
        ctx.filter = "blur(0.75px)";
      }

      // Organic curved cherry blossom petal with subtle notch at tip
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.9);
      ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.95, s * 0.45, 0, s * 0.95);
      ctx.bezierCurveTo(-s * 0.95, s * 0.45, -s * 0.85, -s * 0.65, 0, -s * 0.9);
      ctx.closePath();

      ctx.fillStyle = p.fill;
      ctx.fill();
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = p.stroke;
      ctx.stroke();

      ctx.restore();
    };

    let animationFrameId = 0;
    let isPaused = document.hidden;

    const tick = () => {
      if (isPaused) return;

      ctx.clearRect(0, 0, width, height);

      // Decay cursor velocity gently each frame
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      const windRadius = 150;
      const windRadiusSq = windRadius * windRadius;

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed;

        // Ambient sinusoidal flutter
        const flutterX = Math.sin(p.swayPhase) * (p.layer === 0 ? 0.25 : 0.42);
        const flutterY = Math.cos(p.swayPhase * 0.8) * 0.08;

        // Smooth radial wind-repulsion when pointer approaches petal
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < windRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const falloff = (1 - dist / windRadius) ** 2;
            const pointerSpeed = Math.min(
              Math.hypot(pointer.vx, pointer.vy),
              28
            );
            const force = (0.45 + pointerSpeed * 0.06) * falloff;

            p.vx += (dx / dist) * force + pointer.vx * 0.015 * falloff;
            p.vy += (dy / dist) * force + pointer.vy * 0.015 * falloff;
            p.vr += (dx > 0 ? 1 : -1) * 0.008 * falloff;
          }
        }

        // Gently relax velocities back toward calm ambient drift
        const baseVx = -0.32;
        const baseVy = p.layer === 0 ? 0.58 : 0.92;
        p.vx += (baseVx - p.vx) * 0.025;
        p.vy += (baseVy - p.vy) * 0.025;
        p.vr *= 0.98;

        p.x += p.vx + flutterX;
        p.y += p.vy + flutterY;
        p.rotation += p.vr + 0.004;

        // Wrap petals smoothly at viewport edges
        if (p.y > height + 30 || p.x < -60 || p.x > width + 80) {
          const reset = createPetal(true);
          reset.x = Math.random() * (width + 140) - 20;
          petals[i] = reset;
        }

        drawPetalShape(p);
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (pointer.lastX > -9000) {
        pointer.vx = event.clientX - pointer.lastX;
        pointer.vy = event.clientY - pointer.lastY;
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.lastX = event.clientX;
      pointer.lastY = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true;
        window.cancelAnimationFrame(animationFrameId);
      } else {
        isPaused = false;
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(syncCanvasDimensions, 140);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!isPaused) {
      animationFrameId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30"
    />
  );
}
