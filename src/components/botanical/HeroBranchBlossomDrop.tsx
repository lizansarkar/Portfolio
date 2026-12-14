"use client";

import Image from "next/image";

interface HeroBranchBlossomDropProps {
  petalSrc?: string | null;
}

/**
 * Gently detaches 1 to 2 individual notched watercolor cherry blossom petals
 * from flower stems on the swaying Hero branch using GPU-only transforms and
 * opacity keyframes (zero JS loop or scroll overhead).
 */
export function HeroBranchBlossomDrop({
  petalSrc = null,
}: HeroBranchBlossomDropProps) {
  if (!petalSrc) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-20 overflow-visible"
    >
      {/* Occasional single petal detaching from lower-left branch cluster */}
      <div className="absolute left-[46.5%] top-[72.5%] w-4 h-4 sm:w-[22px] sm:h-[22px] opacity-0 animate-sakura-drop-a">
        <Image
          src={petalSrc}
          alt=""
          fill
          quality={95}
          sizes="22px"
          className="object-contain"
        />
      </div>

      {/* Staggered single notched watercolor petal from lower-right bough */}
      <div className="absolute left-[72.5%] top-[81%] w-4 h-4 sm:w-5 sm:h-5 opacity-0 animate-sakura-drop-b">
        <Image
          src={petalSrc}
          alt=""
          fill
          quality={95}
          sizes="20px"
          className="object-contain"
        />
      </div>

      {/* Quiet secondary single petal drifting from mid-upper canopy (tablet/desktop) */}
      <div className="hidden sm:block absolute left-[59%] top-[43%] w-4 h-4 opacity-0 animate-sakura-drop-c">
        <Image
          src={petalSrc}
          alt=""
          fill
          quality={95}
          sizes="16px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
