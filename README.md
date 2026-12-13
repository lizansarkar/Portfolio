# Lotifur Rahman (Lizan) — Zen Sakura Developer Portfolio

Minimalist **Japanese Zen Sakura** portfolio for **Lotifur Rahman (Lizan) — Full-Stack Developer & AI Workflow Architect**, built with Next.js 15 (App Router), React 19, TypeScript (Strict Mode), Tailwind CSS v4, Motion (Framer Motion), GSAP (`ScrollTrigger`), and Vercel AI SDK (`@ai-sdk/google` + `gemini-2.5-flash`).

## Features

- **3-Layer 2.5D Botanical System:** Layered transparent `.avif` cherry blossom branches in `public/sakura/` wrapped in `<ParallaxBranch>` (`ScrollTrigger` + GPU wind sway), interactive blooming SVG blossoms, and an HTML5 2D `<canvas>` petal wind-physics engine (`SakuraWindCanvas`).
- **Floating Glassmorphism Navbar:** Hanko stamp mark (`定師` / `Lizan`), `IntersectionObserver` scroll-spy active pill, Zen sound toggle, and mobile drawer.
- **7 Responsive Sections:** Hero (`HOW I STEER AI` preview strip + Resume modal), Story (philosophy & milestones timeline), AI Workflow (4 pillars + velocity comparison), Featured Projects (6 case studies + dynamic `AI Thought Process` modal), Interactive Blooming Skills Tree (desktop branch layout + mobile progression stem), Contact (`lizansarkar16@gmail.com` copyable email + validated inquiry form), and minimal icon-only Footer.
- **Ambient Zen Audio & Zero-KB Micro-SFX:** Lazy-loaded `AudioProvider` (`preload="none"`, `visibilitychange` auto-pause, Web Audio chime synthesis + optional `public/audio/zen-sakura-breeze.ogg` / `.mp3` support).
- **Floating Sakura AI Career Assistant:** Standalone blooming blossom launcher opening a frosted chat window with 0ms cached quick prompts and streaming `/api/chat` responses powered by Gemini 2.5 Flash (with graceful local fallback when `GEMINI_API_KEY` is unset).

## Getting Started

```bash
npm install
cp .env.example .env.local # Add GEMINI_API_KEY
npm run dev
```

## Build & Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Custom Asset Slots

- Botanical `.avif` overlays live in `public/sakura/` (`hero-branch.avif`, `story-branch.avif`, `workflow-branch.avif`, `skills-tree.avif`, `contact-branch.avif`, `footer-left.avif`, `footer-right.avif`, `chatbot-blossom.avif`).
- Optional ambient audio track can be placed at `public/audio/zen-sakura-breeze.ogg` or `.mp3` (automatically falls back to procedural Web Audio Zen breeze if omitted).
