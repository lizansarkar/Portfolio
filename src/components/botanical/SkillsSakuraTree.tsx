"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useZenAudio } from "@/components/audio/AudioProvider";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

gsap.registerPlugin(ScrollTrigger);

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
    badgePos: { x: 24, y: 12 },
    skills: [
      { label: "React 19", x: 14, y: 24 },
      { label: "Next.js 15", x: 26, y: 21 },
      { label: "TypeScript", x: 37, y: 27 },
      { label: "Tailwind CSS", x: 34, y: 38 },
      { label: "Three.js / 3D Web", x: 17, y: 36 },
      { label: "Redux Toolkit", x: 10, y: 47 },
      { label: "Context API", x: 19, y: 56 },
      { label: "GSAP", x: 30, y: 49 },
      { label: "Responsive Web", x: 27, y: 60 },
    ],
  },
  {
    stage: 2,
    badge: "02 • Backend & Database",
    badgePos: { x: 45, y: 63 },
    skills: [
      { label: "Node.js", x: 36, y: 71 },
      { label: "Express.js", x: 37, y: 80 },
      { label: "PostgreSQL", x: 39, y: 89 },
      { label: "MongoDB", x: 49, y: 73 },
      { label: "Mongoose", x: 50, y: 82 },
      { label: "Prisma ORM", x: 50, y: 91 },
      { label: "JWT Auth", x: 61, y: 79 },
      { label: "NextAuth", x: 62, y: 89 },
    ],
  },
  {
    stage: 3,
    badge: "03 • DevOps & Infrastructure",
    badgePos: { x: 59, y: 31 },
    skills: [
      { label: "Git & GitHub", x: 54, y: 41 },
      { label: "Docker", x: 67, y: 41 },
      { label: "Vercel", x: 51, y: 51 },
      { label: "Cloudflare", x: 60, y: 54 },
      { label: "Figma", x: 71, y: 49 },
      { label: "Stripe API", x: 66, y: 63 },
      { label: "Firebase", x: 72, y: 74 },
    ],
  },
  {
    stage: 4,
    badge: "04 • AI & Agentic Tools (Velocity)",
    badgePos: { x: 81, y: 14 },
    isVelocityStage: true,
    skills: [
      { label: "Gemini 1.5", x: 86, y: 24 },
      { label: "Claude 3.5", x: 78, y: 31 },
      { label: "Cursor IDE", x: 88, y: 36 },
      { label: "Agentic AI", x: 77, y: 43 },
      { label: "Google Antigravity", x: 88, y: 48 },
      { label: "Prompt Engineering", x: 86, y: 59 },
      { label: "ChatGPT", x: 81, y: 68 },
    ],
  },
];

interface SkillsSakuraTreeProps {
  treeSrc: string | null;
}

/**
 * Interactive Blooming Skills Tree matching the sakura branch diagram without
 * category filter buttons. Desktop plots pills organically along the branch blossoms;
 * mobile & tablet present a clean vertical progression stem with zero overlap.
 */
export function SkillsSakuraTree({ treeSrc }: SkillsSakuraTreeProps) {
  const treeContainerRef = useRef<HTMLDivElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const { playZenChime } = useZenAudio();

  useEffect(() => {
    const container = treeContainerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const nodes = container.querySelectorAll<HTMLElement>("[data-bloom-node]");
      gsap.fromTo(
        nodes,
        { scale: 0.72, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  const showImage = Boolean(treeSrc) && !imageFailed;

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 overflow-hidden scroll-mt-16"
    >
      <div className="relative z-20 mx-auto w-[96%] max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 sakura-pill px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#475569] uppercase mb-4">
            <span className="text-[#EC4899]">✦</span>
            <span>INTERACTIVE BLOOMING SKILLS TREE</span>
          </div>

          <h2
            className="font-bold text-[#1E293B] text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Technical Expertise &amp; AI Tools
          </h2>

          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            Skills blooming naturally from my engineering tree — each blossom
            representing a technology I steer • 技術の開花
          </p>
        </div>

        {/* Desktop Interactive Sakura Tree Canvas (lg and up) */}
        <div
          ref={treeContainerRef}
          className="hidden lg:block relative w-full aspect-[16/9] min-h-[600px] max-h-[720px] select-none"
        >
          {/* Warm golden-pink ambient glow behind Stage 04 full-bloom blossoms */}
          <div
            aria-hidden="true"
            className="absolute right-[4%] top-[22%] w-[30%] h-[52%] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(253,186,116,0.28) 0%, rgba(244,114,182,0.22) 45%, transparent 74%)",
            }}
          />

          {/* Full-width Cherry Blossom Tree Artwork */}
          <div className="absolute inset-0 pointer-events-none">
            {showImage && treeSrc ? (
              <Image
                src={treeSrc}
                alt="Cherry blossom skills tree with layered blooming boughs"
                fill
                sizes="1152px"
                onError={() => setImageFailed(true)}
                className="object-contain object-left-bottom"
              />
            ) : (
              <svg
                viewBox="0 0 1200 675"
                className="w-full h-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M120 675C130 560 175 470 280 410C410 335 580 300 790 250C920 220 1030 205 1130 195"
                  stroke="#6D5043"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M280 410C230 310 190 230 155 150"
                  stroke="#6D5043"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M420 360C510 430 620 495 760 545"
                  stroke="#6D5043"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <path
                  d="M640 285C760 325 910 345 1085 335"
                  stroke="#6D5043"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>

          {/* Stage Badges & Skill Pills Positioned Organically Along Branches */}
          {SKILL_STAGES.map((stageGroup) => (
            <div key={stageGroup.stage}>
              {/* Stage Badge */}
              <div
                data-bloom-node
                style={{
                  left: `${stageGroup.badgePos.x}%`,
                  top: `${stageGroup.badgePos.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                className={`absolute z-20 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold shadow-sm border backdrop-blur-md ${
                  stageGroup.isVelocityStage
                    ? "bg-[#FFF1E6]/90 border-[#F59E0B]/40 text-[#4C1D3D] shadow-[0_4px_20px_rgba(244,114,182,0.22)]"
                    : "bg-[#F5EFEA]/90 border-[#E2D6CE] text-[#334155]"
                }`}
              >
                {stageGroup.badge}
              </div>

              {/* Skill Blossom Pills */}
              {stageGroup.skills.map((skill, sIdx) => {
                const isSelected = activeSkill === skill.label;
                return (
                  <button
                    key={skill.label}
                    type="button"
                    data-bloom-node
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
                    className={`absolute z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 hover:scale-[1.06] cursor-pointer ${
                      isSelected
                        ? "bg-[#FCE7F3] border border-[#EC4899] text-[#4C1D3D] shadow-[0_6px_22px_rgba(236,72,153,0.3)]"
                        : "bg-white/88 backdrop-blur-sm border border-[#FBCFE8] text-[#1E293B] shadow-[0_4px_14px_rgba(244,114,182,0.14)] hover:bg-[#FFF5F7] hover:border-[#F472B6] hover:shadow-[0_6px_22px_rgba(244,114,182,0.26)]"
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
        <div className="lg:hidden relative pl-7 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-4 before:bottom-4 before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-[#7A5C4D]/60 before:via-[#F472B6]/60 before:to-[#FBCFE8]">
          {SKILL_STAGES.map((stageGroup) => (
            <div
              key={stageGroup.stage}
              className="relative sakura-glass p-5 overflow-hidden"
            >
              {/* Stem Blossom Node */}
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
      </div>
    </section>
  );
}
