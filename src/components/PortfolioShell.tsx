"use client";

import dynamic from "next/dynamic";
import type { SakuraAssetMap } from "@/lib/sakura-assets";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { AIWorkflowSection } from "@/components/sections/AIWorkflowSection";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { SkillsSakuraTree } from "@/components/botanical/SkillsSakuraTree";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

const SakuraWindCanvas = dynamic(
  () => import("@/components/canvas/SakuraWindCanvas"),
  { ssr: false }
);

const SakuraAIChatbot = dynamic(
  () => import("@/components/ai/SakuraAIChatbot"),
  { ssr: false }
);

interface PortfolioShellProps {
  assets: SakuraAssetMap;
}

/**
 * Single-page portfolio orchestration shell mounting all 7 sections plus
 * deferred client-only petal wind physics and Sakura AI Career Assistant.
 */
export function PortfolioShell({ assets }: PortfolioShellProps) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <SakuraWindCanvas />
      <Navbar />

      <main className="flex-1">
        <HeroSection branchSrc={assets["hero-branch"]} />
        <StorySection branchSrc={assets["story-branch"]} />
        <AIWorkflowSection branchSrc={assets["workflow-branch"]} />
        <ProjectsGrid
          topRightBranchSrc={assets["workflow-branch"]}
          bottomLeftBranchSrc={assets["footer-left"]}
        />
        <SkillsSakuraTree treeSrc={assets["skills-tree"]} />
        <ContactSection branchSrc={assets["contact-branch"]} />
      </main>

      <Footer
        leftBranchSrc={assets["footer-left"]}
        rightBranchSrc={assets["footer-right"]}
      />

      <SakuraAIChatbot blossomSrc={assets["chatbot-blossom"]} />
    </div>
  );
}
