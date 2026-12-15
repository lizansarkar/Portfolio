"use client";

import { useState } from "react";
import Image from "next/image";
import type {
  FlowGraphPreview,
  ProjectPreviewConfig,
  StudioAppPreview,
} from "@/data/projects";

interface ProjectPreviewArtworkProps {
  title: string;
  preview: ProjectPreviewConfig;
  thumbnailSrc?: string;
}

const WINDOW_MULLION_X = [156, 204] as const;
const FLOOR_PLANK_LINES = [
  { x1: 40, y1: 172, x2: 320, y2: 172 },
  { x1: 18, y1: 188, x2: 342, y2: 188 },
] as const;

/**
 * Spatial 3D-perspective interior scene for architectural 360° tours.
 */
function SpatialRoomScene() {
  return (
    <div className="absolute inset-0">
      <svg
        viewBox="0 0 360 202"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vrCeiling" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFEBE5" />
            <stop offset="100%" stopColor="#E4DDD3" />
          </linearGradient>
          <linearGradient id="vrFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBB59B" />
            <stop offset="55%" stopColor="#DFCCB5" />
            <stop offset="100%" stopColor="#B89F84" />
          </linearGradient>
          <linearGradient id="vrWindow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EBF5FB" />
            <stop offset="65%" stopColor="#FDFBF7" />
            <stop offset="100%" stopColor="#E5EAE3" />
          </linearGradient>
          <radialGradient id="vrSunGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FEF3C7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FAF6F0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vrSofa" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF7F2" />
            <stop offset="100%" stopColor="#DFD7CC" />
          </linearGradient>
        </defs>

        <polygon points="0,0 360,0 282,42 78,42" fill="url(#vrCeiling)" />
        <polygon points="0,0 78,42 78,146 0,202" fill="#E9E2D8" />
        <polygon points="360,0 282,42 282,146 360,202" fill="#E3DBD0" />
        <rect x="78" y="42" width="204" height="104" fill="#F4EFE8" />
        <polygon points="78,146 282,146 360,202 0,202" fill="url(#vrFloor)" />

        {FLOOR_PLANK_LINES.map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="#B69D82"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
        ))}
        <polygon
          points="88,154 272,154 306,192 54,192"
          fill="#EFEAE3"
          stroke="#DDD4C9"
          strokeWidth="1"
        />

        <rect
          x="108"
          y="48"
          width="144"
          height="84"
          fill="url(#vrWindow)"
          stroke="#C6B9AA"
          strokeWidth="1.8"
        />
        {WINDOW_MULLION_X.map((xPos) => (
          <line
            key={xPos}
            x1={xPos}
            y1="48"
            x2={xPos}
            y2="132"
            stroke="#B8AA9B"
            strokeWidth="1.4"
          />
        ))}
        <rect x="96" y="46" width="16" height="92" fill="#F7F4EF" fillOpacity="0.82" />
        <rect x="248" y="46" width="16" height="92" fill="#F7F4EF" fillOpacity="0.82" />
        <ellipse cx="180" cy="86" rx="115" ry="62" fill="url(#vrSunGlow)" />

        <line x1="180" y1="0" x2="180" y2="20" stroke="#9C8D7E" strokeWidth="1.2" />
        <path
          d="M164 22 Q180 14 196 22 Q180 28 164 22Z"
          fill="#FEF3C7"
          stroke="#D4A373"
          strokeWidth="1"
        />
        <circle cx="180" cy="23" r="4" fill="#FDE68A" />

        <polygon points="298,64 342,50 342,118 298,112" fill="#27272A" stroke="#52525B" strokeWidth="1" />
        <polygon points="292,130 348,142 348,162 292,146" fill="#B69F87" />
        <polygon points="18,62 54,72 54,114 18,116" fill="#FFFFFF" stroke="#C4B5A5" strokeWidth="1.4" />
        <polygon points="24,69 48,77 48,108 24,109" fill="#E8D8DE" />

        <rect x="104" y="136" width="152" height="10" rx="3" fill="#B5A798" fillOpacity="0.4" />
        <rect x="102" y="114" width="156" height="28" rx="6" fill="url(#vrSofa)" stroke="#D4CBC0" strokeWidth="1" />
        <rect x="108" y="102" width="144" height="16" rx="5" fill="#F4F0EA" stroke="#DCD3C8" strokeWidth="0.9" />
        <rect x="114" y="106" width="18" height="16" rx="4" fill="#E9D8DE" />
        <rect x="228" y="106" width="18" height="16" rx="4" fill="#E2E8F0" />
        <ellipse cx="180" cy="170" rx="42" ry="9" fill="#C7B9AA" fillOpacity="0.35" />
        <rect x="142" y="156" width="76" height="14" rx="5" fill="#FAF8F5" stroke="#D5CBC0" strokeWidth="1" />
        <ellipse cx="180" cy="154" rx="9" ry="4" fill="#E2D5DE" />

        <circle cx="180" cy="94" r="10" fill="#EC4899" fillOpacity="0.18" stroke="#EC4899" strokeWidth="1.1" />
        <circle cx="180" cy="94" r="3" fill="#EC4899" />
      </svg>
    </div>
  );
}

/**
 * Declarative node-and-edge workflow canvas rendered from structured preview config.
 */
function FlowGraphScene({ preview }: { preview: FlowGraphPreview }) {
  return (
    <div
      className={`absolute inset-0 ${preview.backdropClass} p-3 flex items-center justify-center`}
    >
      <div className="w-full h-full rounded-lg bg-[#F8FAFC] shadow-[0_8px_20px_rgba(15,23,42,0.09)] border border-slate-200/85 p-2 flex items-center justify-center">
        <svg viewBox="0 0 300 140" className="w-full h-full" aria-hidden="true">
          {preview.edges.map((d) => (
            <path key={d} d={d} stroke="#94A3B8" strokeWidth="1.5" fill="none" />
          ))}
          {preview.nodes.map((node) => (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="7"
                fill={node.fill}
                stroke={node.stroke}
                strokeWidth="1.15"
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 + 3}
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="700"
                fill={node.textColor}
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Reusable SaaS / web-platform studio window driven directly by typed project data.
 */
function StudioWindowScene({ preview }: { preview: StudioAppPreview }) {
  const {
    backdropClass,
    windowBorderClass,
    sidebar,
    headerBanner,
    kpis,
    hasAreaChart,
    skeletonLines,
    progressFillPercent,
    floatingBadge,
    footerPill,
  } = preview;

  return (
    <div
      className={`absolute inset-0 ${backdropClass} p-3 flex items-center justify-center`}
    >
      <div
        className={`relative w-full h-full rounded-lg bg-white shadow-[0_8px_20px_rgba(15,23,42,0.11)] border ${windowBorderClass} overflow-hidden flex`}
      >
        {sidebar && (
          <div
            className={`${sidebar.bgClass} p-2 flex flex-col justify-between shrink-0`}
          >
            <div className="space-y-1.5 flex flex-col items-start">
              {sidebar.brandLabel && (
                <div className="flex items-center gap-1 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#F472B6]" />
                  <span className="text-[7px] font-bold text-white">
                    {sidebar.brandLabel}
                  </span>
                </div>
              )}
              {sidebar.icon && (
                <div className="w-6 h-6 rounded-full bg-sky-200 flex items-center justify-center text-[10px] self-center">
                  {sidebar.icon}
                </div>
              )}
              {sidebar.bars.map((barClass, i) => (
                <div key={i} className={`h-1.5 rounded ${barClass}`} />
              ))}
            </div>
            <div className={`rounded ${sidebar.accentClass}`} />
          </div>
        )}

        <div className="relative flex-1 p-2 flex flex-col justify-between gap-1.5 bg-[#FFFDFD]">
          {headerBanner && (
            <div
              className={`rounded-md px-2 py-1 flex items-center justify-between ${headerBanner.containerClass}`}
            >
              <span className={`text-[8.5px] font-bold ${headerBanner.titleClass}`}>
                {headerBanner.title}
              </span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold ${headerBanner.badgeClass}`}
              >
                {headerBanner.badge}
              </span>
            </div>
          )}

          {kpis && (
            <div
              className={`grid ${
                kpis.cols === 3 ? "grid-cols-3" : "grid-cols-2"
              } gap-1.5`}
            >
              {kpis.items.map((item) => (
                <div
                  key={`${item.value}-${item.label}`}
                  className={`rounded-md border p-1.5 flex flex-col justify-between shadow-2xs ${
                    item.cardClass ?? "bg-white border-slate-200/80"
                  } ${item.centered ? "text-center" : ""}`}
                >
                  <div
                    className={`text-[9px] font-bold ${
                      item.accentClass ?? "text-[#0F172A]"
                    }`}
                  >
                    {item.value}
                  </div>
                  <div className="text-[6.5px] text-slate-500">{item.label}</div>
                </div>
              ))}
            </div>
          )}

          {hasAreaChart && (
            <div className="flex-1 rounded-md bg-white border border-slate-200/80 p-1.5">
              <svg viewBox="0 0 200 58" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id="studioAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 48 Q28 36 56 39 T112 22 T168 15 L200 8 L200 58 L0 58 Z"
                  fill="url(#studioAreaFill)"
                />
                <path
                  d="M0 48 Q28 36 56 39 T112 22 T168 15 L200 8"
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
          )}

          {skeletonLines && (
            <div className="space-y-1">
              {skeletonLines.map((lineClass, i) => (
                <div key={i} className={`h-1.5 rounded ${lineClass}`} />
              ))}
            </div>
          )}

          {typeof progressFillPercent === "number" && (
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                style={{ width: `${progressFillPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-[#F472B6]"
              />
            </div>
          )}

          {footerPill && (
            <div className="h-2.5 rounded-full bg-[#FCE7F3]/55 border border-[#FBCFE8]/65" />
          )}

          {floatingBadge && (
            <div className="absolute right-1.5 bottom-1.5 w-24 rounded-lg bg-white border border-slate-200 shadow-md p-1.5">
              <div className="flex items-center gap-1 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[6.5px] font-bold text-[#1E293B]">
                  {floatingBadge}
                </span>
              </div>
              <div className="h-1.5 w-full rounded bg-indigo-50 mb-1" />
              <div className="h-1.5 w-4/5 rounded bg-slate-100" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Unified data-driven preview surface rendering all project mockups cleanly at z-10
 * above card corner decorations so interface details remain completely unobstructed.
 */
export function ProjectPreviewArtwork({
  title,
  preview,
  thumbnailSrc,
}: ProjectPreviewArtworkProps) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const showThumbnail = Boolean(thumbnailSrc) && !thumbFailed;

  return (
    <div
      className="relative z-10 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E2D6DC]/80 bg-[#F7F5F2] shadow-xs"
      aria-label={`${title} interface preview`}
    >
      {showThumbnail && thumbnailSrc ? (
        <Image
          src={thumbnailSrc}
          alt={`${title} live application thumbnail`}
          fill
          quality={95}
          sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 360px"
          onError={() => setThumbFailed(true)}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <>
          {preview.kind === "spatial-room" && <SpatialRoomScene />}
          {preview.kind === "flow-graph" && <FlowGraphScene preview={preview} />}
          {preview.kind === "studio-app" && <StudioWindowScene preview={preview} />}
        </>
      )}
    </div>
  );
}
