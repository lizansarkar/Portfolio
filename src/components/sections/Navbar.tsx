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
 * Slender climbing cherry blossom vines wrapping organically around the pill edges
 * with GPU-composited breathing sway and gentle blossom shimmer.
 */
function NavbarClimbingVines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none hidden sm:block"
    >
      {/* Left Climbing Tendril weaving around the curved edge & Hanko Seal */}
      <svg
        viewBox="0 0 180 68"
        className="absolute -left-3 -top-2 w-40 h-[66px] z-20 animate-vine-sway"
        fill="none"
      >
        <path
          d="M20 56 C6 46, 2 22, 18 10 C32 0, 74 4, 128 8"
          stroke="#8C6B5D"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeOpacity="0.58"
        />
        <path
          d="M12 42 C18 48, 36 56, 72 58"
          stroke="#8C6B5D"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeOpacity="0.48"
        />
        {/* Tender spring leaf buds along the vine */}
        <path
          d="M44 4 Q50 -2 56 4 Q50 9 44 4Z"
          fill="#84A98C"
          fillOpacity="0.6"
        />
        <path
          d="M96 7 Q103 2 108 7 Q102 12 96 7Z"
          fill="#84A98C"
          fillOpacity="0.5"
        />
        {/* Drifting small sakura petal along left rim */}
        <path
          d="M52 57 C47 54 43 58 46 62 C50 64 56 61 52 57Z"
          fill="#FDE8EE"
          stroke="#F472B6"
          strokeOpacity="0.55"
          strokeWidth="0.7"
        />
      </svg>

      {/* Right Climbing Tendril winding over the upper rim & crowning Hire Me button */}
      <svg
        viewBox="0 0 240 70"
        className="absolute -right-3 -top-3 w-56 h-[68px] z-20 animate-vine-sway"
        style={{ animationDelay: "1.4s" }}
        fill="none"
      >
        <path
          d="M66 10 C118 4, 178 4, 214 14 C232 19, 236 42, 220 56"
          stroke="#8C6B5D"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeOpacity="0.58"
        />
        <path
          d="M168 6 C188 12, 198 10, 212 8"
          stroke="#8C6B5D"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        <path
          d="M124 6 Q131 0 137 5 Q130 11 124 6Z"
          fill="#84A98C"
          fillOpacity="0.55"
        />
        <path
          d="M158 10 C154 6 148 9 151 14 C154 17 161 14 158 10Z"
          fill="#FCE7F3"
          stroke="#F472B6"
          strokeOpacity="0.55"
          strokeWidth="0.7"
        />
      </svg>

      {/* Micro blooming sakura buds perched along left curve & top-right corner */}
      <span
        className="absolute -left-2 top-3 z-30 animate-vine-bloom"
        style={{ animationDelay: "0.4s" }}
      >
        <SakuraBlossomGlyph size={16} />
      </span>
      <span
        className="absolute left-20 -bottom-2 z-30 animate-vine-bloom"
        style={{ animationDelay: "1.8s" }}
      >
        <SakuraBlossomGlyph size={13} />
      </span>
      <span
        className="absolute right-20 -top-2 z-30 animate-vine-bloom"
        style={{ animationDelay: "0.9s" }}
      >
        <SakuraBlossomGlyph size={14} />
      </span>
      <span
        className="absolute -right-2 -top-2 z-30 animate-vine-bloom drop-shadow-[0_2px_6px_rgba(244,114,182,0.35)]"
        style={{ animationDelay: "0s" }}
      >
        <SakuraBlossomGlyph size={22} />
      </span>
    </div>
  );
}

/**
 * Floating centered frosted glassmorphism navbar matching the UI mockup 1:1,
 * enhanced with deeper backdrop blur, slender climbing sakura vine animation,
 * pastel active link capsule + blossom crown, and double-rimmed Hire Me pill.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isPlaying, toggleAudio, playZenChime } = useZenAudio();

  useEffect(() => {
    let rafPending = false;

    const updateActiveSection = () => {
      rafPending = false;
      if (window.scrollY < 180) {
        setActiveId("");
        return;
      }

      const docBottom =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      if (docBottom < 72) {
        setActiveId("contact");
        return;
      }

      const anchorY = window.innerHeight * 0.34;
      let matchedId = "";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom >= anchorY) {
          matchedId = item.id;
          break;
        }
        if (rect.top <= anchorY) {
          matchedId = item.id;
        }
      }

      setActiveId(matchedId);
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveId(id === "hero" ? "" : id);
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
        className="relative flex items-center justify-between rounded-full bg-white/62 backdrop-blur-2xl backdrop-saturate-150 border border-[#FBCFE8]/85 shadow-[0_12px_36px_rgba(244,114,182,0.12),inset_0_1px_1.5px_rgba(255,255,255,0.92)] px-4 sm:px-6 py-2.5"
      >
        <NavbarClimbingVines />

        {/* Brand Identity */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="relative z-10 flex items-center gap-2.5 group cursor-pointer"
        >
          <HankoSeal
            size={34}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-semibold text-[15px] sm:text-base text-[#1E293B] tracking-tight">
            Lotifur Rahman
          </span>
        </a>

        {/* Desktop Navigation Links matching active sakura pill mockup 1:1 */}
        <ul className="relative z-10 hidden md:flex items-center gap-1 lg:gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative inline-flex items-center px-3.5 py-1.5 rounded-full text-sm transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-b from-[#FCE7F3] to-[#FBCFE8]/85 text-[#9D174D] font-semibold shadow-[0_2px_10px_rgba(244,114,182,0.22),inset_0_1px_0_rgba(255,255,255,0.75)]"
                      : "font-medium text-[#334155] hover:text-[#9D174D] hover:bg-[#FFF5F7]/85"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 -right-2 pointer-events-none drop-shadow-[0_2px_4px_rgba(244,114,182,0.3)]"
                    >
                      <SakuraBlossomGlyph size={16} />
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Zen Audio Toggle + Double-Rimmed Frosted Hire Me Pill */}
        <div className="relative z-10 flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={
              isPlaying ? "Mute ambient Zen audio" : "Enable ambient Zen audio"
            }
            title={
              isPlaying ? "Mute ambient Zen audio" : "Enable ambient Zen audio"
            }
            className="flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#FBCFE8] text-[#4C1D3D] hover:bg-[#FFF5F7] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-[#BE185D]" />
                <span
                  className="flex items-end gap-[2px] h-3"
                  aria-hidden="true"
                >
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
            className="hidden sm:inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full text-sm font-semibold text-[#1E293B] bg-gradient-to-b from-[#FFF9FB] via-[#FCE7F3] to-[#F9A8D4]/70 border border-[#F472B6]/45 ring-1 ring-[#FBCFE8]/70 ring-offset-2 ring-offset-white/65 shadow-[0_6px_18px_rgba(244,114,182,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)] transition-transform duration-200 hover:scale-[1.03] hover:shadow-[0_8px_24px_rgba(244,114,182,0.34)] cursor-pointer"
          >
            <span>Hire Me</span>
            <span aria-hidden="true" className="text-[#BE185D]">
              →
            </span>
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
        <div className="md:hidden mt-2 bg-white/88 backdrop-blur-2xl rounded-3xl p-4 shadow-xl border border-[#FBCFE8]">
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
