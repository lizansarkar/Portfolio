import React from "react";
import type { ProjectPreviewId } from "@/data/projects";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

interface ProjectPreviewArtworkProps {
  id: ProjectPreviewId;
  title: string;
}

/**
 * Crisp custom vector UI preview framed by delicate corner sakura blossoms,
 * giving every project card an authentic interactive software preview with zero image bloat.
 */
export function ProjectPreviewArtwork({
  id,
  title,
}: ProjectPreviewArtworkProps) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#FBCFE8]/70 bg-gradient-to-br from-[#FFF9FB] via-[#FDF6F8] to-[#F8FAFC]"
      aria-label={`${title} interface preview`}
    >
      {/* Tailored Miniature Product Scene */}
      {id === "viewroom" && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#EDE9E3] via-[#F7F3ED] to-[#E6DDD3] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#1E293B] shadow-xs">
              360° Spatial Tour
            </span>
            <span className="rounded-full bg-[#FCE7F3]/90 px-2 py-0.5 text-[10px] font-semibold text-[#9D174D]">
              WebGL • AI Guide
            </span>
          </div>
          {/* Architectural 3D room perspective lines */}
          <svg
            viewBox="0 0 320 120"
            className="w-full h-24 opacity-90"
            aria-hidden="true"
          >
            <polygon points="35,12 285,12 245,86 75,86" fill="#FAF6F0" stroke="#CBD5E1" strokeWidth="1.2" />
            <polygon points="75,86 245,86 305,118 15,118" fill="#E8DFD5" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="112" y="26" width="96" height="44" rx="2" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="1" />
            <rect x="108" y="72" width="104" height="16" rx="4" fill="#CBD5E1" />
            <circle cx="160" cy="48" r="10" fill="#F472B6" fillOpacity="0.22" stroke="#EC4899" strokeWidth="1.2" />
            <circle cx="160" cy="48" r="3" fill="#EC4899" />
            <circle cx="226" cy="78" r="7" fill="#F472B6" fillOpacity="0.2" stroke="#EC4899" strokeWidth="1" />
          </svg>
        </div>
      )}

      {id === "eduportal" && (
        <div className="absolute inset-0 p-3 bg-gradient-to-br from-[#F8FAFC] to-[#FCE7F3]/45 flex gap-2.5">
          <div className="w-16 rounded-xl bg-[#1E293B] p-2 flex flex-col gap-1.5">
            <div className="h-2 w-8 rounded bg-[#F472B6]" />
            <div className="h-1.5 w-10 rounded bg-slate-600 mt-1" />
            <div className="h-1.5 w-9 rounded bg-slate-700" />
            <div className="h-1.5 w-11 rounded bg-slate-700" />
            <div className="h-1.5 w-8 rounded bg-slate-700" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded-lg bg-white p-1.5 shadow-xs border border-slate-100">
                <div className="text-[9px] text-slate-400">Students</div>
                <div className="text-xs font-bold text-[#1E293B]">1,280</div>
              </div>
              <div className="rounded-lg bg-white p-1.5 shadow-xs border border-slate-100">
                <div className="text-[9px] text-slate-400">Classes</div>
                <div className="text-xs font-bold text-[#1E293B]">42</div>
              </div>
              <div className="rounded-lg bg-white p-1.5 shadow-xs border border-slate-100">
                <div className="text-[9px] text-slate-400">AI Help</div>
                <div className="text-xs font-bold text-[#BE185D]">Live</div>
              </div>
            </div>
            <div className="flex-1 rounded-xl bg-white p-2 border border-slate-100 flex items-end gap-1.5">
              {[42, 68, 54, 84, 72, 92, 78].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#F472B6]/60 to-[#93C5FD]/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {id === "formpulse" && (
        <div className="absolute inset-0 p-3 bg-gradient-to-br from-[#F8FAFC] via-[#FFF5F7] to-[#EFF6FF] flex items-center justify-center">
          <div className="w-full max-w-[240px] rounded-xl bg-white/95 border border-[#FBCFE8] p-2.5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#1E293B]">
                FormPulse Builder
              </span>
              <span className="rounded-full bg-[#DCFCE7] px-1.5 py-0.5 text-[8px] font-semibold text-[#166534]">
                AI Copilot
              </span>
            </div>
            <div className="h-5 rounded-md bg-slate-50 border border-slate-200 px-2 flex items-center text-[9px] text-slate-400">
              Full Name • Required
            </div>
            <div className="h-5 rounded-md bg-[#FFF5F7] border border-[#FBCFE8] px-2 flex items-center justify-between text-[9px] text-[#9D174D]">
              <span>Project Scope</span>
              <span>✦ AI Suggest</span>
            </div>
            <div className="h-4 w-20 rounded-full bg-gradient-to-r from-[#FCE7F3] to-[#FBCFE8] mx-auto" />
          </div>
        </div>
      )}

      {id === "etuition" && (
        <div className="absolute inset-0 p-3 bg-gradient-to-br from-[#FFFDFB] via-[#FFF5F7] to-[#FEF3C7]/40 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#1E293B] border border-[#FBCFE8]">
              E Tuition Bd
            </span>
            <span className="text-[9px] font-semibold text-[#BE185D]">
              MERN + Firebase Live
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white p-2 border border-slate-100 shadow-xs">
              <div className="h-2 w-12 rounded bg-[#F9A8D4] mb-1.5" />
              <div className="text-[10px] font-bold text-[#1E293B]">Math &amp; Physics</div>
              <div className="text-[8px] text-slate-500">Dhaka • Verified Tutor</div>
            </div>
            <div className="rounded-xl bg-white p-2 border border-slate-100 shadow-xs">
              <div className="h-2 w-10 rounded bg-[#93C5FD] mb-1.5" />
              <div className="text-[10px] font-bold text-[#1E293B]">CS &amp; Web Dev</div>
              <div className="text-[8px] text-slate-500">Remote • Instant Match</div>
            </div>
          </div>
        </div>
      )}

      {id === "doctor" && (
        <div className="absolute inset-0 p-3 bg-gradient-to-br from-[#F0F9FF] via-[#F8FAFC] to-[#FFF5F7] flex gap-2.5">
          <div className="w-16 rounded-xl bg-white p-2 border border-sky-100 flex flex-col items-center justify-center gap-1">
            <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center text-xs">
              🩺
            </div>
            <div className="h-1.5 w-9 rounded bg-slate-300" />
            <div className="h-1.5 w-7 rounded bg-sky-300" />
          </div>
          <div className="flex-1 rounded-xl bg-white p-2.5 border border-sky-100 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#1E293B]">
                Live Queue #14
              </span>
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-1.5 py-0.5 text-[8px] font-semibold">
                On Time
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-[#F472B6]" />
              </div>
              <div className="flex justify-between text-[8px] text-slate-500">
                <span>09:30 AM Slot</span>
                <span>Est. Wait: 8m</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {id === "dourao" && (
        <div className="absolute inset-0 p-3 bg-gradient-to-br from-[#FFF5F7] via-[#FFFFFF] to-[#FDF2F8] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#1E293B]">
              Dourao Express UI
            </span>
            <span className="rounded-full bg-[#FCE7F3] px-2 py-0.5 text-[8px] font-semibold text-[#9D174D]">
              60 FPS Mobile
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {["Dispatch", "Live Route", "Delivered"].map((step, idx) => (
              <div
                key={step}
                className="rounded-lg bg-white border border-[#FBCFE8]/70 p-2 text-center shadow-xs"
              >
                <div className="text-[9px] font-bold text-[#BE185D]">
                  0{idx + 1}
                </div>
                <div className="text-[9px] font-medium text-[#334155]">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtle corner sakura accents matching the mockup cards */}
      <div
        aria-hidden="true"
        className="absolute -top-1.5 -left-1.5 opacity-80 pointer-events-none"
      >
        <SakuraBlossomGlyph size={28} />
      </div>
      <div
        aria-hidden="true"
        className="absolute -top-1.5 -right-1.5 opacity-80 pointer-events-none"
      >
        <SakuraBlossomGlyph size={26} />
      </div>
    </div>
  );
}
