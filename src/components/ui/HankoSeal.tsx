import React from "react";

interface HankoSealProps {
  size?: number;
  className?: string;
}

/**
 * Rounded red square seal stamp monogram featuring LR above Lizan.
 */
export function HankoSeal({ size = 34, className = "" }: HankoSealProps) {
  return (
    <span
      className={`inline-flex shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label="Lizan personal seal"
    >
      <svg
        viewBox="0 0 40 40"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <rect
          x="1.75"
          y="1.75"
          width="36.5"
          height="36.5"
          rx="7"
          fill="#FFF8F8"
          stroke="#DC2626"
          strokeWidth="2.2"
        />
        <rect
          x="4.25"
          y="4.25"
          width="31.5"
          height="31.5"
          rx="4.8"
          stroke="#DC2626"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
        <text
          x="20"
          y="18.2"
          textAnchor="middle"
          fill="#DC2626"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="var(--font-open-sans), ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.8"
        >
          LR
        </text>
        <line
          x1="8.5"
          y1="21.5"
          x2="31.5"
          y2="21.5"
          stroke="#DC2626"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <text
          x="20"
          y="31.2"
          textAnchor="middle"
          fill="#DC2626"
          fontSize="9.2"
          fontWeight="700"
          fontFamily="var(--font-open-sans), ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.3"
        >
          Lizan
        </text>
      </svg>
    </span>
  );
}
