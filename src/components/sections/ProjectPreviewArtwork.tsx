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
 * Dimensional 3D-layered preview scenes (architectural spatial interior + floating
 * SaaS UI frames) framed by realistic 3D-shadowed watercolor sakura twig sprays.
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
        className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E2D6DC]/80 bg-[#F7F5F2] shadow-xs"
        aria-label={`${title} interface preview`}
      >
        {/* 1. ViewRoom 360°: Sunlit 3D Architectural Living Room Interior */}
        {id === "viewroom" && (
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

              {/* Perspective Walls & Ceiling */}
              <polygon points="0,0 360,0 282,42 78,42" fill="url(#vrCeiling)" />
              <polygon points="0,0 78,42 78,146 0,202" fill="#E9E2D8" />
              <polygon points="360,0 282,42 282,146 360,202" fill="#E3DBD0" />
              <rect x="78" y="42" width="204" height="104" fill="#F4EFE8" />

              {/* Warm Hardwood Floor & Woven Area Rug */}
              <polygon points="78,146 282,146 360,202 0,202" fill="url(#vrFloor)" />
              <line x1="40" y1="172" x2="320" y2="172" stroke="#B69D82" strokeOpacity="0.35" strokeWidth="0.8" />
              <line x1="18" y1="188" x2="342" y2="188" stroke="#B69D82" strokeOpacity="0.35" strokeWidth="0.8" />
              <polygon points="88,154 272,154 306,192 54,192" fill="#EFEAE3" stroke="#DDD4C9" strokeWidth="1" />

              {/* Floor-to-Ceiling Panoramic Sunlit Windows & Sheer Curtains */}
              <rect x="108" y="48" width="144" height="84" fill="url(#vrWindow)" stroke="#C6B9AA" strokeWidth="1.8" />
              <line x1="156" y1="48" x2="156" y2="132" stroke="#B8AA9B" strokeWidth="1.4" />
              <line x1="204" y1="48" x2="204" y2="132" stroke="#B8AA9B" strokeWidth="1.4" />
              <rect x="96" y="46" width="16" height="92" fill="#F7F4EF" fillOpacity="0.82" />
              <rect x="248" y="46" width="16" height="92" fill="#F7F4EF" fillOpacity="0.82" />
              <ellipse cx="180" cy="86" rx="115" ry="62" fill="url(#vrSunGlow)" />

              {/* Warm Chandelier / Pendant Fixture */}
              <line x1="180" y1="0" x2="180" y2="20" stroke="#9C8D7E" strokeWidth="1.2" />
              <path d="M164 22 Q180 14 196 22 Q180 28 164 22Z" fill="#FEF3C7" stroke="#D4A373" strokeWidth="1" />
              <circle cx="180" cy="23" r="4" fill="#FDE68A" />

              {/* Right Side TV / Console Wall Detail */}
              <polygon points="298,64 342,50 342,118 298,112" fill="#27272A" stroke="#52525B" strokeWidth="1" />
              <polygon points="292,130 348,142 348,162 292,146" fill="#B69F87" />

              {/* Left Wall Framed Artwork & Armchair Silhouette */}
              <polygon points="18,62 54,72 54,114 18,116" fill="#FFFFFF" stroke="#C4B5A5" strokeWidth="1.4" />
              <polygon points="24,69 48,77 48,108 24,109" fill="#E8D8DE" />

              {/* Plush Modern Sofa & Marble Coffee Table */}
              <rect x="104" y="136" width="152" height="10" rx="3" fill="#B5A798" fillOpacity="0.4" />
              <rect x="102" y="114" width="156" height="28" rx="6" fill="url(#vrSofa)" stroke="#D4CBC0" strokeWidth="1" />
              <rect x="108" y="102" width="144" height="16" rx="5" fill="#F4F0EA" stroke="#DCD3C8" strokeWidth="0.9" />
              <rect x="114" y="106" width="18" height="16" rx="4" fill="#E9D8DE" />
              <rect x="228" y="106" width="18" height="16" rx="4" fill="#E2E8F0" />
              <ellipse cx="180" cy="170" rx="42" ry="9" fill="#C7B9AA" fillOpacity="0.35" />
              <rect x="142" y="156" width="76" height="14" rx="5" fill="#FAF8F5" stroke="#D5CBC0" strokeWidth="1" />
              <ellipse cx="180" cy="154" rx="9" ry="4" fill="#E2D5DE" />

              {/* Spatial 360° Interactive Hotspot */}
              <circle cx="180" cy="94" r="10" fill="#EC4899" fillOpacity="0.18" stroke="#EC4899" strokeWidth="1.1" />
              <circle cx="180" cy="94" r="3" fill="#EC4899" />
            </svg>
          </div>
        )}

        {/* 2. EduPortal: Floating SaaS Dashboard Window on Soft Studio Frame */}
        {id === "eduportal" && (
          <div className="absolute inset-0 bg-[#EFE9F2] p-3 flex items-center justify-center">
            <div className="relative w-full h-full rounded-lg bg-white shadow-[0_8px_20px_rgba(15,23,42,0.12)] border border-slate-200/80 overflow-hidden flex">
              <div className="w-14 bg-[#0F172A] p-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#F472B6]" />
                    <span className="text-[7px] font-bold text-white">Edu</span>
                  </div>
                  <div className="h-1.5 w-9 rounded bg-slate-600 mt-2" />
                  <div className="h-1.5 w-8 rounded bg-slate-700" />
                  <div className="h-1.5 w-10 rounded bg-slate-700" />
                  <div className="h-1.5 w-7 rounded bg-slate-700" />
                </div>
                <div className="h-2.5 w-full rounded bg-indigo-500/35" />
              </div>

              <div className="relative flex-1 p-2 flex flex-col gap-1.5 bg-[#F8FAFC]">
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { k: "Students", v: "1,280" },
                    { k: "Courses", v: "42" },
                    { k: "Active", v: "96%" },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="rounded-md bg-white border border-slate-200/80 p-1 shadow-2xs"
                    >
                      <div className="text-[6.5px] text-slate-400">{m.k}</div>
                      <div className="text-[9.5px] font-bold text-[#0F172A]">
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex-1 rounded-md bg-white border border-slate-200/80 p-1.5">
                  <svg viewBox="0 0 200 58" className="w-full h-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="eduArea2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path d="M0 48 Q28 36 56 39 T112 22 T168 15 L200 8 L200 58 L0 58 Z" fill="url(#eduArea2)" />
                    <path d="M0 48 Q28 36 56 39 T112 22 T168 15 L200 8" fill="none" stroke="#6366F1" strokeWidth="1.8" />
                  </svg>
                </div>
                <div className="absolute right-1.5 bottom-1.5 w-24 rounded-lg bg-white border border-slate-200 shadow-md p-1.5">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[6.5px] font-bold text-[#1E293B]">
                      AI Chatbot
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded bg-indigo-50 mb-1" />
                  <div className="h-1.5 w-4/5 rounded bg-slate-100" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. FormPulse: Centered Logic Graph Studio Canvas */}
        {id === "formpulse" && (
          <div className="absolute inset-0 bg-[#EBF1F7] p-3 flex items-center justify-center">
            <div className="w-full h-full rounded-lg bg-[#F8FAFC] shadow-[0_8px_20px_rgba(15,23,42,0.09)] border border-slate-200/85 p-2 flex items-center justify-center">
              <svg viewBox="0 0 300 140" className="w-full h-full" aria-hidden="true">
                <path d="M78 70 C106 70 104 38 132 38" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
                <path d="M78 70 C106 70 104 102 132 102" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
                <path d="M196 38 C222 38 220 70 236 70" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
                <path d="M196 102 C222 102 220 70 236 70" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
                <rect x="14" y="55" width="64" height="30" rx="7" fill="#FFFFFF" stroke="#F472B6" strokeWidth="1.2" />
                <text x="46" y="73" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1E293B">FormPulse</text>
                <rect x="132" y="23" width="64" height="30" rx="7" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.1" />
                <text x="164" y="41" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#166534">AI Logic</text>
                <rect x="132" y="87" width="64" height="30" rx="7" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.1" />
                <text x="164" y="105" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#1D4ED8">Chat Widget</text>
                <rect x="236" y="55" width="52" height="30" rx="7" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.1" />
                <text x="262" y="73" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#92400E">Deploy</text>
              </svg>
            </div>
          </div>
        )}

        {/* 4. E Tuition Bd: Floating Marketplace Portal Window */}
        {id === "etuition" && (
          <div className="absolute inset-0 bg-[#F4ECEF] p-3 flex items-center justify-center">
            <div className="w-full h-full rounded-lg bg-white shadow-[0_8px_20px_rgba(15,23,42,0.11)] border border-slate-200/80 overflow-hidden flex">
              <div className="w-12 bg-[#1E293B] p-1.5 flex flex-col gap-1.5">
                <div className="h-2 w-7 rounded bg-[#F472B6]" />
                <div className="h-1.5 w-8 rounded bg-slate-600" />
                <div className="h-1.5 w-6 rounded bg-slate-700" />
                <div className="h-1.5 w-8 rounded bg-slate-700" />
              </div>
              <div className="flex-1 p-2 flex flex-col gap-1.5 bg-[#FFFDFD]">
                <div className="rounded-md bg-[#FCE7F3]/75 border border-[#FBCFE8] px-2 py-1 flex items-center justify-between">
                  <span className="text-[8.5px] font-bold text-[#831843]">
                    E Tuition Bd • Live
                  </span>
                  <span className="rounded-full bg-white px-1.5 py-0.5 text-[6.5px] font-semibold text-[#BE185D]">
                    MERN
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 flex-1">
                  <div className="rounded-md bg-white border border-slate-200/80 p-1.5 flex flex-col justify-between">
                    <div className="text-[8px] font-bold text-[#1E293B]">
                      Math &amp; Physics
                    </div>
                    <div className="text-[6.5px] text-slate-500">
                      Dhaka • Verified ★ 4.9
                    </div>
                  </div>
                  <div className="rounded-md bg-white border border-slate-200/80 p-1.5 flex flex-col justify-between">
                    <div className="text-[8px] font-bold text-[#1E293B]">
                      CS &amp; Web Dev
                    </div>
                    <div className="text-[6.5px] text-slate-500">
                      Remote • Live ★ 5.0
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. Doctor Tracker: Floating Healthcare Dashboard Window */}
        {id === "doctor" && (
          <div className="absolute inset-0 bg-[#E3EFF7] p-3 flex items-center justify-center">
            <div className="w-full h-full rounded-lg bg-white shadow-[0_8px_20px_rgba(15,23,42,0.11)] border border-sky-100 overflow-hidden flex">
              <div className="w-14 bg-[#0F172A] p-2 flex flex-col items-center justify-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-sky-200 flex items-center justify-center text-[10px]">
                  🩺
                </div>
                <div className="h-1.5 w-9 rounded bg-slate-500" />
                <div className="h-1.5 w-7 rounded bg-sky-400/75" />
              </div>
              <div className="flex-1 p-2 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-bold text-[#1E293B]">
                    Doctor Tracker • Queue #14
                  </span>
                  <span className="rounded-full bg-emerald-50 text-emerald-700 px-1.5 py-0.5 text-[6.5px] font-semibold">
                    On Time
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-slate-100" />
                  <div className="h-1.5 w-4/5 rounded bg-sky-100" />
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-[#F472B6]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Dourao: Floating Modern Web Platform Window */}
        {id === "dourao" && (
          <div className="absolute inset-0 bg-[#F7EDF1] p-3 flex items-center justify-center">
            <div className="w-full h-full rounded-lg bg-white shadow-[0_8px_20px_rgba(15,23,42,0.11)] border border-[#FBCFE8]/70 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[8.5px] font-bold text-[#1E293B]">
                  Dourao Platform
                </span>
                <span className="rounded-full bg-[#FCE7F3] px-2 py-0.5 text-[6.5px] font-semibold text-[#9D174D]">
                  60 FPS UI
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
                    className="rounded-md bg-[#FFF9FB] border border-[#FBCFE8]/80 p-1.5 text-center"
                  >
                    <div className="text-[8.5px] font-bold text-[#BE185D]">
                      {step.n}
                    </div>
                    <div className="text-[7px] font-semibold text-[#334155]">
                      {step.t}
                    </div>
                  </div>
                ))}
              </div>
              <div className="h-2.5 rounded-full bg-[#FCE7F3]/55 border border-[#FBCFE8]/65" />
            </div>
          </div>
        )}
      </div>

      {/* 3D Layered Botanical Sakura Twig Sprays Framing Top-Left & Top-Right */}
      {showSpray && cardSpraySrc ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-3.5 -left-3.5 z-20 w-24 h-16"
          >
            <Image
              src={cardSpraySrc}
              alt=""
              fill
              quality={95}
              sizes="96px"
              onError={() => setSprayFailed(true)}
              className="object-contain object-left-top"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-3.5 -right-3.5 z-20 w-24 h-16 -scale-x-100"
          >
            <Image
              src={cardSpraySrc}
              alt=""
              fill
              quality={95}
              sizes="96px"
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
