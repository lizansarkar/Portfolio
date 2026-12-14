"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { useZenAudio } from "@/components/audio/AudioProvider";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";

const NAV_ITEMS = [
  { id: "story", label: "Story" },
  { id: "ai-workflow", label: "AI Workflow" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

interface NavbarProps {
  vineLeftSrc?: string | null;
  vineRightSrc?: string | null;
  vineMidLeftSrc?: string | null;
  vineMidRightSrc?: string | null;
  vineMidBackSrc?: string | null;
}

/**
 * Floating centered frosted glassmorphism navbar wrapped in physical 3D-layered
 * climbing cherry blossom vines (passing both behind the blurred glass pill at z-0
 * and coiling over open glass bays without obstructing navigation links) animated
 * smoothly with GSAP.
 */
export function Navbar({
  vineLeftSrc = null,
  vineRightSrc = null,
  vineMidLeftSrc = null,
  vineMidRightSrc = null,
  vineMidBackSrc = null,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [failedAssets, setFailedAssets] = useState<Record<string, boolean>>({});
  const { isPlaying, toggleAudio } = useZenAudio();

  const headerRef = useRef<HTMLElement | null>(null);
  const leftCoilRef = useRef<HTMLDivElement | null>(null);
  const rightCoilRef = useRef<HTMLDivElement | null>(null);
  const midLeftRef = useRef<HTMLDivElement | null>(null);
  const midRightRef = useRef<HTMLDivElement | null>(null);
  const midBackRef = useRef<HTMLDivElement | null>(null);
  const clickLockUntilRef = useRef<number>(0);

  const markFailed = (key: string) =>
    setFailedAssets((prev) => ({ ...prev, [key]: true }));

  // Accurate 120 FPS requestAnimationFrame-gated scroll-spy for active pill tracking
  useEffect(() => {
    let rafPending = false;

    const updateActiveSection = () => {
      rafPending = false;
      if (performance.now() < clickLockUntilRef.current) {
        return;
      }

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

  // GSAP living vine coiling entrance & gentle GPU breeze choreography
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      if (leftCoilRef.current) {
        gsap.fromTo(
          leftCoilRef.current,
          { opacity: 0, x: -14, scale: 0.93, rotation: -3 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            rotation: 0,
            duration: 1.05,
            ease: "power3.out",
          }
        );
        gsap.to(leftCoilRef.current, {
          rotation: 1.2,
          y: 1.5,
          duration: 4.4,
          delay: 1.05,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (rightCoilRef.current) {
        gsap.fromTo(
          rightCoilRef.current,
          { opacity: 0, x: 14, scale: 0.93, rotation: 3 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            rotation: 0,
            duration: 1.05,
            ease: "power3.out",
          }
        );
        gsap.to(rightCoilRef.current, {
          rotation: -1.2,
          y: 1.5,
          duration: 4.8,
          delay: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      for (const bayEl of [midLeftRef.current, midRightRef.current]) {
        if (!bayEl) continue;
        gsap.fromTo(
          bayEl,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.15,
            delay: 0.15,
            ease: "power2.out",
          }
        );
        gsap.to(bayEl, {
          y: 1.2,
          scaleY: 1.02,
          duration: 5.2,
          delay: 1.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (midBackRef.current) {
        gsap.fromTo(
          midBackRef.current,
          { opacity: 0, scaleX: 0.92 },
          {
            opacity: 0.92,
            scaleX: 1,
            duration: 1.25,
            delay: 0.1,
            ease: "power2.out",
          }
        );
        gsap.to(midBackRef.current, {
          y: -1.2,
          duration: 5.2,
          delay: 1.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, headerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    clickLockUntilRef.current = performance.now() + 780;
    setActiveId(id === "hero" ? "" : id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[1160px]"
    >
      <div className="relative flex items-center">
        {/* Layer 0: Back Helical Vine Coils passing UNDER the frosted glass pill (visible through blur) */}
        {vineMidBackSrc && !failedAssets.midBack && (
          <div
            ref={midBackRef}
            aria-hidden="true"
            className="pointer-events-none select-none hidden lg:block absolute z-0 left-[18%] right-[13%] -top-2.5 h-[76px]"
          >
            <Image
              src={vineMidBackSrc}
              alt=""
              fill
              priority
              quality={95}
              sizes="780px"
              onError={() => markFailed("midBack")}
              className="object-contain"
            />
          </div>
        )}

        {/* Layer 1: Deeply Frosted Sakura Glass Pill with balanced 3-column desktop grid */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 w-full flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] rounded-full bg-white/58 backdrop-blur-2xl backdrop-saturate-150 border border-[#FBCFE8]/85 shadow-[0_12px_36px_rgba(244,114,182,0.12),inset_0_1px_1.5px_rgba(255,255,255,0.92)] px-4 sm:px-6 py-2.5 min-h-[56px]"
        >
          {/* Brand Profile Identity */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            aria-label="Lotifur Rahman (Lizan) — Home"
            title="Lotifur Rahman (Lizan)"
            className="relative z-10 md:justify-self-start flex items-center rounded-full p-0.5 ring-2 ring-[#FBCFE8] bg-white shadow-[0_4px_14px_rgba(244,114,182,0.2)] transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            <Image
              src="/profile/lizan-avatar.avif"
              alt="Lotifur Rahman (Lizan)"
              width={40}
              height={40}
              priority
              quality={95}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
            />
            <span className="sr-only">Lotifur Rahman (Lizan)</span>
          </a>

          {/* Desktop Navigation Links mathematically centered inside empty mid glass zone */}
          <ul className="relative z-10 hidden md:flex md:justify-self-center items-center gap-1 lg:gap-3">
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
                    className={`relative inline-grid place-items-center px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-b from-[#FCE7F3] to-[#FBCFE8]/85 text-[#9D174D] font-semibold shadow-[0_2px_10px_rgba(244,114,182,0.22),inset_0_1px_0_rgba(255,255,255,0.75)]"
                        : "font-medium text-[#334155] hover:text-[#9D174D] hover:bg-[#FFF5F7]/85"
                    }`}
                  >
                    {/* Reserve bold text width statically so active font-weight change never shifts siblings */}
                    <span
                      aria-hidden="true"
                      className="col-start-1 row-start-1 font-semibold invisible select-none pointer-events-none"
                    >
                      {item.label}
                    </span>
                    <span className="col-start-1 row-start-1">{item.label}</span>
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
          <div className="relative z-10 md:justify-self-end flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={
                isPlaying
                  ? "Mute ambient Zen audio"
                  : "Enable ambient Zen audio"
              }
              title={
                isPlaying
                  ? "Mute ambient Zen audio"
                  : "Enable ambient Zen audio"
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
              <span aria-hidden="true" className="inline-flex items-center">
                <SakuraBlossomGlyph size={16} />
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

        {/* Layer 2: Front Physical Coiling Vine Sleeves Strictly in Open Glass Bays */}
        {vineLeftSrc && !failedAssets.left && (
          <div
            ref={leftCoilRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute z-20 -left-5 sm:-left-7 -top-[11px] sm:-top-[16px] w-[136px] sm:w-[168px] xl:w-[216px] h-[74px] sm:h-[88px]"
          >
            <Image
              src={vineLeftSrc}
              alt=""
              fill
              priority
              quality={95}
              sizes="(max-width: 640px) 136px, 216px"
              onError={() => markFailed("left")}
              className="object-contain object-left"
            />
          </div>
        )}

        {vineMidLeftSrc && !failedAssets.midLeft && (
          <div
            ref={midLeftRef}
            aria-hidden="true"
            className="pointer-events-none select-none hidden xl:block absolute z-20 left-[11%] w-[138px] -top-2 h-[74px]"
          >
            <Image
              src={vineMidLeftSrc}
              alt=""
              fill
              priority
              quality={95}
              sizes="138px"
              onError={() => markFailed("midLeft")}
              className="object-contain"
            />
          </div>
        )}

        {vineMidRightSrc && !failedAssets.midRight && (
          <div
            ref={midRightRef}
            aria-hidden="true"
            className="pointer-events-none select-none hidden xl:block absolute z-20 right-[18%] w-[132px] -top-2 h-[74px]"
          >
            <Image
              src={vineMidRightSrc}
              alt=""
              fill
              priority
              quality={95}
              sizes="132px"
              onError={() => markFailed("midRight")}
              className="object-contain"
            />
          </div>
        )}

        {vineRightSrc && !failedAssets.right && (
          <div
            ref={rightCoilRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute z-20 -right-5 sm:-right-7 -top-[12px] sm:-top-[18px] w-[136px] sm:w-[168px] xl:w-[198px] h-[78px] sm:h-[92px]"
          >
            <Image
              src={vineRightSrc}
              alt=""
              fill
              priority
              quality={95}
              sizes="(max-width: 640px) 136px, 198px"
              onError={() => markFailed("right")}
              className="object-contain object-right"
            />
          </div>
        )}
      </div>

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
                <span aria-hidden="true" className="inline-flex items-center">
                  <SakuraBlossomGlyph size={16} />
                </span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
