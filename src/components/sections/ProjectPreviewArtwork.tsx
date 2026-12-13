"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { ProjectPreviewId } from "@/data/projects";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

interface ProjectPreviewArtworkProps {
  id: ProjectPreviewId;
  title: string;
  cardSpraySrc?: string | null;
}

/**
 * Rich miniature product screenshot scene framed by realistic watercolor sakura
 * corner sprays matching the Featured Projects mockup 1:1.
 */
export function ProjectPreviewArtwork({
  id,
  title,
  cardSpraySrc = null,
}: ProjectPreviewArtworkProps) {
  const [sprayFailed, setSprayFailed] = useState(false);
  const showSpray = Boolean(cardSpraySrc) && !sprayFailed;

  return (
    <div className="relative">
      <div
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#FBCFE8]/75 bg-white shadow-inner"
        aria-label={`${title} interface preview`}
      >
      {/* Tailored Miniature Product Scene */}
      {id === "viewroom" && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#EDE6DE] via-[#F7F2EC] to-[#DDD2C5]">
          <svg
            viewBox="0 0 360 202"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Room perspective ceiling & walls */}
            <polygon points="0,0 360,0 290,42 70,42" fill="#F5EFE8" />
            <polygon points="0,0 70,42 70,152 0,202" fill="#E9DFD4" />
            <polygon points="360,0 290,42 290,152 360,202" fill="#E5DAD0" />
            <rect x="70" y="42" width="220" height="110" fill="#FAF6F1" />
            {/* Floor perspective */}
            <polygon points="70,152 290,152 360,202 0,202" fill="#D4C3B0" />
            <polygon points="95,162 265,162 298,192 62,192" fill="#EFE7DE" stroke="#D8CBC0" strokeWidth="1" />
            {/* Panoramic sunlit window */}
            <rect x="112" y="54" width="136" height="66" rx="3" fill="#DCEEFB" stroke="#C4B6A6" strokeWidth="2.2" />
            <line x1="158" y1="54" x2="158" y2="120" stroke="#C4B6A6" strokeWidth="1.5" />
            <line x1="202" y1="54" x2="202" y2="120" stroke="#C4B6A6" strokeWidth="1.5" />
            {/* Warm sunlight glow & chandelier */}
            <circle cx="180" cy="24" r="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
            <line x1="180" y1="0" x2="180" y2="17" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Modern L-sofa & coffee table */}
            <rect x="108" y="118" width="144" height="32" rx="7" fill="#FBF9F6" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="116" y="108" width="128" height="18" rx="5" fill="#F1ECE6" />
            <rect x="148" y="160" width="64" height="14" rx="4" fill="#9A7B64" />
            {/* Interactive 360 spatial hotspots */}
            <circle cx="180" cy="88" r="10" fill="#EC4899" fillOpacity="0.18" stroke="#EC4899" strokeWidth="1.2" />
            <circle cx="180" cy="88" r="3.5" fill="#EC4899" />
            <circle cx="242" cy="144" r="8" fill="#EC4899" fillOpacity="0.16" stroke="#EC4899" strokeWidth="1" />
            <circle cx="242" cy="144" r="2.8" fill="#EC4899" />
          </svg>
        </div>
      )}

      {id === "eduportal" && (
        <div className="absolute inset-0 bg-[#F8FAFC] p-2.5 flex gap-2">
          {/* Dark Navy Sidebar */}
          <div className="w-16 rounded-lg bg-[#0F172A] p-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#F472B6]" />
                <span className="text-[7px] font-bold text-white">EduPortal</span>
              </div>
              <div className="h-1.5 w-11 rounded bg-slate-600/80 mt-2" />
              <div className="h-1.5 w-9 rounded bg-slate-700" />
              <div className="h-1.5 w-10 rounded bg-slate-700" />
              <div className="h-1.5 w-8 rounded bg-slate-700" />
            </div>
            <div className="h-3 w-full rounded bg-indigo-500/30" />
          </div>

          {/* Analytics & Overlapping AI Assistant Card */}
          <div className="relative flex-1 flex flex-col gap-1.5">
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { k: "Students", v: "1,280" },
                { k: "Courses", v: "42" },
                { k: "Attendance", v: "96.4%" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-lg bg-white border border-slate-200/80 p-1.5 shadow-2xs"
                >
                  <div className="text-[7px] text-slate-400">{m.k}</div>
                  <div className="text-[10px] font-bold text-[#0F172A]">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex-1 rounded-lg bg-white border border-slate-200/80 p-2">
              <svg viewBox="0 0 220 68" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id="eduArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 54 Q30 40 60 44 T120 26 T180 18 L220 10 L220 68 L0 68 Z"
                  fill="url(#eduArea)"
                />
                <path
                  d="M0 54 Q30 40 60 44 T120 26 T180 18 L220 10"
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="2"
                />
              </svg>
            </div>
            {/* Floating Mini AI Tutor Window */}
            <div className="absolute right-1 bottom-1 w-28 rounded-lg bg-white border border-[#FBCFE8] shadow-md p-1.5">
              <div className="flex items-center gap-1 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[7px] font-bold text-[#1E293B]">
                  Edu AI Tutor
                </span>
              </div>
              <div className="h-2 w-full rounded bg-[#FCE7F3]/80 mb-1" />
              <div className="h-2 w-4/5 rounded bg-slate-100" />
            </div>
          </div>
        </div>
      )}

      {id === "formpulse" && (
        <div className="absolute inset-0 bg-[#EFF4F9] flex items-center justify-center p-2">
          <svg viewBox="0 0 320 160" className="w-full h-full" aria-hidden="true">
            <path d="M88 80 C120 80 116 44 146 44" stroke="#94A3B8" strokeWidth="1.6" fill="none" />
            <path d="M88 80 C120 80 116 116 146 116" stroke="#94A3B8" strokeWidth="1.6" fill="none" />
            <path d="M214 44 C242 44 238 80 256 80" stroke="#94A3B8" strokeWidth="1.6" fill="none" />
            <path d="M214 116 C242 116 238 80 256 80" stroke="#94A3B8" strokeWidth="1.6" fill="none" />
            <rect x="18" y="64" width="70" height="32" rx="8" fill="#FFFFFF" stroke="#F472B6" strokeWidth="1.3" />
            <text x="53" y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1E293B">FormPulse</text>
            <rect x="146" y="28" width="68" height="32" rx="8" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.2" />
            <text x="180" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#166534">AI Logic</text>
            <rect x="146" y="100" width="68" height="32" rx="8" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="180" y="119" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1D4ED8">Chat Widget</text>
            <rect x="256" y="64" width="54" height="32" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.2" />
            <text x="283" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E">Deploy</text>
          </svg>
        </div>
      )}

      {id === "etuition" && (
        <div className="absolute inset-0 bg-[#FFFDFC] p-2.5 flex gap-2">
          <div className="w-14 rounded-lg bg-[#1E293B] p-1.5 flex flex-col gap-1.5">
            <div className="h-2 w-8 rounded bg-[#F472B6]" />
            <div className="h-1.5 w-9 rounded bg-slate-600" />
            <div className="h-1.5 w-7 rounded bg-slate-700" />
            <div className="h-1.5 w-10 rounded bg-slate-700" />
          </div>
          <div className="flex-1 flex flex-col gap-1.5">
            <div className="rounded-lg bg-gradient-to-r from-[#FCE7F3] to-[#FFF1F5] border border-[#FBCFE8] px-2.5 py-1.5 flex items-center justify-between">
              <span className="text-[9px] font-bold text-[#831843]">
                E Tuition Bd • Live Matching
              </span>
              <span className="rounded-full bg-white px-1.5 py-0.5 text-[7px] font-semibold text-[#BE185D]">
                MERN
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 flex-1">
              <div className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col justify-between">
                <div className="text-[8.5px] font-bold text-[#1E293B]">
                  Math &amp; Physics
                </div>
                <div className="text-[7px] text-slate-500">
                  Dhaka • Verified Tutor ★ 4.9
                </div>
              </div>
              <div className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col justify-between">
                <div className="text-[8.5px] font-bold text-[#1E293B]">
                  CS &amp; Web Dev
                </div>
                <div className="text-[7px] text-slate-500">
                  Online • Firebase Auth ★ 5.0
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {id === "doctor" && (
        <div className="absolute inset-0 bg-[#E6F2FB] p-2.5 flex gap-2">
          <div className="w-16 rounded-lg bg-[#0F172A] p-2 flex flex-col items-center justify-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-sky-200 flex items-center justify-center text-xs">
              🩺
            </div>
            <div className="h-1.5 w-10 rounded bg-slate-500" />
            <div className="h-1.5 w-8 rounded bg-sky-400/70" />
          </div>
          <div className="flex-1 rounded-lg bg-white border border-sky-100 p-2 flex flex-col justify-between shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-[#1E293B]">
                Doctor Tracker • Queue #14
              </span>
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-1.5 py-0.5 text-[7px] font-semibold">
                On Time
              </span>
            </div>
            <div className="space-y-1">
              <div className="h-2 w-full rounded bg-slate-100" />
              <div className="h-2 w-4/5 rounded bg-sky-100" />
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-[#F472B6]" />
            </div>
          </div>
        </div>
      )}

      {id === "dourao" && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF7FA] via-[#FFFFFF] to-[#FDF2F8] p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-bold text-[#1E293B]">
              Dourao Platform
            </span>
            <span className="rounded-full bg-[#FCE7F3] px-2 py-0.5 text-[7px] font-semibold text-[#9D174D]">
              Responsive UI
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { n: "01", t: "Dispatch" },
              { n: "02", t: "Live Route" },
              { n: "03", t: "Delivered" },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-lg bg-white border border-[#FBCFE8]/80 p-2 text-center shadow-2xs"
              >
                <div className="text-[9px] font-bold text-[#BE185D]">
                  {step.n}
                </div>
                <div className="text-[8px] font-semibold text-[#334155]">
                  {step.t}
                </div>
              </div>
            ))}
          </div>
          <div className="h-3 rounded-full bg-[#FCE7F3]/60 border border-[#FBCFE8]/70" />
        </div>
      )}

      </div>

      {/* Realistic Watercolor Sakura Corner Sprays Framing Top-Left & Top-Right of Preview */}
      {showSpray && cardSpraySrc ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-3 -left-3 z-20 w-16 h-14"
          >
            <Image
              src={cardSpraySrc}
              alt=""
              fill
              quality={95}
              sizes="64px"
              onError={() => setSprayFailed(true)}
              className="object-contain object-left-top"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-3 -right-3 z-20 w-16 h-14 -scale-x-100"
          >
            <Image
              src={cardSpraySrc}
              alt=""
              fill
              quality={95}
              sizes="64px"
              className="object-contain object-left-top"
            />
          </div>
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute -top-2 -left-2 z-20 opacity-85 pointer-events-none"
          >
            <SakuraBlossomGlyph size={28} />
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-2 -right-2 z-20 opacity-85 pointer-events-none"
          >
            <SakuraBlossomGlyph size={26} />
          </div>
        </>
      )}
    </div>
  );
}
