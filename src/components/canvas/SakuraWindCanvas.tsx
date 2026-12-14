"use client";

import { useEffect, useRef } from "react";

interface PetalParticle {
  active: boolean;
  isBurst: boolean;
  spriteIdx: number;
  layer: 0 | 1 | 2; // 0 = soft distant bokeh, 1 = mid, 2 = crisp foreground
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  tiltPhase: number;
  tiltSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  alpha: number;
  life: number;
  maxLife: number;
}

const PETAL_SPRITE_STYLES = [
  { fillTop: "#FFF1F6", fillBottom: "#FBCFE8", stroke: "#F9A8D4", bokeh: true },
  { fillTop: "#FCE7F3", fillBottom: "#F9A8D4", stroke: "#F472B6", bokeh: true },
  { fillTop: "#FFFFFF", fillBottom: "#FCE7F3", stroke: "#F9A8D4", bokeh: false },
  { fillTop: "#FFF0F5", fillBottom: "#FBCFE8", stroke: "#F472B6", bokeh: false },
  { fillTop: "#FFE4EE", fillBottom: "#F9A8D4", stroke: "#EC4899", bokeh: false },
  { fillTop: "#FFF9FB", fillBottom: "#FFE4EC", stroke: "#FBCFE8", bokeh: false, microFloret: true },
] as const;

const SPRITE_CANVAS_SIZE = 56;
const HALF_SPRITE = SPRITE_CANVAS_SIZE / 2;

/**
 * Pre-renders notched cherry blossom petal sprites once into offscreen canvases
 * so runtime animation frames never pay bezier path or blur filter costs.
 */
function buildPetalSprites(): HTMLCanvasElement[] {
  return PETAL_SPRITE_STYLES.map((style) => {
    const offscreen = document.createElement("canvas");
    offscreen.width = SPRITE_CANVAS_SIZE;
    offscreen.height = SPRITE_CANVAS_SIZE;
    const sctx = offscreen.getContext("2d");
    if (!sctx) return offscreen;

    sctx.translate(HALF_SPRITE, HALF_SPRITE);
    if (style.bokeh) {
      sctx.filter = "blur(1.4px)";
    }

    if ("microFloret" in style && style.microFloret) {
      // Soft glowing dandelion-like sakura seed fluff for cursor wind trails
      const grad = sctx.createRadialGradient(0, 0, 1, 0, 0, 12);
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.45, "#FCE7F3");
      grad.addColorStop(1, "rgba(251, 207, 232, 0)");
      sctx.fillStyle = grad;
      sctx.beginPath();
      sctx.arc(0, 0, 12, 0, Math.PI * 2);
      sctx.fill();
      return offscreen;
    }

    const r = 18;
    const grad = sctx.createLinearGradient(0, -r, 0, r);
    grad.addColorStop(0, style.fillTop);
    grad.addColorStop(1, style.fillBottom);

    // Cherry blossom petal contour with classic subtle apical notch
    sctx.beginPath();
    sctx.moveTo(0, -r * 0.72);
    sctx.lineTo(r * 0.24, -r * 0.96);
    sctx.bezierCurveTo(r * 0.96, -r * 0.62, r * 0.88, r * 0.45, 0, r * 0.98);
    sctx.bezierCurveTo(-r * 0.88, r * 0.45, -r * 0.96, -r * 0.62, -r * 0.24, -r * 0.96);
    sctx.closePath();

    sctx.fillStyle = grad;
    sctx.fill();
    sctx.lineWidth = 1.1;
    sctx.strokeStyle = style.stroke;
    sctx.stroke();

    return offscreen;
  });
}

/**
 * Smooth spatial wind current approximating coherent gusts without expensive Perlin lookups.
 */
function sampleWindField(x: number, y: number, timeSec: number) {
  const angle =
    Math.sin(x * 0.0024 + timeSec * 0.45) * 0.75 +
    Math.cos(y * 0.0031 - timeSec * 0.35) * 0.55;
  return {
    wx: -0.22 + Math.cos(angle) * 0.18,
    wy: 0.42 + Math.sin(angle) * 0.14,
  };
}

/**
 * High-FPS 2D sprite canvas delivering ambient Zen breeze drift paired with
 * dandelion-style cursor wind bursts, canopy blossom shedding, and click ripples.
 */
export default function SakuraWindCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) {
      return;
    }

    const sprites = buildPetalSprites();

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = () => width < 768;

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastX: -9999,
      lastY: -9999,
      active: false,
    };

    const ambientCount = () => (isMobile() ? 9 : 22);
    const maxBurstPool = () => (isMobile() ? 24 : 96);

    const createAmbientPetal = (spawnAtTop: boolean): PetalParticle => {
      const layerRoll = Math.random();
      const layer: 0 | 1 | 2 = layerRoll < 0.32 ? 0 : layerRoll < 0.72 ? 1 : 2;
      const spriteIdx =
        layer === 0
          ? Math.floor(Math.random() * 2)
          : 2 + Math.floor(Math.random() * 3);
      const size =
        layer === 0
          ? 12 + Math.random() * 6
          : layer === 1
          ? 15 + Math.random() * 7
          : 19 + Math.random() * 8;

      return {
        active: true,
        isBurst: false,
        spriteIdx,
        layer,
        x: Math.random() * (width + 140) - 40,
        y: spawnAtTop
          ? -24 - Math.random() * 90
          : Math.random() * (height + 40) - 20,
        vx: -0.25 - Math.random() * 0.35,
        vy:
          layer === 0
            ? 0.38 + Math.random() * 0.3
            : layer === 1
            ? 0.56 + Math.random() * 0.38
            : 0.72 + Math.random() * 0.48,
        size,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.022,
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.02 + Math.random() * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.015,
        alpha: layer === 0 ? 0.52 : layer === 1 ? 0.74 : 0.88,
        life: 0,
        maxLife: 0,
      };
    };

    let ambientPetals: PetalParticle[] = [];
    let burstPool: PetalParticle[] = [];
    let burstCursor = 0;

    const resetPools = () => {
      const aTarget = ambientCount();
      if (ambientPetals.length !== aTarget) {
        ambientPetals = Array.from({ length: aTarget }, () =>
          createAmbientPetal(false)
        );
      }

      const bTarget = maxBurstPool();
      if (burstPool.length !== bTarget) {
        burstPool = Array.from({ length: bTarget }, () => ({
          active: false,
          isBurst: true,
          spriteIdx: 2,
          layer: 1,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          size: 16,
          rotation: 0,
          vr: 0,
          tiltPhase: 0,
          tiltSpeed: 0.03,
          swayPhase: 0,
          swaySpeed: 0.02,
          alpha: 0.85,
          life: 0,
          maxLife: 160,
        }));
      }
    };

    const syncCanvasDimensions = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      resetPools();
    };

    syncCanvasDimensions();

    const spawnBurstPetal = (
      x: number,
      y: number,
      impulseVx: number,
      impulseVy: number,
      allowMicro = true
    ) => {
      if (burstPool.length === 0) return;
      const p = burstPool[burstCursor];
      burstCursor = (burstCursor + 1) % burstPool.length;

      const isMicro = allowMicro && Math.random() < 0.34;
      const layerRoll = Math.random();
      const layer: 0 | 1 | 2 = layerRoll < 0.25 ? 0 : layerRoll < 0.7 ? 1 : 2;

      p.active = true;
      p.isBurst = true;
      p.layer = layer;
      p.spriteIdx = isMicro
        ? 5
        : layer === 0
        ? Math.floor(Math.random() * 2)
        : 2 + Math.floor(Math.random() * 3);
      p.x = x + (Math.random() - 0.5) * 26;
      p.y = y + (Math.random() - 0.5) * 26;
      p.vx = impulseVx * (0.28 + Math.random() * 0.45) + (Math.random() - 0.65) * 1.4;
      p.vy = impulseVy * (0.28 + Math.random() * 0.45) - (0.4 + Math.random() * 1.1);
      p.size = isMicro
        ? 10 + Math.random() * 7
        : layer === 0
        ? 12 + Math.random() * 5
        : 15 + Math.random() * 8;
      p.rotation = Math.random() * Math.PI * 2;
      p.vr = (Math.random() - 0.5) * 0.09;
      p.tiltPhase = Math.random() * Math.PI * 2;
      p.tiltSpeed = 0.04 + Math.random() * 0.05;
      p.swayPhase = Math.random() * Math.PI * 2;
      p.swaySpeed = 0.03 + Math.random() * 0.025;
      p.alpha = isMicro ? 0.85 : layer === 0 ? 0.58 : 0.9;
      p.life = 0;
      p.maxLife = isMicro ? 95 + Math.random() * 60 : 140 + Math.random() * 90;
    };

    let animationFrameId = 0;
    let isPaused = document.hidden;
    let lastTimestamp = performance.now();
    let lastScrollTime = -9999;
    let lastCanopyShedTime = 0;
    let elapsedSec = 0;

    const drawSprite = (p: PetalParticle, alphaMul = 1) => {
      const alpha = p.alpha * alphaMul;
      if (alpha <= 0.02) return;

      const scaleBase = p.size / 36;
      const scaleX = scaleBase;
      const scaleY = scaleBase * (0.48 + 0.52 * Math.abs(Math.cos(p.tiltPhase)));
      const cosR = Math.cos(p.rotation);
      const sinR = Math.sin(p.rotation);

      ctx.globalAlpha = alpha;
      ctx.setTransform(
        cosR * scaleX * dpr,
        sinR * scaleX * dpr,
        -sinR * scaleY * dpr,
        cosR * scaleY * dpr,
        p.x * dpr,
        p.y * dpr
      );
      ctx.drawImage(
        sprites[p.spriteIdx],
        -HALF_SPRITE,
        -HALF_SPRITE,
        SPRITE_CANVAS_SIZE,
        SPRITE_CANVAS_SIZE
      );
    };

    const tick = (now: number) => {
      if (isPaused) return;

      const dtMs = Math.min(now - lastTimestamp, 32);
      lastTimestamp = now;
      const dtFactor = dtMs / 16.6667;
      elapsedSec += dtMs * 0.001;

      const isScrollingNow = now - lastScrollTime < 140;

      // Clear buffer in identity pixel coordinates before drawing scaled sprites
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      pointer.vx *= 0.86;
      pointer.vy *= 0.86;

      // Gently shed organic sakura blossoms from Hero top-right canopy when near top
      if (
        !isMobile() &&
        !isScrollingNow &&
        window.scrollY < 560 &&
        now - lastCanopyShedTime > 950 &&
        Math.random() < 0.45
      ) {
        lastCanopyShedTime = now;
        spawnBurstPetal(
          width * (0.64 + Math.random() * 0.32),
          36 + Math.random() * 210,
          -1.2 - Math.random() * 1.4,
          0.35 + Math.random() * 0.5,
          true
        );
      }

      const windRadius = 155;
      const windRadiusSq = windRadius * windRadius;

      const stepAndRender = (p: PetalParticle, index: number, isAmbient: boolean) => {
        if (!p.active) return;

        p.swayPhase += p.swaySpeed * dtFactor;
        p.tiltPhase += p.tiltSpeed * dtFactor;

        const field = sampleWindField(p.x, p.y, elapsedSec);

        // Apply crisp radial cursor breeze deflection without stalling scroll frames
        if (pointer.active && !isScrollingNow) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < windRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const falloff = (1 - dist / windRadius) ** 2;
            const speed = Math.min(Math.hypot(pointer.vx, pointer.vy), 32);
            const push = (0.38 + speed * 0.065) * falloff * dtFactor;

            p.vx += (dx / dist) * push + pointer.vx * 0.018 * falloff;
            p.vy += (dy / dist) * push + pointer.vy * 0.018 * falloff;
            p.vr += (dx > 0 ? 1 : -1) * 0.01 * falloff;
          }
        }

        if (isAmbient) {
          const depthFactor = p.layer === 0 ? 0.65 : p.layer === 1 ? 0.95 : 1.2;
          const targetVx = field.wx * depthFactor;
          const targetVy = field.wy * depthFactor;

          p.vx += (targetVx - p.vx) * 0.028 * dtFactor;
          p.vy += (targetVy - p.vy) * 0.028 * dtFactor;
          p.vr *= 0.98;

          p.x += (p.vx + Math.sin(p.swayPhase) * 0.32) * dtFactor;
          p.y += (p.vy + Math.cos(p.swayPhase * 0.8) * 0.08) * dtFactor;
          p.rotation += (p.vr + 0.005) * dtFactor;

          if (p.y > height + 34 || p.x < -70 || p.x > width + 80) {
            const reset = createAmbientPetal(true);
            reset.x = Math.random() * (width + 140) - 20;
            ambientPetals[index] = reset;
            return;
          }

          drawSprite(p, 1);
          return;
        }

        // Burst petal physics: airy swirl drag followed by natural slow descent
        p.life += dtFactor;
        if (p.life >= p.maxLife || p.y > height + 40 || p.x < -80 || p.x > width + 90) {
          p.active = false;
          return;
        }

        const drag = Math.pow(0.975, dtFactor);
        p.vx = p.vx * drag + field.wx * 0.045 * dtFactor;
        p.vy = p.vy * drag + field.wy * 0.042 * dtFactor;
        p.vr *= 0.985;

        p.x += (p.vx + Math.sin(p.swayPhase) * 0.42) * dtFactor;
        p.y += (p.vy + Math.cos(p.swayPhase * 0.9) * 0.14) * dtFactor;
        p.rotation += p.vr * dtFactor;

        const lifeProgress = p.life / p.maxLife;
        const fadeIn = Math.min(p.life / 12, 1);
        const fadeOut = lifeProgress > 0.65 ? Math.max(0, 1 - (lifeProgress - 0.65) / 0.35) : 1;

        drawSprite(p, fadeIn * fadeOut);
      };

      for (let i = 0; i < ambientPetals.length; i += 1) {
        stepAndRender(ambientPetals[i], i, true);
      }

      for (let i = 0; i < burstPool.length; i += 1) {
        if (burstPool[i].active) {
          stepAndRender(burstPool[i], i, false);
        }
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    let lastSpawnAt = 0;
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

      const now = performance.now();
      if (now - lastScrollTime < 140) return;

      const speed = Math.hypot(pointer.vx, pointer.vy);
      // Spawn dandelion-style sakura wind burst when sweeping over branches or moving briskly
      const inHeroCanopy =
        window.scrollY < 450 &&
        event.clientX > width * 0.48 &&
        event.clientY < height * 0.68;
      const minSpeed = inHeroCanopy ? 2.5 : 8.5;

      if (speed > minSpeed && now - lastSpawnAt > 28) {
        lastSpawnAt = now;
        const count = inHeroCanopy ? (isMobile() ? 2 : 3) : 1;
        for (let i = 0; i < count; i += 1) {
          spawnBurstPetal(event.clientX, event.clientY, pointer.vx, pointer.vy, true);
        }
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      // Skip interactive burst when clicking form inputs directly to keep focus crisp
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        return;
      }

      const burstCount = isMobile() ? 6 : 14;
      for (let i = 0; i < burstCount; i += 1) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.35;
        const speed = 2.6 + Math.random() * 4.2;
        spawnBurstPetal(
          event.clientX,
          event.clientY,
          Math.cos(angle) * speed * 1.4,
          Math.sin(angle) * speed * 1.1 - 1.5,
          true
        );
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.lastX = -9999;
      pointer.lastY = -9999;
    };

    const handleScroll = () => {
      lastScrollTime = performance.now();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true;
        window.cancelAnimationFrame(animationFrameId);
      } else {
        isPaused = false;
        lastTimestamp = performance.now();
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(syncCanvasDimensions, 140);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!isPaused) {
      lastTimestamp = performance.now();
      animationFrameId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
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
