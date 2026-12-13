"use client";

import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { useZenAudio } from "@/components/audio/AudioProvider";
import { GitHubIcon } from "@/components/ui/SocialIcons";

interface FooterProps {
  leftBranchSrc: string | null;
  rightBranchSrc: string | null;
}

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/lizansarkar",
    external: true,
    icon: <GitHubIcon className="w-6 h-6" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/lotifur-rahman-lizan",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/lizansarkar",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/8801929562566",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
        <path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5-1.5A9.95 9.95 0 1 0 12.04 2m0 18.1a8.13 8.13 0 0 1-4.14-1.13l-.3-.18-2.97.89.9-2.89-.19-.3A8.14 8.14 0 1 1 12.04 20.1m4.46-6.08c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12s-.64.8-.78.96-.29.18-.53.06a6.68 6.68 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.37-1.7c-.14-.24-.01-.37.11-.49.11-.11.24-.29.37-.43.12-.14.16-.24.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:lizansarkar16@gmail.com",
    external: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    ),
  },
] as const;

/**
 * Ultra-minimal icon-only footer (max 200px height) framed by bottom corner
 * sakura branches with 5 crisp charcoal social vector icons and zero extra text or boxes.
 */
export function Footer({ leftBranchSrc, rightBranchSrc }: FooterProps) {
  const { playZenChime } = useZenAudio();

  return (
    <footer className="relative w-full h-[170px] sm:h-[200px] max-h-[200px] overflow-hidden flex items-end justify-center pb-8 sm:pb-10">
      {/* Bottom-left sakura branch */}
      <div className="absolute bottom-0 left-0 w-[44vw] sm:w-[34vw] max-w-[420px] h-[155px] sm:h-[200px] pointer-events-none z-10">
        <ParallaxBranch
          src={leftBranchSrc}
          alt="Bottom left sakura branch"
          variant="footer-left"
          anchor="bottom-left"
          parallaxOffset={16}
          fadeOnMobile={false}
          className="h-full w-full opacity-75 sm:opacity-100"
          imageClassName="object-left-bottom"
        />
      </div>

      {/* Bottom-right sakura branch */}
      <div className="absolute bottom-0 right-0 w-[44vw] sm:w-[34vw] max-w-[420px] h-[155px] sm:h-[200px] pointer-events-none z-10">
        <ParallaxBranch
          src={rightBranchSrc}
          alt="Bottom right sakura branch"
          variant="footer-right"
          anchor="bottom-right"
          parallaxOffset={16}
          fadeOnMobile={false}
          className="h-full w-full opacity-75 sm:opacity-100"
          imageClassName="object-right-bottom"
        />
      </div>

      {/* Centered Single Row of 5 Pure Charcoal SVG Icons */}
      <nav
        aria-label="Social links"
        className="relative z-20 flex items-center justify-center gap-3 sm:gap-5"
      >
        {SOCIAL_LINKS.map((item, idx) => (
          <a
            key={item.name}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.name}
            title={item.name}
            onMouseEnter={() => playZenChime(idx)}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 text-[#1E293B] hover:text-[#BE185D] transition-all duration-200 hover:scale-115 cursor-pointer"
          >
            {item.icon}
          </a>
        ))}
      </nav>
    </footer>
  );
}
