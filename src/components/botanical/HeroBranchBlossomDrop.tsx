"use client";

import Image from "next/image";

interface HeroBranchBlossomDropProps {
  blossomSrc?: string | null;
  petalSrc?: string | null;
}

/**
 * Gently detaches 1 to 2 realistic watercolor cherry blossoms and single petals
 * from exact flower cluster stems on the swaying Hero branch using GPU-only
 * transforms and opacity keyframes (zero JS frame loop or scroll impact).
 */
export function HeroBranchBlossomDrop({
  blossomSrc = null,
  petalSrc = null,
}: HeroBranchBlossomDropProps) {
  if (!blossomSrc && !petalSrc) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-20 overflow-visible"
    >
      {/* Occasional full 5-petal blossom detaching from the lower branch cluster */}
      {blossomSrc && (
        <div
          className="absolute left-[46.5%] top-[72.5%] w-7 h-7 sm:w-10 sm:h-10 opacity-0 animate-sakura-drop-a drop-shadow-[0_4px_10px_rgba(140,87,96,0.14)]"
        >
          <Image
            src={blossomSrc}
            alt=""
            fill
            quality={95}
            sizes="40px"
            className="object-contain"
          />
        </div>
      )}

      {/* Staggered real single notched watercolor petal from lower-right bough */}
      {petalSrc && (
        <div
          className="absolute left-[72.5%] top-[81%] w-4 h-4 sm:w-5 sm:h-5 opacity-0 animate-sakura-drop-b"
        >
          <Image
            src={petalSrc}
            alt=""
            fill
            quality={95}
            sizes="20px"
            className="object-contain"
          />
        </div>
      )}

      {/* Secondary quiet petal loosening gently from mid-upper flower canopy (desktop/tablet) */}
      {petalSrc && (
        <div
          className="hidden sm:block absolute left-[59%] top-[43%] w-4 h-4 opacity-0 animate-sakura-drop-c"
        >
          <Image
            src={petalSrc}
            alt=""
            fill
            quality={95}
            sizes="16px"
            className="object-contain"
          />
        </div>
      )}
    </div>
  );
}
