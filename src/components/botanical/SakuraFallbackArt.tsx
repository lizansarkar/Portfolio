"use client";

import React from "react";

interface BlossomGlyphProps {
  className?: string;
  size?: number;
}

/**
 * Crisp 5-petal sakura blossom icon used across Layer 2 interactive blooms and UI accents.
 */
export function SakuraBlossomGlyph({
  className = "",
  size = 28,
}: BlossomGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="petalGrad" cx="50%" cy="65%" r="60%">
          <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FCE7F3" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.98" />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 24 24)`}>
          <path
            d="M24 23C20.2 18.5 16.8 11.8 19.6 7.4C21.2 4.8 22.8 6.8 24 9C25.2 6.8 26.8 4.8 28.4 7.4C31.2 11.8 27.8 18.5 24 23Z"
            fill="url(#petalGrad)"
            stroke="#F472B6"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
        </g>
      ))}
      <circle cx="24" cy="24" r="3.4" fill="#F43F5E" fillOpacity="0.72" />
      <circle cx="24" cy="24" r="1.4" fill="#FDE68A" />
      {[18, 90, 162, 234, 306].map((deg) => (
        <g key={`stamen-${deg}`} transform={`rotate(${deg} 24 24)`}>
          <line
            x1="24"
            y1="24"
            x2="24"
            y2="16.5"
            stroke="#BE185D"
            strokeWidth="0.8"
            strokeOpacity="0.65"
          />
          <circle cx="24" cy="16" r="0.9" fill="#F59E0B" />
        </g>
      ))}
    </svg>
  );
}

interface SakuraFallbackArtProps {
  variant:
    | "hero"
    | "story"
    | "workflow"
    | "contact"
    | "footer-left"
    | "footer-right";
}

/**
 * Watercolor-inspired vector fallback branch rendered when a custom AVIF asset
 * is not yet present inside public/sakura/.
 */
export function SakuraFallbackArt({ variant }: SakuraFallbackArtProps) {
  const isMirrored =
    variant === "story" ||
    variant === "contact" ||
    variant === "footer-left";

  return (
    <svg
      viewBox="0 0 640 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full select-none ${isMirrored ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bark-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C4438" />
          <stop offset="55%" stopColor="#7A5C4D" />
          <stop offset="100%" stopColor="#947466" />
        </linearGradient>
        <radialGradient id={`bloom-${variant}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#F472B6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FCE7F3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="430" cy="190" r="150" fill={`url(#bloom-${variant})`} />
      <circle cx="270" cy="255" r="110" fill={`url(#bloom-${variant})`} />

      {/* Main tapering cherry branch */}
      <path
        d="M645 78C565 112 505 148 430 185C356 222 272 252 175 282C136 294 98 308 66 322"
        stroke={`url(#bark-${variant})`}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M492 152C440 120 398 86 355 48"
        stroke={`url(#bark-${variant})`}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M420 190C438 242 465 288 505 326"
        stroke={`url(#bark-${variant})`}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M286 244C244 214 210 188 168 158"
        stroke={`url(#bark-${variant})`}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M214 270C196 312 182 346 158 378"
        stroke={`url(#bark-${variant})`}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Layered blossom clusters along branch points */}
      {[
        { x: 545, y: 118, s: 1.35 },
        { x: 470, y: 158, s: 1.45 },
        { x: 392, y: 192, s: 1.25 },
        { x: 315, y: 230, s: 1.38 },
        { x: 232, y: 262, s: 1.2 },
        { x: 146, y: 294, s: 1.15 },
        { x: 84, y: 318, s: 0.92 },
        { x: 416, y: 94, s: 1.1 },
        { x: 362, y: 58, s: 0.95 },
        { x: 454, y: 256, s: 1.18 },
        { x: 500, y: 312, s: 1.05 },
        { x: 184, y: 168, s: 1.08 },
        { x: 172, y: 348, s: 0.95 },
      ].map((pos, idx) => (
        <g
          key={idx}
          transform={`translate(${pos.x - 24 * pos.s} ${pos.y - 24 * pos.s}) scale(${pos.s})`}
        >
          <SakuraBlossomGlyph size={48} />
        </g>
      ))}
    </svg>
  );
}
