"use client";

import { useState } from "react";
import Image from "next/image";
import { SakuraFallbackArt } from "@/components/botanical/SakuraFallbackArt";
import {
  SakuraPetalDropLayer,
  type PetalDropOrigin,
} from "@/components/botanical/SakuraPetalDropLayer";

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
  sway?: boolean;
  petalSrc?: string | null;
  dropOrigins?: readonly PetalDropOrigin[];
}

const BREEZE_CLASS_BY_ANCHOR: Record<
  NonNullable<ParallaxBranchProps["anchor"]>,
  string
> = {
  "top-right": "-mr-2.5 -mt-2 w-[calc(100%+10px)] h-[calc(100%+10px)] animate-breeze-right",
  "top-left": "-ml-2.5 -mt-2 w-[calc(100%+10px)] h-[calc(100%+10px)] animate-breeze-left",
  left: "-ml-2.5 -mb-2 w-[calc(100%+10px)] h-[calc(100%+10px)] animate-breeze-bottom-left",
  "bottom-left": "-ml-2 -mb-2 w-[calc(100%+8px)] h-[calc(100%+8px)] animate-breeze-bottom-left",
  "bottom-right": "-mr-2 -mb-2 w-[calc(100%+8px)] h-[calc(100%+8px)] animate-breeze-bottom-right",
};

/**
 * Lightweight botanical sakura branch wrapper applying GPU edge-anchored wind sway
 * and optional authentic watercolor petal drops per flower canopy.
 */
export function ParallaxBranch({
  src,
  alt,
  variant,
  anchor = "top-right",
  priority = false,
  className = "",
  imageClassName = "",
  fadeOnMobile = true,
  sway = true,
  petalSrc = null,
  dropOrigins = [],
}: ParallaxBranchProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const useImage = Boolean(src) && !imageFailed;
  const swayClass = sway ? BREEZE_CLASS_BY_ANCHOR[anchor] : "h-full w-full";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        fadeOnMobile ? "opacity-30 md:opacity-100" : "opacity-100"
      } ${className}`}
    >
      <div className={`relative ${swayClass}`}>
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

        {useImage && petalSrc && dropOrigins.length > 0 && (
          <SakuraPetalDropLayer petalSrc={petalSrc} origins={dropOrigins} />
        )}
      </div>
    </div>
  );
}
