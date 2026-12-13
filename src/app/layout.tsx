import type { Metadata } from "next";
import { Caveat, Open_Sans } from "next/font/google";
import "./globals.css";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { getZenAudioTrack } from "@/lib/sakura-assets";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Lotifur Rahman (Lizan) — Full-Stack Developer & AI Workflow Architect",
  description:
    "Bringing human ideas to life 10x faster with AI. Minimalist Japanese Zen Sakura developer portfolio of Lotifur Rahman (Lizan): Next.js 15, React 19, TypeScript, Spatial Web, and Agentic AI Workflows.",
  keywords: [
    "Lotifur Rahman",
    "Lizan",
    "Full-Stack Developer",
    "AI Workflow Architect",
    "Next.js",
    "React",
    "TypeScript",
    "Three.js",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const audioTrack = getZenAudioTrack();

  return (
    <html
      lang="en"
      className={`${caveat.variable} ${openSans.variable} scroll-smooth`}
    >
      <body className="antialiased relative text-[#334155] selection:bg-[#FCE7F3] selection:text-[#4C1D3D]">
        {/* Ultra-subtle global Washi paper grain overlay */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 washi-grain"
        />
        <AudioProvider audioSrc={audioTrack}>{children}</AudioProvider>
      </body>
    </html>
  );
}
