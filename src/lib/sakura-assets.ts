import fs from "node:fs";
import path from "node:path";

export type SakuraAssetKey =
  | "hero-branch"
  | "story-branch"
  | "workflow-branch"
  | "projects-left"
  | "projects-right"
  | "card-corner-spray"
  | "skills-tree"
  | "skills-tree-bg"
  | "contact-branch"
  | "contact-branch-bg"
  | "footer-left"
  | "footer-right"
  | "chatbot-blossom"
  | "nav-vine-left"
  | "nav-vine-right"
  | "nav-vine-mid-front"
  | "nav-vine-mid-back";

export type SakuraAssetMap = Record<SakuraAssetKey, string | null>;

const ASSET_KEYS: SakuraAssetKey[] = [
  "hero-branch",
  "story-branch",
  "workflow-branch",
  "projects-left",
  "projects-right",
  "card-corner-spray",
  "skills-tree",
  "skills-tree-bg",
  "contact-branch",
  "contact-branch-bg",
  "footer-left",
  "footer-right",
  "chatbot-blossom",
  "nav-vine-left",
  "nav-vine-right",
  "nav-vine-mid-front",
  "nav-vine-mid-back",
];

const SUPPORTED_EXTENSIONS = [".avif", ".webp", ".png"] as const;

/**
 * Resolves available botanical artwork files inside public/sakura/ at render time
 * so missing assets never trigger 404 requests and seamlessly fall back to SVG art.
 */
export function getSakuraAssetMap(): SakuraAssetMap {
  const sakuraDir = path.join(process.cwd(), "public", "sakura");
  const result = {} as SakuraAssetMap;

  for (const key of ASSET_KEYS) {
    let foundPath: string | null = null;
    for (const ext of SUPPORTED_EXTENSIONS) {
      const candidate = path.join(sakuraDir, `${key}${ext}`);
      if (fs.existsSync(candidate)) {
        foundPath = `/sakura/${key}${ext}`;
        break;
      }
    }
    result[key] = foundPath;
  }

  return result;
}

/**
 * Checks whether an ambient audio track exists inside public/audio/.
 */
export function getZenAudioTrack(): string | null {
  const audioDir = path.join(process.cwd(), "public", "audio");
  for (const ext of [".ogg", ".mp3"]) {
    const candidate = path.join(audioDir, `zen-sakura-breeze${ext}`);
    if (fs.existsSync(candidate)) {
      return `/audio/zen-sakura-breeze${ext}`;
    }
  }
  return null;
}
