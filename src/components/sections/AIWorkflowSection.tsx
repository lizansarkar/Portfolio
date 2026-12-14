"use client";

import { useState } from "react";
import Image from "next/image";
import {
  SakuraBlossomGlyph,
  SakuraFallbackArt,
} from "@/components/botanical/SakuraFallbackArt";
import {
  SakuraPetalDropLayer,
  type PetalDropOrigin,
} from "@/components/botanical/SakuraPetalDropLayer";
import { SakuraCardSprays } from "@/components/ui/SakuraCardSprays";

interface AIWorkflowSectionProps {
  branchSrc: string | null;
  dropPetalSrc?: string | null;
  cardSpraySrc?: string | null;
}

const WORKFLOW_DROP_ORIGINS: readonly PetalDropOrigin[] = [
  {
    left: "44%",
    top: "54%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "left-a",
    delay: "2.1s",
  },
  {
    left: "74%",
    top: "72%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "left-b",
    delay: "6.8s",
  },
  {
    left: "26%",
    top: "82%",
    sizeClass: "w-3.5 h-3.5 sm:w-4 sm:h-4",
    arc: "left-c",
    delay: "10.8s",
    desktopOnly: true,
  },
];

const WORKFLOW_PILLARS = [
  {
    code: "01",
    title: "01 • Architecting Intent",
    subtitle: "Human System Design & Problem Breakdown",
  },
  {
    code: "02",
    title: "02 • Context & Prompt Direction",
    subtitle: "Steering Cursor, Claude & Gemini",
  },
  {
    code: "03",
    title: "03 • Human Audit & Security",
    subtitle: "Code Review, RBAC & Optimization",
  },
  {
    code: "04",
    title: "04 • 10x Rapid Deployment",
    subtitle: "Shipped to Production in Days",
  },
] as const;

/**
 * Curved sakura petal SVG matching the top-right micro-accent inside workflow cards.
 */
function SakuraPetalAccent() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="opacity-85"
    >
      <defs>
      </defs>
      <path
        d="M15.8 3.6C12.2 3.3 7.3 6 5.2 10.2C3.8 13.1 4.8 16 7.4 16.4C10.9 16.9 14.9 13.2 16.3 8.8C16.9 6.7 16.8 4.4 15.8 3.6Z"
        fill="#ffffffff"
        stroke="#F472B6"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
    </svg>
  );
}

/**
 * AI Workflow section matching the mockup 1:1 with a lush dual-layer right-side sakura
 * branch glowing softly behind frosted translucent cards, dotted stem connectors,
 * and the Traditional vs. AI-Directed comparison panel.
 */
export function AIWorkflowSection({
  branchSrc,
  dropPetalSrc = null,
  cardSpraySrc = null,
}: AIWorkflowSectionProps) {
  const [branchFailed, setBranchFailed] = useState(false);

  const showBranchImage = Boolean(branchSrc) && !branchFailed;

  return (
    <section
      id="ai-workflow"
      className="relative py-20 sm:py-28 scroll-mt-16"
    >
      {/* Lush 2-Layer Sakura Branch sweeping behind cards 03 & 04 */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 right-0 z-10 w-[86vw] sm:w-[62vw] lg:w-[48vw] max-w-[680px] aspect-[1341/1407] opacity-30 md:opacity-100"
      >
        <div className="relative w-[calc(100%+10px)] h-[calc(100%+10px)] -mr-2.5 -mt-2 animate-breeze-right">
          {showBranchImage && branchSrc ? (
            <Image
              src={branchSrc}
              alt="Dual-layer flowering cherry blossom branch behind AI workflow"
              fill
              quality={95}
              sizes="(max-width: 768px) 86vw, 48vw"
              onError={() => setBranchFailed(true)}
              className="object-contain object-right-top"
            />
          ) : (
            <SakuraFallbackArt variant="workflow" />
          )}

          {showBranchImage && (
            <SakuraPetalDropLayer
              petalSrc={dropPetalSrc}
              origins={WORKFLOW_DROP_ORIGINS}
            />
          )}
        </div>
      </div>

      <div className="relative z-20 mx-auto w-[92%] max-w-[1160px]">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2
            className="font-bold text-[#1E293B] text-5xl sm:text-6xl leading-[1.06] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            How I Steer AI:
            <span className="block">My Unfair Advantage</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#475569] max-w-xl mx-auto leading-relaxed">
            Directing AI tools to solve real engineering problems 5x–10x faster
            • <span className="block mt-0.5">AI-Directed Engineering Workflow</span>
          </p>
        </div>

        {/* Top 4 Frosted Translucent Cards Connected on Desktop */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          {WORKFLOW_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.code}
              className="group relative rounded-[22px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-6 min-h-[176px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(30,41,59,0.08),0_8px_22px_rgba(244,114,182,0.16)] cursor-pointer"
            >
              {/* Clip inner corner sprays cleanly inside rounded card without clipping outer connectors */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] z-0"
              >
                <SakuraCardSprays spraySrc={cardSpraySrc} variant="project" />
              </div>

              {/* Dotted rose connector stem + blossom bud between cards on desktop */}
              {idx < WORKFLOW_PILLARS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute top-1/2 -right-5 w-5 z-30 pointer-events-none"
                >
                  <span className="w-full border-t-2 border-dotted border-[#C08497]/65" />
                  <span className="absolute w-2.5 h-2.5 rounded-full border border-[#F472B6]/60" />
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between mb-4">
                <SakuraBlossomGlyph
                  size={28}
                  className="transition-transform duration-200 group-hover:rotate-12"
                />
                <SakuraPetalAccent />
              </div>

              <div className="relative z-10">
                <h3 className="text-[15px] sm:text-base font-bold text-[#1E293B] leading-snug mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                  {pillar.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Wide Velocity Comparison Panel */}
        <div className="relative overflow-hidden rounded-[26px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-6 sm:p-7">
          <SakuraCardSprays spraySrc={cardSpraySrc} variant="project" />

          {/* Delicate line-art sakura blossom watermark top-right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 120"
            className="absolute -top-2 right-2 w-40 sm:w-48 h-28 pointer-events-none opacity-25 z-0"
            fill="none"
          >
            {[0, 72, 144, 216, 288].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 118 52)`}>
                <path
                  d="M118 50C110 38 103 22 109 12C113 6 116 11 118 16C120 11 123 6 127 12C133 22 126 38 118 50Z"
                  stroke="#F472B6"
                  strokeWidth="1.2"
                  fill="#FCE7F3"
                  fillOpacity="0.35"
                />
              </g>
            ))}
            <circle cx="118" cy="52" r="4" stroke="#F472B6" strokeWidth="1" />
          </svg>

          <div className="relative z-10 mb-5">
            <h3 className="text-[17px] sm:text-lg font-bold text-[#1E293B]">
              Traditional Dev vs. My AI-Directed Workflow
            </h3>
            <p className="text-xs sm:text-[13px] text-[#64748B] mt-0.5">
              Visualizing velocity &amp; quality acceleration
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative rounded-2xl bg-white/70 border border-[#FBCFE8]/85 px-5 py-4 overflow-hidden shadow-2xs">
              <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />
              <div
                aria-hidden="true"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-30 pointer-events-none z-0"
              >
                <SakuraBlossomGlyph size={24} />
                <SakuraBlossomGlyph size={16} className="-mt-4" />
              </div>
              <div className="relative z-10">
                <p className="text-sm sm:text-[15px] font-bold text-[#1E293B] mb-1">
                  ViewRoom 360° Spatial Architecture
                </p>
                <p className="text-xs sm:text-[13.5px] font-medium text-[#334155]">
                  4 Weeks (Traditional) → 6 Days (AI-Directed) •{" "}
                  <span className="font-bold text-[#BE185D]">5x Faster</span>
                </p>
              </div>
            </div>

            <div className="relative rounded-2xl bg-white/70 border border-[#FBCFE8]/85 px-5 py-4 overflow-hidden shadow-2xs">
              <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />
              <div className="relative z-10">
                <p className="text-sm sm:text-[15px] font-bold text-[#1E293B] mb-1">
                  System Engineering &amp; Testing
                </p>
                <p className="text-xs sm:text-[13.5px] font-medium text-[#334155]">
                  70% Automated Generation,{" "}
                  <span className="font-bold text-[#BE185D]">
                    100% Human-Verified Quality
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
