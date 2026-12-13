"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ExternalLink } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from "@/data/projects";
import { ProjectPreviewArtwork } from "@/components/sections/ProjectPreviewArtwork";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";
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
}

/**
 * Featured Projects & AI Case Studies 6-card grid with interactive
 * dynamically loaded AI Thought Process breakdown modals.
 */
export function ProjectsGrid({
  topRightBranchSrc = null,
  bottomLeftBranchSrc = null,
}: ProjectsGridProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const { playZenChime } = useZenAudio();

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 overflow-hidden scroll-mt-16"
    >
      {/* Subtle framing branches behind the project showcase */}
      <div className="absolute -top-4 right-0 w-[64vw] sm:w-[42vw] max-w-[520px] h-[320px] pointer-events-none z-10 opacity-75">
        <ParallaxBranch
          src={topRightBranchSrc}
          alt="Decorative top right sakura branch"
          variant="workflow"
          anchor="top-right"
          parallaxOffset={28}
          className="h-full w-full"
          imageClassName="object-right-top"
        />
      </div>
      <div className="absolute -bottom-8 left-0 w-[56vw] sm:w-[36vw] max-w-[440px] h-[280px] pointer-events-none z-10 opacity-70">
        <ParallaxBranch
          src={bottomLeftBranchSrc}
          alt="Decorative bottom left sakura branch"
          variant="footer-left"
          anchor="bottom-left"
          parallaxOffset={24}
          className="h-full w-full"
          imageClassName="object-left-bottom"
        />
      </div>
      <div className="relative z-20 mx-auto w-[94%] max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 sakura-pill px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#475569] uppercase mb-4">
            <span className="text-[#EC4899]">✦</span>
            <span>SELECTED AI-ACCELERATED WORKS</span>
          </div>

          <h2
            className="font-bold text-[#1E293B] text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Featured Projects &amp; Case Studies
          </h2>

          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            Production web applications engineered with human architecture and
            AI velocity • 制作実績
          </p>
        </div>

        {/* 6-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              onMouseEnter={() => playZenChime(idx)}
              className="group relative sakura-glass p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_38px_rgba(244,114,182,0.16)]"
            >
              {/* Subtle floating petal & corner blossoms */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 right-2 opacity-40 pointer-events-none"
              >
                <SakuraBlossomGlyph size={24} />
              </div>

              <div>
                <ProjectPreviewArtwork id={project.id} title={project.title} />

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-[#1E293B] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[#64748B] mt-0.5 mb-2.5">
                    {project.subtitle}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/80 border border-[#FBCFE8]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed mb-4">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Action Row */}
              <div className="relative z-10 flex flex-wrap items-center gap-2 pt-2 border-t border-[#FBCFE8]/50">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sakura-pill inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="sakura-pill inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#334155] hover:text-[#1E293B] hover:bg-white transition-colors cursor-pointer"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playZenChime(4);
                    setSelectedProject(project);
                  }}
                  className="sakura-cta ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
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
