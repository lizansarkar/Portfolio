"use client";

import { useState } from "react";
import Image from "next/image";
import { SakuraFallbackArt } from "@/components/botanical/SakuraFallbackArt";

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
  anchor?: "top-right" | "top-left" | "bottom-left" | "bottom-right" | "left";
  parallaxOffset?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  showAccentBlossoms?: boolean;
  fadeOnMobile?: boolean;
}

/**
 * Lightweight static botanical sakura branch slot using Next.js Image optimization
 * with zero runtime scroll listeners or continuous animations for smooth 120 FPS scrolling.
 */
export function ParallaxBranch({
  src,
  alt,
  variant,
  priority = false,
  className = "",
  imageClassName = "",
  fadeOnMobile = true,
}: ParallaxBranchProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const useImage = Boolean(src) && !imageFailed;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        fadeOnMobile ? "opacity-30 md:opacity-100" : "opacity-100"
      } ${className}`}
    >
      <div className="relative h-full w-full">
        {useImage && src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            quality={95}
            sizes="(max-width: 768px) 85vw, 64vw"
            onError={() => setImageFailed(true)}
            className={`object-contain ${imageClassName}`}
          />
        ) : (
          <SakuraFallbackArt variant={variant} />
        )}
      </div>
    </div>
  );
}
