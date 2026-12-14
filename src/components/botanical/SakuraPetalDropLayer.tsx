"use client";

import Image from "next/image";

export type PetalDriftArc =
  | "left-a"
  | "left-b"
  | "left-c"
  | "right-a"
  | "right-b"
  | "right-c";

export interface PetalDropOrigin {
  left: string;
  top: string;
  sizeClass?: string;
  arc: PetalDriftArc;
  delay?: string;
  desktopOnly?: boolean;
}

const ARC_CLASS_MAP: Record<PetalDriftArc, string> = {
  "left-a": "animate-sakura-drop-a",
  "left-b": "animate-sakura-drop-b",
  "left-c": "animate-sakura-drop-c",
  "right-a": "animate-sakura-drop-r1",
  "right-b": "animate-sakura-drop-r2",
  "right-c": "animate-sakura-drop-r3",
};

interface SakuraPetalDropLayerProps {
  petalSrc?: string | null;
  origins: readonly PetalDropOrigin[];
  zIndexClass?: string;
}

/**
 * Renders 1 to 2 delicate single watercolor cherry blossom petals drifting
 * from real flower cluster stems using GPU-composited keyframes only.
 */
export function SakuraPetalDropLayer({
  petalSrc = null,
  origins,
  zIndexClass = "z-20",
}: SakuraPetalDropLayerProps) {
  if (!petalSrc || origins.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 ${zIndexClass} overflow-visible`}
    >
      {origins.map((origin, idx) => (
        <div
          key={`${origin.left}-${origin.top}-${idx}`}
          style={{
            left: origin.left,
            top: origin.top,
            ...(origin.delay ? { animationDelay: origin.delay } : {}),
          }}
          className={`${
            origin.desktopOnly ? "hidden sm:block " : ""
          }absolute ${origin.sizeClass ?? "w-4 h-4 sm:w-5 sm:h-5"} opacity-0 ${
            ARC_CLASS_MAP[origin.arc]
          }`}
        >
          <Image
            src={petalSrc}
            alt=""
            fill
            quality={95}
            sizes="24px"
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
}
