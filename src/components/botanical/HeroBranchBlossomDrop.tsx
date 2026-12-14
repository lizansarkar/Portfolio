"use client";

import {
  SakuraPetalDropLayer,
  type PetalDropOrigin,
} from "@/components/botanical/SakuraPetalDropLayer";

interface HeroBranchBlossomDropProps {
  petalSrc?: string | null;
}

const HERO_DROP_ORIGINS: readonly PetalDropOrigin[] = [
  {
    left: "46.5%",
    top: "72.5%",
    sizeClass: "w-4 h-4 sm:w-[22px] sm:h-[22px]",
    arc: "left-a",
  },
  {
    left: "72.5%",
    top: "81%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "left-b",
    delay: "4.3s",
  },
  {
    left: "59%",
    top: "43%",
    sizeClass: "w-4 h-4",
    arc: "left-c",
    delay: "8.6s",
    desktopOnly: true,
  },
];

/**
 * Gently detaches 1 to 2 individual notched watercolor cherry blossom petals
 * from flower stems on the swaying Hero branch using GPU-only transforms.
 */
export function HeroBranchBlossomDrop({
  petalSrc = null,
}: HeroBranchBlossomDropProps) {
  return <SakuraPetalDropLayer petalSrc={petalSrc} origins={HERO_DROP_ORIGINS} />;
}
