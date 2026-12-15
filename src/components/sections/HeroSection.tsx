"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
  Mail,
  Phone,
  X,
} from "lucide-react";
import {
  SakuraBlossomGlyph,
  SakuraFallbackArt,
} from "@/components/botanical/SakuraFallbackArt";
import { HeroBranchBlossomDrop } from "@/components/botanical/HeroBranchBlossomDrop";
import { SakuraCardSprays } from "@/components/ui/SakuraCardSprays";

interface HeroSectionProps {
  branchSrc: string | null;
  dropPetalSrc?: string | null;
  cardSpraySrc?: string | null;
}

const TYPING_PHRASES = [
  "Hi, I'm Lizan. I help bring human ideas to life.",
  "I solve real human problems 10x faster with AI.",
  "Full-stack web apps crafted with precision & speed.",
] as const;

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

const CV_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lizan-sarkar" },
  { label: "GitHub", href: "https://github.com/lizansarkar" },
  { label: "Portfolio", href: "https://lizan-portfolio.pages.dev" },
  { label: "LeetCode", href: "https://leetcode.com/u/Z33VeyQvdf" },
  { label: "Facebook", href: "https://www.facebook.com/lizan.sarkar.2025" },
  { label: "X", href: "https://x.com/LizanIslam35436" },
] as const;

const CV_SKILL_GROUPS = [
  {
    group: "Frontend",
    items:
      "HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), TypeScript, React, Redux, Next.js 15 (App Router), Three.js, Firebase, NextAuth, Context API, Responsive Web Design",
  },
  {
    group: "Backend",
    items:
      "Node.js, Express.js, RESTful APIs, PostgreSQL, MongoDB, Mongoose, Prisma ORM, JWT, NextAuth, Docker",
  },
  {
    group: "AI & Automation Tools",
    items: "ChatGPT, Gemini, Claude, Cursor, Google Antigravity, Agentic AI",
  },
  {
    group: "Developer Tools & Infrastructure",
    items:
      "Git, GitHub, Vercel, Cloudflare, ESLint, Figma, Thunder Client, Stripe API",
  },
] as const;

const CV_FEATURED_PROJECTS = [
  {
    title: "ViewRoom 360°",
    liveUrl: "https://viewroom-360.vercel.app",
    codeUrl: "https://github.com/lizansarkar/viewroom",
    videoUrl: "https://www.youtube.com/watch?v=qQnWOpEGsus",
    stack:
      "React 19, Three.js, Express.js, PostgreSQL, Prisma ORM, WebSocket, Tailwind CSS, GSAP, Web Speech API",
    bullets: [
      "Engineered interactive 360° virtual room exploration and spatial product discovery workflows.",
      "Built real-time data synchronization backed by PostgreSQL + Prisma ORM with smooth GPU UI transitions.",
      "Integrated voice-guided navigation (Web Speech API) and AI assistance, delivering 5x faster via AI-directed builds.",
    ],
  },
  {
    title: "EduPortal — School Management Platform",
    liveUrl: "https://edu-portal-topaz.vercel.app",
    codeUrl: "https://github.com/shohanur-abc/EduPortal",
    stack:
      "Next.js 15, React.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase",
    bullets: [
      "Architected role-based dashboards supporting admins, teachers, and students with structured access control.",
      "Implemented student analytics, attendance workflows, and Firebase authentication atop RESTful APIs.",
      "Embedded an interactive AI academic companion alongside MongoDB + Express backend persistence.",
    ],
  },
] as const;

/**
 * Zero-CLS cycling typewriter effect that respects reduced-motion preferences
 * by stacking all candidate phrases invisibly in the same grid cell.
 */
function HeroTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(TYPING_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setPhraseIndex(0);
        setCharCount(TYPING_PHRASES[0].length);
        setIsDeleting(false);
      }
    };

    syncPreference();
    // Kick off crisp character cycle smoothly once mounted for active motion users
    if (!mq.matches) {
      const startTimer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1300);
      mq.addEventListener("change", syncPreference);
      return () => {
        window.clearTimeout(startTimer);
        mq.removeEventListener("change", syncPreference);
      };
    }

    mq.addEventListener("change", syncPreference);
    return () => mq.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (!isDeleting && charCount === currentPhrase.length) {
      const pauseId = window.setTimeout(() => setIsDeleting(true), 2200);
      return () => window.clearTimeout(pauseId);
    }

    if (isDeleting && charCount === 0) {
      const nextId = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }, 260);
      return () => window.clearTimeout(nextId);
    }

    const delay = isDeleting ? 26 : 46;
    const stepId = window.setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(stepId);
  }, [charCount, isDeleting, phraseIndex, reducedMotion]);

  const activeText = reducedMotion
    ? TYPING_PHRASES[0]
    : TYPING_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <span className="inline-grid align-top">
      {TYPING_PHRASES.map((phrase) => (
        <span
          key={phrase}
          aria-hidden="true"
          className="col-start-1 row-start-1 invisible select-none pointer-events-none"
        >
          {phrase}
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        <span>{activeText}</span>
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className="inline-block w-[3px] h-[0.78em] bg-[#EC4899] ml-1.5 align-middle rounded-full animate-pulse"
          />
        )}
      </span>
    </span>
  );
}

/**
 * Hero section featuring the top-right layered sakura branch, animated typing headline,
 * interactive CV modal matching Lizan's resume, and HOW I STEER AI preview cards.
 */
export function HeroSection({
  branchSrc,
  dropPetalSrc = null,
  cardSpraySrc = null,
}: HeroSectionProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [branchFailed, setBranchFailed] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!resumeOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resumeOpen]);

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
        <div className="relative w-[calc(100%+10px)] h-[calc(100%+10px)] -mr-2.5 -mt-2.5 animate-hero-breeze">
          {showBranchImage && branchSrc ? (
            <Image
              src={branchSrc}
              alt="Dual-layer cherry blossom branch emerging from top right"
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

          {/* Occasional 1-2 real watercolor petals gently shedding from swaying branches */}
          {showBranchImage && (
            <HeroBranchBlossomDrop petalSrc={dropPetalSrc} />
          )}
        </div>
      </div>

      {/* Main Left-Aligned Hero Copy */}
      <div className="relative z-20 mx-auto w-[92%] max-w-[1160px] pt-8 sm:pt-12 lg:pt-16">
        <div className="max-w-[650px] text-center md:text-left mx-auto md:mx-0">
          <h1
            className="font-bold text-[#1E293B] text-[42px] sm:text-5xl lg:text-[62px] leading-[1.06] tracking-tight mb-4"
            style={{ fontFamily: "var(--font-caveat)" }}
            aria-label="Hi, I'm Lizan. I help bring human ideas to life 10x faster with AI."
          >
            <HeroTypewriter />
          </h1>

          {/* Refined Frosted Author Profile Identity */}
          <div className="mb-7 inline-flex items-center gap-3.5 rounded-full bg-white/82 backdrop-blur-md border border-[#FBCFE8]/85 px-3 py-1.5 pr-5 shadow-[0_8px_24px_rgba(244,114,182,0.12)]">
            <div className="relative shrink-0">
              <Image
                src="/profile/lizan-avatar.avif"
                alt="Lotifur Rahman (Lizan)"
                width={48}
                height={48}
                priority
                quality={95}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-[#FBCFE8]"
              />
              <span
                aria-hidden="true"
                title="Available for projects"
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"
              />
            </div>
            <div className="text-left leading-snug">
              <p className="text-sm sm:text-[15px] font-bold text-[#1E293B]">
                Lotifur Rahman (Lizan)
              </p>
              <p className="text-xs sm:text-[13px] font-medium text-[#64748B]">
                Full-Stack Developer &amp; AI Workflow Architect
              </p>
            </div>
          </div>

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
              Steer AI Workflows — 5x to 10x Velocity
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {STEER_STEPS.map((step) => (
              <button
                key={step.num}
                type="button"
                onClick={() => scrollTo("ai-workflow")}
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

      {/* Full Interactive Curriculum Vitae Modal */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3 sm:p-5"
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <div
            className="sakura-glass relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFF9FB] p-5 sm:p-8 shadow-2xl border border-[#FBCFE8]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CV Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#FBCFE8]/75 pb-5 mb-5">
              <div className="flex items-start gap-3.5">
                <Image
                  src="/profile/lizan-avatar.avif"
                  alt="Lotifur Rahman (Lizan)"
                  width={56}
                  height={56}
                  quality={95}
                  className="hidden sm:block w-14 h-14 rounded-full object-cover ring-2 ring-[#FBCFE8] shrink-0 mt-1"
                />
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9D174D] mb-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>CURRICULUM VITAE</span>
                  </div>
                  <h2
                    id="resume-modal-title"
                    className="text-3xl sm:text-4xl font-bold text-[#1E293B] leading-tight"
                    style={{ fontFamily: "var(--font-caveat)" }}
                  >
                    Lotifur Rahman (Lizan)
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#475569] mt-0.5">
                    Full-Stack Developer &amp; AI Workflow Architect
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475569] mt-2">
                    <a
                      href="tel:+8801929562566"
                      className="inline-flex items-center gap-1 hover:text-[#9D174D] transition-colors cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>+8801929562566</span>
                    </a>
                    <a
                      href="mailto:lizansarkar16@gmail.com"
                      className="inline-flex items-center gap-1 hover:text-[#9D174D] transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>lizansarkar16@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume modal"
                className="p-2 rounded-full bg-white border border-[#FBCFE8] text-[#475569] hover:text-[#1E293B] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Links Bar */}
            <div className="flex flex-wrap gap-2 mb-5">
              {CV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#FFF5F7] border border-[#FBCFE8] px-3 py-1 text-xs font-semibold text-[#1E293B] hover:text-[#9D174D] transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>

            <div className="space-y-5 text-xs sm:text-sm text-[#334155]">
              {/* Professional Summary */}
              <section className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 p-4">
                <h3 className="font-bold text-[#1E293B] text-xs uppercase tracking-wider mb-1.5">
                  Professional Summary
                </h3>
                <p className="leading-relaxed">
                  Full-stack developer skilled in building high-performance web
                  applications with React, Next.js, and TypeScript. I can do 10x
                  faster work with AI. Experienced in front-end architecture and
                  collaborative cross-functional development.
                </p>
              </section>

              {/* Work Experience */}
              <section className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 p-4">
                <div className="flex items-center gap-2 mb-2.5">
                  <Briefcase className="w-4 h-4 text-[#9D174D]" />
                  <h3 className="font-bold text-[#1E293B] text-xs uppercase tracking-wider">
                    Work Experience
                  </h3>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <p className="font-bold text-[#1E293B] text-sm sm:text-[15px]">
                      Front-End Developer —{" "}
                      <span className="text-[#9D174D]">Omnimate</span>
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#64748B]">
                    <span>April 2026 – June 2026</span>
                    <a
                      href="https://drive.google.com/file/d/12C0Vsy0DL7aH3JPEVhstAFB0d8ROGXKW/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#FCE7F3]/80 hover:bg-[#FCE7F3] border border-[#FBCFE8] px-2.5 py-0.5 text-[11px] font-semibold text-[#9D174D] transition-colors cursor-pointer"
                    >
                      <Award className="w-3 h-3" />
                      <span>Certificate</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
                  <li>
                    Architected responsive front-end interfaces and modular
                    React/Next.js components to improve user experience across
                    core product pages.
                  </li>
                  <li>
                    Collaborated with cross-functional teams to integrate RESTful
                    APIs and optimize front-end rendering performance.
                  </li>
                  <li>
                    Applied modern state management and clean TypeScript
                    practices to ensure maintainable, production-ready code.
                  </li>
                </ul>
              </section>

              {/* Technical Skills */}
              <section className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 p-4">
                <div className="flex items-center gap-2 mb-2.5">
                  <Code2 className="w-4 h-4 text-[#9D174D]" />
                  <h3 className="font-bold text-[#1E293B] text-xs uppercase tracking-wider">
                    Technical Skills
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CV_SKILL_GROUPS.map((item) => (
                    <div
                      key={item.group}
                      className="rounded-xl bg-[#FFF9FB] border border-[#FBCFE8]/65 p-3"
                    >
                      <p className="font-bold text-[#9D174D] text-xs mb-1">
                        {item.group}
                      </p>
                      <p className="text-xs text-[#334155] leading-relaxed">
                        {item.items}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Featured Projects */}
              <section className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 p-4">
                <h3 className="font-bold text-[#1E293B] text-xs uppercase tracking-wider mb-3">
                  Featured Projects
                </h3>
                <div className="space-y-3.5">
                  {CV_FEATURED_PROJECTS.map((project) => (
                    <div
                      key={project.title}
                      className="rounded-xl bg-[#FFF9FB] border border-[#FBCFE8]/65 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-bold text-[#1E293B] text-sm">
                          {project.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#FCE7F3] border border-[#FBCFE8] px-2.5 py-0.5 text-[#9D174D] transition-colors cursor-pointer"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#FCE7F3] border border-[#FBCFE8] px-2.5 py-0.5 text-[#334155] transition-colors cursor-pointer"
                          >
                            <span>Code</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                          {"videoUrl" in project && project.videoUrl && (
                            <a
                              href={project.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#FCE7F3] border border-[#FBCFE8] px-2.5 py-0.5 text-[#334155] transition-colors cursor-pointer"
                            >
                              <span>Demo</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-[11px] font-medium text-[#9D174D] mb-2">
                        {project.stack}
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed">
                        {project.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education & Languages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <section className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <GraduationCap className="w-4 h-4 text-[#9D174D]" />
                    <h3 className="font-bold text-[#1E293B] text-xs uppercase tracking-wider">
                      Education
                    </h3>
                  </div>
                  <p className="font-bold text-[#1E293B] text-sm">
                    Higher Secondary Certificate (HSC)
                  </p>
                  <p className="text-xs font-medium text-[#9D174D]">
                    Dinajpur Government College
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    GPA: 4.48 / 5.00 • Group: Computer &amp; Technology In
                    Business
                  </p>
                </section>

                <section className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Languages className="w-4 h-4 text-[#9D174D]" />
                      <h3 className="font-bold text-[#1E293B] text-xs uppercase tracking-wider">
                        Languages
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["English", "Bangla", "Hindi"].map((lang) => (
                        <span
                          key={lang}
                          className="rounded-full bg-[#FCE7F3]/75 border border-[#FBCFE8] px-3 py-1 text-xs font-semibold text-[#4C1D3D]"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </section>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#64748B]">
                  lizansarkar16@gmail.com • +880 1929 562566
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setResumeOpen(false);
                    scrollTo("contact");
                  }}
                  className="sakura-cta px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Contact Lizan 🌸
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
