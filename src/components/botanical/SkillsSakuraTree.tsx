"use client";

import { useState } from "react";
import Image from "next/image";
import { useZenAudio } from "@/components/audio/AudioProvider";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

interface SkillNode {
  label: string;
  x: number;
  y: number;
}

interface SkillStage {
  stage: number;
  badge: string;
  badgePos: { x: number; y: number };
  isVelocityStage?: boolean;
  skills: SkillNode[];
}

const SKILL_STAGES: SkillStage[] = [
  {
    stage: 1,
    badge: "01 • Frontend Architecture",
    badgePos: { x: 20, y: 26 },
    skills: [
      { label: "React 19", x: 13, y: 34 },
      { label: "Next.js 15", x: 24, y: 34 },
      { label: "TypeScript", x: 34, y: 39 },
      { label: "Three.js / 3D Web", x: 15, y: 45 },
      { label: "Tailwind CSS", x: 28, y: 47 },
      { label: "Redux Toolkit", x: 14, y: 54 },
      { label: "GSAP", x: 27, y: 55 },
      { label: "Context API", x: 16, y: 63 },
      { label: "Responsive Web", x: 28, y: 64 },
    ],
  },
  {
    stage: 2,
    badge: "02 • Backend & Database",
    badgePos: { x: 42, y: 65 },
    skills: [
      { label: "Node.js", x: 33, y: 72 },
      { label: "MongoDB", x: 44, y: 74 },
      { label: "Express.js", x: 34, y: 80 },
      { label: "Mongoose", x: 46, y: 82 },
      { label: "PostgreSQL", x: 37, y: 87 },
      { label: "Prisma ORM", x: 48, y: 88 },
      { label: "JWT Auth", x: 56, y: 78 },
      { label: "NextAuth", x: 57, y: 85 },
    ],
  },
  {
    stage: 3,
    badge: "03 • DevOps & Infrastructure",
    badgePos: { x: 54, y: 37 },
    skills: [
      { label: "Git & GitHub", x: 48, y: 46 },
      { label: "Docker", x: 60, y: 46 },
      { label: "Vercel", x: 50, y: 54 },
      { label: "Cloudflare", x: 61, y: 54 },
      { label: "Figma", x: 54, y: 61 },
      { label: "Stripe API", x: 64, y: 62 },
      { label: "Firebase", x: 68, y: 70 },
    ],
  },
  {
    stage: 4,
    badge: "04 • AI & Agentic Tools (Velocity)",
    badgePos: { x: 82, y: 24 },
    isVelocityStage: true,
    skills: [
      { label: "Gemini 1.5", x: 86, y: 33 },
      { label: "Claude 3.5", x: 75, y: 37 },
      { label: "Cursor IDE", x: 87, y: 41 },
      { label: "Agentic AI", x: 75, y: 46 },
      { label: "Google Antigravity", x: 86, y: 49 },
      { label: "Prompt Engineering", x: 84, y: 57 },
      { label: "ChatGPT", x: 76, y: 62 },
    ],
  },
];

interface SkillsSakuraTreeProps {
  treeSrc: string | null;
}

/**
 * Full-bleed Interactive Blooming Skills Tree anchored flush to the bottom-left
 * viewport edge with no category filter buttons. Desktop places the title cleanly in
 * the open upper-center sky and aligns pills along the dual-layer sakura boughs;
 * mobile & tablet present a clean vertical progression stem with zero overlap.
 */
export function SkillsSakuraTree({ treeSrc }: SkillsSakuraTreeProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const { playZenChime } = useZenAudio();

  const showImage = Boolean(treeSrc) && !imageFailed;

  const HeaderContent = (
    <>
      <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#E2D6CE] shadow-xs px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#475569] uppercase mb-3">
        <span className="text-[#EC4899]">✦</span>
        <span>INTERACTIVE BLOOMING SKILLS TREE</span>
      </div>

      <h2
        className="font-bold text-[#1E293B] text-4xl sm:text-5xl xl:text-[54px] leading-[1.06] mb-2.5"
        style={{ fontFamily: "var(--font-caveat)" }}
      >
        Technical Expertise &amp; AI Tools
      </h2>

      <p className="text-xs sm:text-sm xl:text-[15px] text-[#64748B] max-w-xl mx-auto leading-relaxed">
        Skills blooming naturally from my engineering tree — each blossom
        representing a technology I steer • 技術の開花
      </p>
    </>
  );

  return (
    <section
      id="skills"
      className="relative w-full pt-10 lg:pt-6 pb-12 lg:pb-6 scroll-mt-16"
    >
      {/* Warm soft blush ambient wash on the right side matching the mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-0 top-[14%] w-[46%] h-[74%]"
        style={{
          background:
            "radial-gradient(circle at 65% 50%, rgba(251,207,232,0.34) 0%, rgba(253,186,116,0.14) 44%, transparent 74%)",
        }}
      />

      {/* Mobile & Tablet Header */}
      <div className="lg:hidden text-center w-[92%] max-w-2xl mx-auto mb-8">
        {HeaderContent}
      </div>

      {/* Desktop Full-Bleed Sakura Tree Canvas (trunk flush to bottom-left viewport edge) */}
      <div className="hidden lg:block relative w-full aspect-[2205/1390] select-none">
        {/* Centered Header sitting inside the open upper-center sky */}
        <div className="absolute top-[3.5%] left-[53%] -translate-x-1/2 z-30 w-[44%] text-center pointer-events-none">
          {HeaderContent}
        </div>

        {/* Warm golden-pink glow behind Stage 04 full-bloom blossoms */}
        <div
          aria-hidden="true"
          className="absolute right-[2%] top-[24%] w-[32%] h-[46%] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(253,186,116,0.30) 0%, rgba(244,114,182,0.22) 48%, transparent 74%)",
          }}
        />

        {/* Dual-Layer Full-Bleed Cherry Blossom Tree Artwork */}
        <div className="absolute inset-0 pointer-events-none">
          {showImage && treeSrc ? (
            <Image
              src={treeSrc}
              alt="Full-bleed Japanese cherry blossom skills tree with layered blooming boughs"
              fill
              quality={95}
              sizes="100vw"
              onError={() => setImageFailed(true)}
              className="object-contain object-left-bottom"
            />
          ) : (
            <svg
              viewBox="0 0 1237 756"
              className="w-full h-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M40 756C55 600 95 495 190 420C325 315 560 280 860 320C980 335 1070 300 1160 250"
                stroke="#6D5043"
                strokeWidth="26"
                strokeLinecap="round"
              />
              <path
                d="M150 450C120 310 95 190 65 90"
                stroke="#6D5043"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M270 390C380 460 510 535 670 575"
                stroke="#6D5043"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>

        {/* Stage Badges & Skill Blossom Pills */}
        {SKILL_STAGES.map((stageGroup) => (
          <div key={stageGroup.stage}>
            <div
              style={{
                left: `${stageGroup.badgePos.x}%`,
                top: `${stageGroup.badgePos.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              className={`absolute z-20 whitespace-nowrap rounded-full px-4 py-1.5 text-xs xl:text-[13px] font-bold shadow-sm border ${
                stageGroup.isVelocityStage
                  ? "bg-[#FFF3EA]/95 border-[#F59E0B]/40 text-[#4C1D3D] shadow-[0_6px_22px_rgba(244,114,182,0.22)]"
                  : "bg-[#F4EDE7]/95 border-[#DFD2C7] text-[#334155]"
              }`}
            >
              {stageGroup.badge}
            </div>

            {stageGroup.skills.map((skill, sIdx) => {
              const isSelected = activeSkill === skill.label;
              return (
                <button
                  key={skill.label}
                  type="button"
                  onClick={() => {
                    playZenChime(sIdx);
                    setActiveSkill((prev) =>
                      prev === skill.label ? null : skill.label
                    );
                  }}
                  onMouseEnter={() => playZenChime(sIdx + stageGroup.stage)}
                  style={{
                    left: `${skill.x}%`,
                    top: `${skill.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className={`absolute z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs xl:text-[13px] font-semibold transition-transform duration-150 hover:scale-[1.06] cursor-pointer ${
                    isSelected
                      ? "bg-[#FCE7F3] border border-[#EC4899] text-[#4C1D3D] shadow-[0_6px_22px_rgba(236,72,153,0.3)]"
                      : "bg-white/92 border border-[#FBCFE8] text-[#1E293B] shadow-[0_5px_16px_rgba(244,114,182,0.16)] hover:bg-[#FFF5F7] hover:border-[#F472B6] hover:shadow-[0_8px_24px_rgba(244,114,182,0.28)]"
                  }`}
                >
                  <span>{skill.label}</span>
                  <span aria-hidden="true" className="text-[11px]">
                    🌸
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Mobile & Tablet Vertical Sakura Progression Stem (<1024px) */}
      <div className="lg:hidden relative w-[92%] max-w-2xl mx-auto pl-7 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-4 before:bottom-4 before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-[#7A5C4D]/60 before:via-[#F472B6]/60 before:to-[#FBCFE8]">
        {SKILL_STAGES.map((stageGroup) => (
          <div
            key={stageGroup.stage}
            className="relative sakura-glass p-5 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -left-[29px] top-6 w-6 h-6 rounded-full bg-white border border-[#FBCFE8] flex items-center justify-center shadow-sm"
            >
              <SakuraBlossomGlyph size={16} />
            </div>

            <h3 className="text-sm sm:text-base font-bold text-[#1E293B] mb-3">
              {stageGroup.badge}
            </h3>

            <div className="flex flex-wrap gap-2">
              {stageGroup.skills.map((skill, sIdx) => (
                <button
                  key={skill.label}
                  type="button"
                  onClick={() => playZenChime(sIdx)}
                  className="sakura-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:scale-[1.04] hover:border-[#F472B6] transition-transform cursor-pointer"
                >
                  <span>{skill.label}</span>
                  <span aria-hidden="true">🌸</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
