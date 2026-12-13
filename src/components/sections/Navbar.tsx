"use client";

import { useEffect, useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { HankoSeal } from "@/components/ui/HankoSeal";
import { useZenAudio } from "@/components/audio/AudioProvider";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

const NAV_ITEMS = [
  { id: "story", label: "Story" },
  { id: "ai-workflow", label: "AI Workflow" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Floating centered pill navbar matching the Zen Sakura hero mockup,
 * featuring the red Hanko seal, smooth section scrolling, scroll-spy active pill,
 * and Zen audio control.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isPlaying, toggleAudio, playZenChime } = useZenAudio();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: [0.15, 0.45],
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScrollTop = () => {
      if (window.scrollY < 240) {
        setActiveId("");
      }
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    playZenChime(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[1160px]">
      <nav
        aria-label="Primary navigation"
        className="relative flex items-center justify-between rounded-full bg-white/78 backdrop-blur-md border border-[#FBCFE8]/75 shadow-[0_8px_28px_rgba(244,114,182,0.1)] px-4 sm:px-6 py-2.5"
      >
        {/* Subtle static corner sakura accents matching the navbar mockup */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -top-2 right-3 opacity-85 pointer-events-none"
        >
          <SakuraBlossomGlyph size={18} />
        </span>

        {/* Brand Identity */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <HankoSeal
            size={34}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-semibold text-[15px] sm:text-base text-[#1E293B] tracking-tight">
            Lotifur Rahman
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? "bg-[#FCE7F3]/90 text-[#9D174D] shadow-[0_2px_10px_rgba(244,114,182,0.18)]"
                      : "text-[#334155] hover:text-[#9D174D] hover:bg-[#FFF5F7]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-1.5 pointer-events-none"
                    >
                      <SakuraBlossomGlyph size={14} />
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Zen Audio Toggle + Hire Me Pill */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={
              isPlaying ? "Mute ambient Zen audio" : "Enable ambient Zen audio"
            }
            title={
              isPlaying ? "Mute ambient Zen audio" : "Enable ambient Zen audio"
            }
            className="flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-full bg-white/85 border border-[#FBCFE8] text-[#4C1D3D] hover:bg-[#FFF5F7] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-[#BE185D]" />
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  <span
                    className="w-[2px] h-full rounded-full bg-[#EC4899] animate-zen-bar"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-[2px] h-full rounded-full bg-[#F472B6] animate-zen-bar"
                    style={{ animationDelay: "180ms" }}
                  />
                  <span
                    className="w-[2px] h-full rounded-full bg-[#EC4899] animate-zen-bar"
                    style={{ animationDelay: "360ms" }}
                  />
                </span>
              </>
            ) : (
              <VolumeX className="w-4 h-4 text-[#64748B]" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 sakura-cta px-4 sm:px-5 py-1.5 rounded-full text-sm font-semibold cursor-pointer"
          >
            <span>Hire Me</span>
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/85 border border-[#FBCFE8] text-[#1E293B] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Frosted Sakura Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 sakura-glass p-4 shadow-xl border border-[#FBCFE8]">
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#FCE7F3] text-[#9D174D]"
                        : "text-[#334155] hover:bg-white/80"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <SakuraBlossomGlyph size={16} />}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="flex items-center justify-center gap-1.5 w-full sakura-cta py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                <span>Hire Me</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
