import React from "react";

interface HankoSealProps {
  size?: number;
  className?: string;
}

/**
 * Traditional Japanese red Hanko stamp mark featuring 定師 above Lizan.
 */
export function HankoSeal({ size = 34, className = "" }: HankoSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-label="Lizan Japanese Hanko Seal"
      role="img"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="6"
        stroke="#DC2626"
        strokeWidth="2.2"
        fill="#FFF5F5"
        fillOpacity="0.65"
      />
      <rect
        x="4.5"
        y="4.5"
        width="31"
        height="31"
        rx="4"
        stroke="#DC2626"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
      <text
        x="20"
        y="18.5"
        textAnchor="middle"
        fill="#DC2626"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="serif"
        letterSpacing="0.5"
      >
        定師
      </text>
      <line
        x1="8"
        y1="22"
        x2="32"
        y2="22"
        stroke="#DC2626"
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
      <text
        x="20"
        y="32"
        textAnchor="middle"
        fill="#DC2626"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="var(--font-open-sans), sans-serif"
        letterSpacing="0.2"
      >
        Lizan
      </text>
    </svg>
  );
}
