"use client";

import { useState } from "react";
import Image from "next/image";
import {
  SakuraPetalDropLayer,
  type PetalDropOrigin,
} from "@/components/botanical/SakuraPetalDropLayer";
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
    badgePos: { x: 24, y: 19 },
    skills: [
      { label: "React 19", x: 14, y: 28 },
      { label: "Next.js 15", x: 25, y: 28 },
      { label: "TypeScript", x: 35, y: 31 },
      { label: "Three.js / 3D Web", x: 14, y: 38 },
      { label: "Tailwind CSS", x: 27, y: 38 },
      { label: "Redux Toolkit", x: 15, y: 48 },
      { label: "GSAP", x: 29, y: 46 },
      { label: "Context API", x: 17, y: 57 },
      { label: "Responsive Web", x: 34, y: 54 },
    ],
  },
  {
    stage: 2,
    badge: "02 • Backend & Database",
    badgePos: { x: 34, y: 64 },
    skills: [
      { label: "Node.js", x: 27, y: 72 },
      { label: "MongoDB", x: 39, y: 71 },
      { label: "Express.js", x: 30, y: 80 },
      { label: "Mongoose", x: 43, y: 79 },
      { label: "PostgreSQL", x: 35, y: 87 },
      { label: "Prisma ORM", x: 48, y: 86 },
      { label: "JWT Auth", x: 55, y: 76 },
      { label: "NextAuth", x: 58, y: 84 },
    ],
  },
  {
    stage: 3,
    badge: "03 • DevOps & Infrastructure",
    badgePos: { x: 56, y: 46 },
    skills: [
      { label: "Git & GitHub", x: 48, y: 54 },
      { label: "Docker", x: 60, y: 54 },
      { label: "Vercel", x: 50, y: 62 },
      { label: "Cloudflare", x: 61, y: 62 },
      { label: "Figma", x: 52, y: 69 },
      { label: "Stripe API", x: 63, y: 70 },
      { label: "Firebase", x: 69, y: 77 },
    ],
  },
  {
    stage: 4,
    badge: "04 • AI & Agentic Tools (Velocity)",
    badgePos: { x: 82, y: 29 },
    isVelocityStage: true,
    skills: [
      { label: "Gemini 1.5", x: 85, y: 37 },
      { label: "Claude 3.5", x: 74, y: 40 },
      { label: "Cursor IDE", x: 87, y: 45 },
      { label: "Agentic AI", x: 75, y: 48 },
      { label: "Google Antigravity", x: 86, y: 53 },
      { label: "Prompt Engineering", x: 83, y: 61 },
      { label: "ChatGPT", x: 74, y: 65 },
    ],
  },
];

interface SkillsSakuraTreeProps {
  treeSrc: string | null;
  treeBgSrc?: string | null;
  dropPetalSrc?: string | null;
}

const SKILLS_TREE_DROPS: readonly PetalDropOrigin[] = [
  {
    left: "23%",
    top: "36%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "right-a",
    delay: "1.5s",
  },
  {
    left: "52%",
    top: "78%",
    sizeClass: "w-4 h-4",
    arc: "right-b",
    delay: "5.8s",
  },
  {
    left: "81%",
    top: "46%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "left-a",
    delay: "9.4s",
  },
];

/**
 * Full-bleed Interactive Blooming Skills Tree rendered across separate 3D depth planes
 * (out-of-focus bokeh background canopy + high-resolution layered foreground boughs & blooms)
 * anchored seamlessly from the left edge with gentle breeze sway and falling petals.
 */
export function SkillsSakuraTree({
  treeSrc,
  treeBgSrc = null,
  dropPetalSrc = null,
}: SkillsSakuraTreeProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const showImage = Boolean(treeSrc) && !imageFailed;
  const showBgImage = Boolean(treeBgSrc) && !bgFailed;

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
        representing a technology I steer
      </p>
    </>
  );

  return (
    <section
      id="skills"
      className="relative w-full pt-8 lg:pt-6 pb-8 lg:pb-2 scroll-mt-16"
    >
      {/* Mobile & Tablet Header */}
      <div className="lg:hidden text-center w-[92%] max-w-2xl mx-auto mb-8">
        {HeaderContent}
      </div>

      {/* Desktop Full-Bleed Multi-Layer 3D Sakura Tree Canvas */}
      <div className="hidden lg:block relative w-full aspect-[2880/1800] select-none">
        {/* Centered Header sitting in the open upper-right sky bay */}
        <div className="absolute top-[2.5%] left-[65%] -translate-x-1/2 z-30 w-[42%] text-center pointer-events-none">
          {HeaderContent}
        </div>

        {/* Layer 1: Out-of-Focus Botanical Bokeh Depth Canopy (soft translucent veil) */}
        {showBgImage && treeBgSrc && (
          <div className="absolute inset-0 z-0 pointer-events-none opacity-35">
            <Image
              src={treeBgSrc}
              alt=""
              fill
              quality={95}
              sizes="100vw"
              onError={() => setBgFailed(true)}
              className="object-contain object-left-bottom"
            />
          </div>
        )}

        {/* Layers 2–4: High-Resolution Foreground 3D Tree swaying gently with falling petals */}
        <div className="absolute -left-2 -bottom-2 right-0 top-0 z-10 pointer-events-none animate-tree-breeze-gentle">
          {showImage && treeSrc ? (
            <Image
              src={treeSrc}
              alt="High-resolution multi-layered 3D Japanese cherry blossom skills tree"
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

        {/* Occasional petals floating strictly behind z-20 skill pills so pills remain razor-sharp */}
        {showImage && (
          <SakuraPetalDropLayer
            petalSrc={dropPetalSrc}
            origins={SKILLS_TREE_DROPS}
            zIndexClass="z-[15]"
          />
        )}

        {/* Stage Badges & Skill Blossom Pills */}
        {SKILL_STAGES.map((stageGroup) => (
          <div key={stageGroup.stage}>
            <div
              style={{
                left: `${stageGroup.badgePos.x}%`,
                top: `${stageGroup.badgePos.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              className={`absolute z-20 whitespace-nowrap rounded-full px-4 py-1.5 text-xs xl:text-[13px] font-bold shadow-sm border ${stageGroup.isVelocityStage
                ? "bg-[#FFF3EA]/95 border-[#F59E0B]/40 text-[#4C1D3D] shadow-[0_6px_22px_rgba(244,114,182,0.22)]"
                : "bg-[#F4EDE7]/95 border-[#DFD2C7] text-[#334155]"
                }`}
            >
              {stageGroup.badge}
            </div>

            {stageGroup.skills.map((skill) => {
              const isSelected = activeSkill === skill.label;
              return (
                <button
                  key={skill.label}
                  type="button"
                  onClick={() => {
                    setActiveSkill((prev) =>
                      prev === skill.label ? null : skill.label
                    );
                  }}
                  style={{
                    left: `${skill.x}%`,
                    top: `${skill.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className={`absolute z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs xl:text-[13px] font-semibold transition-transform duration-150 hover:scale-[1.06] cursor-pointer ${isSelected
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
              {stageGroup.skills.map((skill) => (
                <button
                  key={skill.label}
                  type="button"
                  onClick={() =>
                    setActiveSkill((prev) =>
                      prev === skill.label ? null : skill.label
                    )
                  }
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
