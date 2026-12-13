"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from "@/data/projects";
import { ProjectPreviewArtwork } from "@/components/sections/ProjectPreviewArtwork";
import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { useZenAudio } from "@/components/audio/AudioProvider";

const ProjectAIModal = dynamic(
  () => import("@/components/sections/ProjectAIModal"),
  { ssr: false }
);

interface ProjectsGridProps {
  topRightBranchSrc?: string | null;
  bottomLeftBranchSrc?: string | null;
  cardSpraySrc?: string | null;
}

/**
 * Featured Projects & AI Case Studies 6-card grid matching the mockup 1:1 with
 * clean Washi background (no pink gradient blobs), 2-layer framing branches,
 * 4-corner 3D-shadowed watercolor twig sprays, and single-row action buttons.
 */
export function ProjectsGrid({
  topRightBranchSrc = null,
  bottomLeftBranchSrc = null,
  cardSpraySrc = null,
}: ProjectsGridProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [sprayFailed, setSprayFailed] = useState(false);
  const { playZenChime } = useZenAudio();

  const showSpray = Boolean(cardSpraySrc) && !sprayFailed;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 scroll-mt-16"
    >
      {/* 2-Layer Top-Right & Bottom-Left Sakura Branches flowing seamlessly across section borders */}
      <div className="absolute -top-8 sm:-top-10 right-0 w-[62vw] sm:w-[42vw] lg:w-[36vw] max-w-[540px] aspect-[868/1279] pointer-events-none z-10 opacity-30 md:opacity-100">
        <ParallaxBranch
          src={topRightBranchSrc}
          alt="Top right dual-layer sakura branch"
          variant="workflow"
          anchor="top-right"
          className="h-full w-full"
          imageClassName="object-contain object-right-top"
        />
      </div>

      <div className="absolute bottom-2 sm:bottom-6 left-0 w-[64vw] sm:w-[42vw] lg:w-[36vw] max-w-[500px] aspect-[698/610] pointer-events-none z-10 opacity-30 md:opacity-100">
        <ParallaxBranch
          src={bottomLeftBranchSrc}
          alt="Bottom left dual-layer sakura branch"
          variant="story"
          anchor="left"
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
            AI velocity • 制作実績
          </p>
        </div>

        {/* 6-Card 3D Elevated Frosted Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              onMouseEnter={() => playZenChime(idx)}
              className="group relative overflow-hidden rounded-[24px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-[0_18px_46px_rgba(30,41,59,0.09),0_8px_22px_rgba(244,114,182,0.14)]"
            >
              {/* Floating Single Drifting Petal Accent on Right Card Edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="pointer-events-none absolute right-3 top-[58%] w-4 h-4 opacity-70"
                fill="none"
              >
                <path
                  d="M15.8 3.6C12.2 3.3 7.3 6 5.2 10.2C3.8 13.1 4.8 16 7.4 16.4C10.9 16.9 14.9 13.2 16.3 8.8C16.9 6.7 16.8 4.4 15.8 3.6Z"
                  fill="#FBCFE8"
                  stroke="#F472B6"
                  strokeOpacity="0.4"
                  strokeWidth="0.8"
                />
              </svg>

              {/* Bottom-Left & Bottom-Right 3D Watercolor Twig Corner Sprays */}
              {showSpray && cardSpraySrc && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-2.5 -left-2.5 w-24 h-14 -scale-y-100 opacity-90"
                  >
                    <Image
                      src={cardSpraySrc}
                      alt=""
                      fill
                      quality={95}
                      sizes="96px"
                      onError={() => setSprayFailed(true)}
                      className="object-contain object-left-top"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-2.5 -right-2.5 w-24 h-14 scale-[-1] opacity-90"
                  >
                    <Image
                      src={cardSpraySrc}
                      alt=""
                      fill
                      quality={95}
                      sizes="96px"
                      className="object-contain object-left-top"
                    />
                  </div>
                </>
              )}

              <div>
                <ProjectPreviewArtwork
                  id={project.id}
                  title={project.title}
                  cardSpraySrc={cardSpraySrc}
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
                    playZenChime(4);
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
