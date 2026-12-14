"use client";

import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { type PetalDropOrigin } from "@/components/botanical/SakuraPetalDropLayer";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

interface StorySectionProps {
  branchSrc: string | null;
  dropPetalSrc?: string | null;
}

const STORY_DROP_ORIGINS: readonly PetalDropOrigin[] = [
  {
    left: "24%",
    top: "62%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "right-a",
    delay: "1.2s",
  },
  {
    left: "56%",
    top: "68%",
    sizeClass: "w-3.5 h-3.5 sm:w-4 sm:h-4",
    arc: "right-b",
    delay: "6.4s",
    desktopOnly: true,
  },
];

const STORY_PILLS = [
  "Full-Stack Engineer",
  "AI Workflow Architect",
  "Open Source",
  "10x Engineering",
];

const MILESTONES = [
  {
    title: "April 2026 – June 2026 • Front-End Developer — Omnimate",
    desc: "Built responsive React/Next.js interfaces, integrated RESTful APIs, optimized rendering performance, and delivered clean TypeScript state architecture.",
  },
  {
    title: "2025–2026 • Full-Stack & Spatial Web Architect",
    desc: "Architected ViewRoom 360°, EduPortal, FormPulse, E Tuition Bd, and Doctor Tracker using AI-directed workflows at 5x–10x velocity.",
  },
  {
    title: "Education • Dinajpur Government College & Full-Stack Training",
    desc: "HSC in Computer & Technology in Business (GPA 4.48 / 5.00) alongside intensive production MERN & Next.js engineering systems.",
  },
];

/**
 * Story section combining a top-left drifting sakura branch with a 2-column
 * philosophy narrative and sakura-dot experience timeline.
 */
export function StorySection({
  branchSrc,
  dropPetalSrc = null,
}: StorySectionProps) {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 scroll-mt-16"
    >
      {/* Top-Left Botanical Branch */}
      <div className="absolute top-6 left-0 w-[85vw] sm:w-[58vw] lg:w-[46vw] max-w-[660px] h-[380px] sm:h-[460px] pointer-events-none z-10">
        <ParallaxBranch
          src={branchSrc}
          alt="Japanese cherry blossom branch emerging from top left"
          variant="story"
          anchor="top-left"
          parallaxOffset={34}
          petalSrc={dropPetalSrc}
          dropOrigins={STORY_DROP_ORIGINS}
          className="h-full w-full"
          imageClassName="object-left-top"
        />
      </div>

      <div className="relative z-20 mx-auto w-[94%] max-w-6xl">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <h2
            className="font-bold text-[#1E293B] text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            My Story:
            <span className="block">Steering the Next Era of Web</span>
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-xl mx-auto leading-relaxed">
            From foundational full-stack architecture to directing AI at 10x
            velocity
          </p>
        </div>

        {/* 2-Column Frosted Glass Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          {/* Left Card: The Human Behind the AI */}
          <article className="sakura-glass relative overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-5 opacity-15 pointer-events-none"
            >
              <SakuraBlossomGlyph size={132} />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-3">
                The Human Behind the AI
              </h3>
              <p className="text-sm sm:text-base font-bold text-[#1E293B] mb-3">
                Lotifur Rahman (Lizan)
              </p>
              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed mb-4">
                I believe AI doesn&apos;t replace developers—it amplifies those
                who know how to direct it. With strong full-stack engineering
                fundamentals in React, Next.js, TypeScript, and Three.js, I
                combine human creativity and architectural intent with agentic
                AI tooling (Cursor, Claude, Gemini) to build and ship robust web
                applications up to 10x faster.
              </p>
              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed mb-6">
                My philosophy is simple: master the core engineering, understand
                the business problem, and orchestrate intelligent workflows that
                move ideas into reality without compromising quality.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {STORY_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="sakura-pill px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#4C1D3D] bg-[#FCE7F3]/75 hover:bg-[#FCE7F3] transition-colors cursor-pointer"
                >
                  {pill}
                </span>
              ))}
            </div>
          </article>

          {/* Right Card: Experience & Milestones */}
          <article className="sakura-glass relative overflow-hidden p-6 sm:p-8">
            {/* Delicate corner blossom twig motif */}
            <div
              aria-hidden="true"
              className="absolute top-2 right-3 flex items-center gap-1 opacity-75 pointer-events-none"
            >
              <SakuraBlossomGlyph size={28} />
              <SakuraBlossomGlyph size={20} className="-mt-4" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-6">
              Experience &amp; Milestones
            </h3>

            <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#F472B6]/60 before:via-[#FBCFE8] before:to-[#F472B6]/30">
              {MILESTONES.map((item) => (
                <div key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#F9A8D4] border-2 border-white shadow-[0_0_0_3px_rgba(244,114,182,0.18)]"
                  />
                  <h4 className="text-sm sm:text-base font-bold text-[#1E293B] mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#334155]/90 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
