"use client";

import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";
import { useZenAudio } from "@/components/audio/AudioProvider";

interface AIWorkflowSectionProps {
  branchSrc: string | null;
}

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
];

/**
 * AI Workflow section showcasing Lizan's 4-stage AI steering methodology
 * and Traditional vs. AI-Directed engineering velocity metrics.
 */
export function AIWorkflowSection({ branchSrc }: AIWorkflowSectionProps) {
  const { playZenChime } = useZenAudio();

  return (
    <section
      id="ai-workflow"
      className="relative py-20 sm:py-28 overflow-hidden scroll-mt-16"
    >
      {/* Top-Right Sakura Branch behind workflow cards */}
      <div className="absolute -top-6 right-0 w-[86vw] sm:w-[62vw] lg:w-[50vw] max-w-[700px] h-[380px] sm:h-[480px] pointer-events-none z-10">
        <ParallaxBranch
          src={branchSrc}
          alt="Flowering cherry blossom branch behind AI workflow"
          variant="workflow"
          anchor="top-right"
          parallaxOffset={36}
          className="h-full w-full"
          imageClassName="object-right-top"
        />
      </div>

      <div className="relative z-20 mx-auto w-[94%] max-w-6xl">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <h2
            className="font-bold text-[#1E293B] text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            How I Steer AI:
            <span className="block">My Unfair Advantage</span>
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Directing AI tools to solve real engineering problems 5x–10x faster
            • AIを導く思考プロセス
          </p>
        </div>

        {/* Top 4 Connected Workflow Cards */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {WORKFLOW_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.code}
              onMouseEnter={() => playZenChime(idx)}
              className="group relative sakura-glass p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_12px_34px_rgba(244,114,182,0.16)] cursor-pointer"
            >
              {/* Connector stem on desktop between cards */}
              {idx < WORKFLOW_PILLARS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute top-1/2 -right-5 w-5 z-30 pointer-events-none"
                >
                  <span className="w-full border-t-2 border-dotted border-[#F472B6]/45" />
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <SakuraBlossomGlyph
                  size={28}
                  className="transition-transform duration-300 group-hover:rotate-12"
                />
                <span
                  aria-hidden="true"
                  className="inline-block w-3 h-4 rounded-full bg-gradient-to-b from-[#FCE7F3] to-[#F9A8D4] rotate-45 opacity-80"
                />
              </div>

              <h3 className="text-sm sm:text-base font-bold text-[#1E293B] mb-1.5">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Wide Velocity Comparison Box */}
        <div className="sakura-glass relative overflow-hidden p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -top-6 -right-4 opacity-15 pointer-events-none"
          >
            <SakuraBlossomGlyph size={140} />
          </div>

          <div className="mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-[#1E293B]">
              Traditional Dev vs. My AI-Directed Workflow
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Visualizing velocity &amp; quality acceleration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative rounded-2xl bg-white/65 border border-[#FBCFE8]/75 p-4 sm:p-5 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute right-3 top-3 opacity-35"
              >
                <SakuraBlossomGlyph size={24} />
              </div>
              <p className="text-sm sm:text-base font-bold text-[#1E293B] mb-1">
                ViewRoom 360° Spatial Architecture
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#334155]">
                4 Weeks (Traditional) → 6 Days (AI-Directed) •{" "}
                <span className="font-bold text-[#BE185D]">5x Faster</span>
              </p>
            </div>

            <div className="relative rounded-2xl bg-white/65 border border-[#FBCFE8]/75 p-4 sm:p-5 overflow-hidden">
              <p className="text-sm sm:text-base font-bold text-[#1E293B] mb-1">
                System Engineering &amp; Testing
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#334155]">
                70% Automated Generation,{" "}
                <span className="font-bold text-[#BE185D]">
                  100% Human-Verified Quality
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
