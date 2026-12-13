"use client";

import { useState } from "react";
import Image from "next/image";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

interface SakuraCardSpraysProps {
  spraySrc: string | null;
  variant?: "project" | "subtle";
}

/**
 * Reusable frosted-card botanical corner framing positioned strictly at z-0 behind
 * card text, inputs, and project previews so corners feel organically integrated
 * without obscuring foreground UI.
 */
export function SakuraCardSprays({
  spraySrc,
  variant = "subtle",
}: SakuraCardSpraysProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(spraySrc) && !failed;
  const isProject = variant === "project";

  const topOpacity = isProject ? "opacity-55" : "opacity-35";
  const bottomOpacity = isProject ? "opacity-90" : "opacity-50";

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {showImage && spraySrc ? (
        <>
          {/* Top corners recessed softly behind card content (never covering top previews) */}
          <div
            className={`absolute -top-2.5 -left-2.5 z-0 w-20 h-12 ${topOpacity}`}
          >
            <Image
              src={spraySrc}
              alt=""
              fill
              quality={95}
              sizes="80px"
              onError={() => setFailed(true)}
              className="object-contain object-left-top"
            />
          </div>
          <div
            className={`absolute -top-2.5 -right-2.5 z-0 w-20 h-12 -scale-x-100 ${topOpacity}`}
          >
            <Image
              src={spraySrc}
              alt=""
              fill
              quality={95}
              sizes="80px"
              className="object-contain object-left-top"
            />
          </div>

          {/* Bottom corners framing base glass edge */}
          <div
            className={`absolute -bottom-2.5 -left-2.5 z-0 w-24 h-14 -scale-y-100 ${bottomOpacity}`}
          >
            <Image
              src={spraySrc}
              alt=""
              fill
              quality={95}
              sizes="96px"
              className="object-contain object-left-top"
            />
          </div>
          <div
            className={`absolute -bottom-2.5 -right-2.5 z-0 w-24 h-14 scale-[-1] ${bottomOpacity}`}
          >
            <Image
              src={spraySrc}
              alt=""
              fill
              quality={95}
              sizes="96px"
              className="object-contain object-left-top"
            />
          </div>
        </>
      ) : (
        <>
          <div className="absolute -top-3 -left-3 z-0 opacity-20">
            <SakuraBlossomGlyph size={56} />
          </div>
          <div className="absolute -bottom-3 -right-3 z-0 opacity-25">
            <SakuraBlossomGlyph size={64} />
          </div>
        </>
      )}

      {/* Subtle single right-side floating petal watermark */}
      <svg
        viewBox="0 0 20 20"
        className="absolute right-3 top-[58%] z-0 w-4 h-4 opacity-55"
        fill="none"
      >
        <path
          d="M15.8 3.6C12.2 3.3 7.3 6 5.2 10.2C3.8 13.1 4.8 16 7.4 16.4C10.9 16.9 14.9 13.2 16.3 8.8C16.9 6.7 16.8 4.4 15.8 3.6Z"
          fill="#FBCFE8"
          stroke="#F472B6"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}
