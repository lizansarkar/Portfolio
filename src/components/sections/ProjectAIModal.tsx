"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Sparkles, Wrench, Zap, X, Compass } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";
import { GitHubIcon } from "@/components/ui/SocialIcons";

interface ProjectAIModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

/**
 * Frosted-glass modal displaying the AI Thought Process behind a selected project:
 * Problem Statement, AI Tool Steering, Manual Engineering, and Speed Metrics.
 */
export default function ProjectAIModal({
  project,
  onClose,
}: ProjectAIModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="ai-process-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-ai-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="sakura-glass relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFF9FB]/95 p-6 sm:p-8 shadow-2xl border border-[#FBCFE8]"
          >
            {/* Corner blossom ornament */}
            <div
              aria-hidden="true"
              className="absolute top-3 right-14 opacity-40 pointer-events-none"
            >
              <SakuraBlossomGlyph size={44} />
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-[#FBCFE8]/80 pb-4 mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9D174D] uppercase tracking-wider mb-1">
                  <span>🌸</span>
                  <span>AI Thought Process Case Study</span>
                </span>
                <h3
                  id="project-ai-modal-title"
                  className="text-3xl font-bold text-[#1E293B]"
                  style={{ fontFamily: "var(--font-caveat)" }}
                >
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B]">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI thought process modal"
                className="p-2 rounded-full bg-white/85 border border-[#FBCFE8] text-[#475569] hover:text-[#1E293B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-white/80 border border-[#FBCFE8]/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9D174D] mb-1.5">
                  <Compass className="w-4 h-4" />
                  <span>1. Problem Statement</span>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {project.aiProcess.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl bg-white/80 border border-[#FBCFE8]/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9D174D] mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>2. How I Steered AI Tools</span>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {project.aiProcess.howISteeredAI}
                </p>
              </div>

              <div className="rounded-2xl bg-white/80 border border-[#FBCFE8]/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9D174D] mb-1.5">
                  <Wrench className="w-4 h-4" />
                  <span>3. Manual Engineering &amp; Debugging</span>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {project.aiProcess.manualEngineering}
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-[#FCE7F3]/85 to-[#FFF5F7]/90 border border-[#F472B6]/35 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4C1D3D] mb-1">
                  <Zap className="w-4 h-4 text-[#BE185D]" />
                  <span>4. Speed Metrics</span>
                </div>
                <p className="text-sm font-bold text-[#1E293B]">
                  {project.aiProcess.speedMetrics}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 mt-6 pt-4 border-t border-[#FBCFE8]/70">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sakura-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E293B] hover:bg-white cursor-pointer"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sakura-cta inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
