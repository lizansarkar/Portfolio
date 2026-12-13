import Link from "next/link";
import { HankoSeal } from "@/components/ui/HankoSeal";

export default function NotFound() {
  return (
    <main className="relative z-10 min-h-screen flex items-center justify-center p-6">
      <div className="sakura-glass max-w-md w-full p-8 text-center space-y-5">
        <div className="flex justify-center">
          <HankoSeal size={44} />
        </div>
        <h1
          className="text-4xl font-bold text-[#1E293B]"
          style={{ fontFamily: "var(--font-caveat)" }}
        >
          404 • Drifting Petal
        </h1>
        <p className="text-sm text-[#64748B] leading-relaxed">
          This path has drifted into the wind. Return to Lizan&apos;s Zen
          Sakura portfolio to explore AI workflows and case studies.
        </p>
        <Link
          href="/"
          className="sakura-cta inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
        >
          <span>🌸 Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
