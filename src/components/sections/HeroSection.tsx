"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText, X } from "lucide-react";
import {
  SakuraBlossomGlyph,
  SakuraFallbackArt,
} from "@/components/botanical/SakuraFallbackArt";
import { SakuraCardSprays } from "@/components/ui/SakuraCardSprays";
import { useZenAudio } from "@/components/audio/AudioProvider";

interface HeroSectionProps {
  branchSrc: string | null;
  cardSpraySrc?: string | null;
}

const STEER_STEPS = [
  {
    num: "01",
    title: "Architecting Intent",
    desc: "System design, data contracts & UX boundaries crafted first by human engineering.",
    isPetal: true,
  },
  {
    num: "02",
    title: "AI-Guided Implementation",
    desc: "Steering Cursor, Claude & Gemini to ship modular typed code at 5x–10x velocity.",
    isPetal: false,
  },
  {
    num: "03",
    title: "Human Quality & Optimization",
    desc: "Manual security audits, GPU animation tuning & Core Web Vitals verification.",
    isPetal: false,
  },
] as const;

/**
 * Hero section matching the Japanese Zen Sakura mockup 1:1:
 * Flush top-right dual-layer realistic sakura branch passing gracefully behind
 * the floating navbar, Caveat display heading, glowing CTAs, and HOW I STEER AI strip.
 */
export function HeroSection({
  branchSrc,
  cardSpraySrc = null,
}: HeroSectionProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [branchFailed, setBranchFailed] = useState(false);
  const { playZenChime } = useZenAudio();

  const scrollTo = (id: string) => {
    playZenChime(0);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showBranchImage = Boolean(branchSrc) && !branchFailed;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden"
    >
      {/* Top-Right Dual-Layer Realistic Sakura Branch (flush top:0 right:0 behind navbar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 right-0 z-10 w-[96vw] sm:w-[74vw] lg:w-[60vw] max-w-[880px] aspect-[1032/685] opacity-35 md:opacity-100"
      >
        {showBranchImage && branchSrc ? (
          <Image
            src={branchSrc}
            alt="Dual-layer Japanese cherry blossom branch emerging from top right"
            fill
            priority
            quality={95}
            sizes="(max-width: 768px) 96vw, 60vw"
            onError={() => setBranchFailed(true)}
            className="object-contain object-right-top"
          />
        ) : (
          <SakuraFallbackArt variant="hero" />
        )}
      </div>

      {/* Main Left-Aligned Hero Copy */}
      <div className="relative z-20 mx-auto w-[92%] max-w-[1160px] pt-8 sm:pt-12 lg:pt-16">
        <div className="max-w-[600px] text-center md:text-left mx-auto md:mx-0">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-[#E2D6CE] shadow-[0_2px_10px_rgba(244,114,182,0.08)] px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#475569] uppercase mb-5">
            <span className="text-[#64748B]">✦</span>
            <span>JAPANESE ZEN × AGENTIC AI WORKFLOWS</span>
          </div>

          <h1
            className="font-bold text-[#1E293B] text-[46px] sm:text-6xl lg:text-[66px] leading-[1.03] tracking-tight mb-4"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Bringing Human Ideas to Life
            <span className="block mt-1">10x Faster with AI</span>
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#334155] font-medium mb-7 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Lotifur Rahman (Lizan) — Full-Stack Developer &amp; AI Workflow
            Architect
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="sakura-cta inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-[15px] font-semibold cursor-pointer"
            >
              <span aria-hidden="true">🌸</span>
              <span>Explore AI Case Studies</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playZenChime(3);
                setResumeOpen(true);
              }}
              className="sakura-pill inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 text-sm sm:text-[15px] font-semibold text-[#1E293B] hover:border-[#F472B6] hover:bg-white transition-colors cursor-pointer"
            >
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Preview Strip: HOW I STEER AI */}
      <div className="relative z-20 mx-auto w-[92%] max-w-[1160px] mt-10 sm:mt-14">
        <div className="sakura-glass relative overflow-hidden p-5 sm:p-6">
          <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />

          {/* Delicate line-art sakura blossom watermark top-right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 120"
            className="absolute -top-2 right-2 w-40 sm:w-48 h-28 pointer-events-none opacity-25"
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

          <div className="relative z-10 mb-4">
            <h2 className="text-sm sm:text-[15px] font-bold tracking-wider uppercase text-[#1E293B]">
              HOW I STEER AI
            </h2>
            <p className="text-xs sm:text-[13px] text-[#64748B]">
              AIを導く方法 — 5x to 10x Velocity
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {STEER_STEPS.map((step, index) => (
              <button
                key={step.num}
                type="button"
                onClick={() => scrollTo("ai-workflow")}
                onMouseEnter={() => playZenChime(index)}
                className="group relative text-left rounded-2xl bg-white/75 hover:bg-white border border-[#FBCFE8]/75 hover:border-[#F472B6]/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(244,114,182,0.14)] cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[#9D174D]/80">
                    {step.num}
                  </span>
                  {step.isPetal ? (
                    <span
                      aria-hidden="true"
                      className="inline-block w-2.5 h-3.5 rounded-full bg-gradient-to-b from-[#FCE7F3] to-[#F9A8D4] rotate-45 opacity-80"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="opacity-75 group-hover:scale-110 transition-transform"
                    >
                      <SakuraBlossomGlyph size={18} />
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#1E293B] mb-1">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#64748B] leading-relaxed">
                  {step.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Resume Snapshot Modal */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 backdrop-blur-sm p-4"
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <div
            className="sakura-glass relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFF9FB] p-6 sm:p-8 shadow-2xl border border-[#FBCFE8]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#FBCFE8]/70 pb-4 mb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9D174D] mb-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>CURRICULUM VITAE SNAPSHOT</span>
                </div>
                <h2
                  id="resume-modal-title"
                  className="text-3xl font-bold text-[#1E293B]"
                  style={{ fontFamily: "var(--font-caveat)" }}
                >
                  Lotifur Rahman (Lizan)
                </h2>
                <p className="text-sm text-[#64748B]">
                  Full-Stack Developer &amp; AI Workflow Architect • Bangladesh
                  (Remote / Worldwide)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume modal"
                className="p-2 rounded-full bg-white border border-[#FBCFE8] text-[#475569] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#334155]">
              <div>
                <h3 className="font-bold text-[#1E293B] mb-1">
                  Core Engineering Focus
                </h3>
                <p className="leading-relaxed">
                  Full-stack architect specializing in Next.js 15, React 19,
                  TypeScript, Three.js spatial interfaces, Node.js, PostgreSQL,
                  and MongoDB — paired with agentic AI direction (Cursor,
                  Claude, Gemini) to ship production web software 5x–10x faster.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white border border-[#FBCFE8]/60 p-3.5">
                  <p className="font-bold text-[#1E293B] text-xs uppercase tracking-wide mb-1">
                    2026 Experience
                  </p>
                  <p className="font-semibold text-[#9D174D]">
                    Front-End &amp; Full-Stack Software Engineer Intern
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Modular React/Next.js UI systems, interactive AI widgets &amp;
                    RESTful API integrations.
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[#FBCFE8]/60 p-3.5">
                  <p className="font-bold text-[#1E293B] text-xs uppercase tracking-wide mb-1">
                    2025–2026 Builder
                  </p>
                  <p className="font-semibold text-[#9D174D]">
                    Full-Stack &amp; Spatial Web Architect
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    ViewRoom 360°, EduPortal, FormPulse, E Tuition Bd, Doctor
                    Tracker &amp; Dourao.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#64748B]">
                  lizansarkar16@gmail.com • +880 1929 562566
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setResumeOpen(false);
                    scrollTo("contact");
                  }}
                  className="sakura-cta px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Request Full PDF 🌸
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
