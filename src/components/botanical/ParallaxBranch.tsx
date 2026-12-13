"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SakuraBlossomGlyph,
  SakuraFallbackArt,
} from "@/components/botanical/SakuraFallbackArt";

gsap.registerPlugin(ScrollTrigger);

interface AccentPoint {
  x: string;
  y: string;
  size: number;
}

const VARIANT_ACCENTS: Record<
  "hero" | "story" | "workflow" | "contact" | "footer-left" | "footer-right",
  AccentPoint[]
> = {
  hero: [
    { x: "72%", y: "24%", size: 28 },
    { x: "55%", y: "42%", size: 24 },
    { x: "38%", y: "58%", size: 26 },
    { x: "66%", y: "66%", size: 22 },
  ],
  story: [
    { x: "24%", y: "28%", size: 26 },
    { x: "48%", y: "46%", size: 24 },
    { x: "32%", y: "66%", size: 22 },
  ],
  workflow: [
    { x: "70%", y: "26%", size: 26 },
    { x: "46%", y: "48%", size: 24 },
    { x: "62%", y: "68%", size: 22 },
  ],
  contact: [
    { x: "30%", y: "22%", size: 24 },
    { x: "46%", y: "44%", size: 26 },
    { x: "26%", y: "68%", size: 22 },
  ],
  "footer-left": [
    { x: "38%", y: "46%", size: 22 },
    { x: "68%", y: "62%", size: 20 },
  ],
  "footer-right": [
    { x: "60%", y: "46%", size: 22 },
    { x: "32%", y: "62%", size: 20 },
  ],
};

interface ParallaxBranchProps {
  src?: string | null;
  alt: string;
  variant:
    | "hero"
    | "story"
    | "workflow"
    | "contact"
    | "footer-left"
    | "footer-right";
  anchor: "top-right" | "top-left" | "bottom-left" | "bottom-right" | "left";
  parallaxOffset?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  showAccentBlossoms?: boolean;
  fadeOnMobile?: boolean;
}

/**
 * 3-Layer 2.5D Sakura Branch wrapper combining GSAP ScrollTrigger depth translation,
 * GPU wind sway anchored at the trunk edge, and interactive blooming accent blossoms.
 */
export function ParallaxBranch({
  src,
  alt,
  variant,
  anchor,
  parallaxOffset = 38,
  priority = false,
  className = "",
  imageClassName = "",
  showAccentBlossoms = true,
  fadeOnMobile = true,
}: ParallaxBranchProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const originMap: Record<ParallaxBranchProps["anchor"], string> = {
    "top-right": "right top",
    "top-left": "left top",
    "bottom-left": "left bottom",
    "bottom-right": "right bottom",
    left: "left center",
  };

  const swayClass =
    anchor === "top-left" || anchor === "bottom-left" || anchor === "left"
      ? "animate-branch-sway-left"
      : "animate-branch-sway-right";

  useEffect(() => {
    const container = containerRef.current;
    const parallaxEl = parallaxRef.current;
    if (!container || !parallaxEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Layer 1: Smooth 2.5D vertical parallax scrubbed with scroll
      gsap.fromTo(
        parallaxEl,
        { y: -parallaxOffset * 0.4 },
        {
          y: parallaxOffset,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      // Layer 2: Interactive blooming accent blossoms on scroll
      const blossoms = container.querySelectorAll<HTMLElement>(
        "[data-accent-blossom]"
      );
      if (blossoms.length > 0) {
        gsap.fromTo(
          blossoms,
          { scale: 0.6, opacity: 0 },
          {
            scale: 1,
            opacity: 0.9,
            duration: 0.85,
            stagger: 0.14,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [parallaxOffset]);

  const useImage = Boolean(src) && !imageFailed;
  const accents = VARIANT_ACCENTS[variant];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        fadeOnMobile ? "opacity-30 md:opacity-100" : "opacity-100"
      } ${className}`}
    >
      <div
        ref={parallaxRef}
        className="relative h-full w-full will-change-transform"
      >
        <div
          className={`relative h-full w-full ${swayClass}`}
          style={{ transformOrigin: originMap[anchor] }}
        >
          {useImage && src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 80vw, 55vw"
              onError={() => setImageFailed(true)}
              className={`object-contain ${imageClassName}`}
            />
          ) : (
            <SakuraFallbackArt variant={variant} />
          )}

          {showAccentBlossoms &&
            accents.map((point, index) => (
              <div
                key={index}
                data-accent-blossom
                className="absolute will-change-transform"
                style={{
                  left: point.x,
                  top: point.y,
                  transform: "translate3d(-50%, -50%, 0)",
                }}
              >
                <SakuraBlossomGlyph size={point.size} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
