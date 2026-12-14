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

const SakuraAIChatbot = dynamic(
  () => import("@/components/ai/SakuraAIChatbot"),
  { ssr: false }
);

interface PortfolioShellProps {
  assets: SakuraAssetMap;
}

/**
 * Single-page portfolio orchestration shell using overflow-x-clip at the root
 * so sakura branches never get sliced at horizontal section seams.
 */
export function PortfolioShell({ assets }: PortfolioShellProps) {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      <Navbar
        vineLeftSrc={assets["nav-vine-left"]}
        vineRightSrc={assets["nav-vine-right"]}
        vineMidLeftSrc={assets["nav-vine-mid-left"]}
        vineMidRightSrc={assets["nav-vine-mid-right"]}
        vineMidBackSrc={assets["nav-vine-mid-back"]}
      />

      <main className="flex-1">
        <HeroSection
          branchSrc={assets["hero-branch"]}
          dropPetalSrc={assets["sakura-drop-petal"]}
          cardSpraySrc={assets["card-corner-spray"]}
        />
        <StorySection
          branchSrc={assets["story-branch"]}
          dropPetalSrc={assets["sakura-drop-petal"]}
        />
        <AIWorkflowSection
          branchSrc={assets["workflow-branch"]}
          dropPetalSrc={assets["sakura-drop-petal"]}
          cardSpraySrc={assets["card-corner-spray"]}
        />
        <ProjectsGrid
          topRightBranchSrc={assets["projects-right"]}
          bottomLeftBranchSrc={assets["projects-left"]}
          dropPetalSrc={assets["sakura-drop-petal"]}
          cardSpraySrc={assets["card-corner-spray"]}
        />
        <SkillsSakuraTree
          treeSrc={assets["skills-tree"]}
          treeBgSrc={assets["skills-tree-bg"]}
          dropPetalSrc={assets["sakura-drop-petal"]}
        />
        <ContactSection
          branchSrc={assets["contact-branch"]}
          branchBgSrc={assets["contact-branch-bg"]}
          dropPetalSrc={assets["sakura-drop-petal"]}
          cardSpraySrc={assets["card-corner-spray"]}
        />
      </main>

      <Footer
        leftBranchSrc={assets["footer-left"]}
        rightBranchSrc={assets["footer-right"]}
      />

      <SakuraAIChatbot blossomSrc={assets["chatbot-blossom"]} />
    </div>
  );
}
