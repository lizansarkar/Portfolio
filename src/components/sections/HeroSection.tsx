"use client";

import { useState } from "react";
import { FileText, X } from "lucide-react";
import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";
import { useZenAudio } from "@/components/audio/AudioProvider";

interface HeroSectionProps {
  branchSrc: string | null;
}

const STEER_STEPS = [
  {
    num: "01",
    title: "Architecting Intent",
    desc: "System design, data contracts & UX boundaries crafted first by human engineering.",
    accent: "petal",
  },
  {
    num: "02",
    title: "AI-Guided Implementation",
    desc: "Steering Cursor, Claude & Gemini to ship modular typed code at 5x–10x velocity.",
    accent: "blossom",
  },
  {
    num: "03",
    title: "Human Quality & Optimization",
    desc: "Manual security audits, GPU animation tuning & Core Web Vitals verification.",
    accent: "blossom",
  },
] as const;

/**
 * Opening Zen Hero section with top-right drifting sakura branch, Caveat display typography,
 * Resume modal preview, and bottom "How I Steer AI" quick-navigation strip.
 */
export function HeroSection({ branchSrc }: HeroSectionProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const { playZenChime } = useZenAudio();

  const scrollTo = (id: string) => {
    playZenChime(0);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-12 overflow-hidden"
    >
      {/* Top-Right Layered Botanical Sakura Branch */}
      <div className="absolute -top-6 right-0 w-[92vw] sm:w-[68vw] lg:w-[58vw] max-w-[820px] h-[420px] sm:h-[520px] lg:h-[600px] pointer-events-none z-10">
        <ParallaxBranch
          src={branchSrc}
          alt="Japanese cherry blossom branch emerging from top right"
          variant="hero"
          anchor="top-right"
          parallaxOffset={45}
          priority
          className="h-full w-full"
          imageClassName="object-right-top"
        />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-20 mx-auto w-[94%] max-w-6xl pt-4 sm:pt-10 lg:pt-14">
        <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
          <div className="inline-flex items-center gap-2 sakura-pill px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#475569] uppercase mb-5">
            <span className="text-[#EC4899]">✦</span>
            <span>JAPANESE ZEN × AGENTIC AI WORKFLOWS</span>
          </div>

          <h1
            className="font-bold text-[#1E293B] text-5xl sm:text-6xl md:text-7xl leading-[1.06] tracking-tight mb-5"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Bringing Human Ideas to Life{" "}
            <span className="block">10x Faster with AI</span>
          </h1>

          <p className="text-base sm:text-lg text-[#334155] font-medium mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Lotifur Rahman (Lizan) — Full-Stack Developer &amp; AI Workflow
            Architect
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="sakura-cta inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm sm:text-base font-semibold cursor-pointer"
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
              className="sakura-pill inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-[#1E293B] hover:border-[#F472B6] hover:bg-white transition-all cursor-pointer"
            >
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Preview Strip: HOW I STEER AI */}
      <div className="relative z-20 mx-auto w-[94%] max-w-6xl mt-12 sm:mt-16">
        <div className="sakura-glass relative overflow-hidden p-5 sm:p-7">
          {/* Subtle sakura watermark top-right */}
          <div
            aria-hidden="true"
            className="absolute -top-6 -right-6 opacity-15 pointer-events-none"
          >
            <SakuraBlossomGlyph size={140} />
          </div>

          <div className="mb-4">
            <h2 className="text-sm sm:text-base font-bold tracking-wider uppercase text-[#1E293B]">
              HOW I STEER AI
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              AIを導く方法 — 5x to 10x Velocity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STEER_STEPS.map((step, index) => (
              <button
                key={step.num}
                type="button"
                onClick={() => scrollTo("ai-workflow")}
                onMouseEnter={() => playZenChime(index)}
                className="group relative text-left rounded-2xl bg-white/65 hover:bg-white/90 border border-[#FBCFE8]/70 hover:border-[#F472B6]/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(244,114,182,0.14)] cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[#9D174D]/80">
                    {step.num}
                  </span>
                  <span
                    aria-hidden="true"
                    className="opacity-75 group-hover:scale-110 transition-transform"
                  >
                    <SakuraBlossomGlyph size={18} />
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#1E293B] mb-1">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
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
            className="sakura-glass relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFF9FB]/95 p-6 sm:p-8 shadow-2xl border border-[#FBCFE8]"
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
                className="p-2 rounded-full bg-white/80 border border-[#FBCFE8] text-[#475569] hover:text-[#1E293B] cursor-pointer"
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
                <div className="rounded-2xl bg-white/80 border border-[#FBCFE8]/60 p-3.5">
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
                <div className="rounded-2xl bg-white/80 border border-[#FBCFE8]/60 p-3.5">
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
                <div className="flex gap-2.5">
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
        </div>
      )}
    </section>
  );
}
