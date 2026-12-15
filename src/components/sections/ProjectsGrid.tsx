"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ExternalLink } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from "@/data/projects";
import { ProjectPreviewArtwork } from "@/components/sections/ProjectPreviewArtwork";
import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { type PetalDropOrigin } from "@/components/botanical/SakuraPetalDropLayer";
import { SakuraCardSprays } from "@/components/ui/SakuraCardSprays";
import { GitHubIcon } from "@/components/ui/SocialIcons";

const ProjectAIModal = dynamic(
  () => import("@/components/sections/ProjectAIModal"),
  { ssr: false }
);

interface ProjectsGridProps {
  topRightBranchSrc?: string | null;
  bottomLeftBranchSrc?: string | null;
  dropPetalSrc?: string | null;
  cardSpraySrc?: string | null;
}

const PROJECTS_TOP_RIGHT_DROPS: readonly PetalDropOrigin[] = [
  {
    left: "54%",
    top: "48%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "left-a",
    delay: "1.6s",
  },
  {
    left: "60%",
    top: "76%",
    sizeClass: "w-3.5 h-3.5 sm:w-4 sm:h-4",
    arc: "left-b",
    delay: "6.5s",
    desktopOnly: true,
  },
];

const PROJECTS_BOTTOM_LEFT_DROPS: readonly PetalDropOrigin[] = [
  {
    left: "34%",
    top: "56%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "right-a",
    delay: "3.4s",
  },
  {
    left: "68%",
    top: "72%",
    sizeClass: "w-3.5 h-3.5 sm:w-4 sm:h-4",
    arc: "right-c",
    delay: "8.9s",
    desktopOnly: true,
  },
];

/**
 * Featured Projects & AI Case Studies 6-card grid matching the mockup 1:1 with
 * clean Washi background (no pink gradient blobs), 2-layer framing branches,
 * 4-corner 3D-shadowed watercolor twig sprays, and single-row action buttons.
 */
export function ProjectsGrid({
  topRightBranchSrc = null,
  bottomLeftBranchSrc = null,
  dropPetalSrc = null,
  cardSpraySrc = null,
}: ProjectsGridProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 scroll-mt-16"
    >
      {/* 2-Layer Top-Right & Bottom-Left Sakura Branches on clean Washi paper */}
      <div className="absolute top-2 right-0 w-[68vw] sm:w-[46vw] lg:w-[42vw] max-w-[620px] aspect-[1279/1314] pointer-events-none z-10 opacity-30 md:opacity-100">
        <ParallaxBranch
          src={topRightBranchSrc}
          alt="Top right dual-layer sakura branch"
          variant="workflow"
          anchor="top-right"
          petalSrc={dropPetalSrc}
          dropOrigins={PROJECTS_TOP_RIGHT_DROPS}
          className="h-full w-full"
          imageClassName="object-contain object-right-top"
        />
      </div>

      <div className="absolute bottom-2 left-0 w-[66vw] sm:w-[44vw] lg:w-[38vw] max-w-[540px] aspect-[975/752] pointer-events-none z-10 opacity-30 md:opacity-100">
        <ParallaxBranch
          src={bottomLeftBranchSrc}
          alt="Bottom left dual-layer sakura branch"
          variant="story"
          anchor="left"
          petalSrc={dropPetalSrc}
          dropOrigins={PROJECTS_BOTTOM_LEFT_DROPS}
          className="h-full w-full"
          imageClassName="object-contain object-left-bottom"
        />
      </div>

      <div className="relative z-20 mx-auto w-[92%] max-w-[1160px]">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F4EDE7]/95 border border-[#E2D6CE] shadow-2xs px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#475569] uppercase mb-4">
            <span className="text-[#64748B]">✦</span>
            <span>SELECTED AI-ACCELERATED WORKS</span>
          </div>

          <h2
            className="font-bold text-[#1E293B] text-5xl sm:text-6xl leading-[1.06] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Featured Projects &amp; Case Studies
          </h2>

          <p className="text-sm sm:text-[15px] text-[#475569] max-w-2xl mx-auto leading-relaxed">
            Production web applications engineered with human architecture and
            AI velocity
          </p>
        </div>

        {/* 6-Card 3D Elevated Frosted Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-[24px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-[0_18px_46px_rgba(30,41,59,0.09),0_8px_22px_rgba(244,114,182,0.14)]"
            >
              {/* Soft background corner botanical framing strictly behind card previews & UI (z-0) */}
              <SakuraCardSprays spraySrc={cardSpraySrc} variant="project" />

              <div>
                <ProjectPreviewArtwork
                  title={project.title}
                  preview={project.preview}
                  thumbnailSrc={project.thumbnailSrc}
                />

                <div className="relative z-10 mt-3.5">
                  <h3 className="text-[17px] font-bold text-[#1E293B] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[#475569] mt-0.5 mb-2">
                    {project.subtitle}
                  </p>

                  {/* Clean Dot-Separated Tech Stack Line */}
                  <p className="text-[11.5px] font-semibold text-[#334155] mb-2.5 tracking-tight">
                    {project.tags.join(" • ")}
                  </p>

                  <p className="text-xs sm:text-[12.5px] text-[#475569] leading-relaxed mb-4">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Single-Row Bottom Actions */}
              <div className="relative z-10 flex items-center gap-1.5 pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFF5F7] hover:bg-white border border-[#FBCFE8] px-2.5 py-1 text-[11px] font-semibold text-[#1E293B] shadow-2xs transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3 text-[#BE185D]" />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1 rounded-full bg-white/90 hover:bg-white border border-[#E2D6CE] px-2.5 py-1 text-[11px] font-semibold text-[#334155] hover:text-[#1E293B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <GitHubIcon className="w-3 h-3" />
                  <span>GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(project);
                  }}
                  className="sakura-cta ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span aria-hidden="true">🌸</span>
                  <span>AI Thought Process</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dynamically Loaded AI Process Case-Study Modal */}
      <ProjectAIModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
