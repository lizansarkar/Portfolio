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
  | "nav-vine-mid-back"
  | "nav-vine-mid-left"
  | "nav-vine-mid-right"
  | "sakura-drop-blossom"
  | "sakura-drop-petal";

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
  "nav-vine-mid-left",
  "nav-vine-mid-right",
  "sakura-drop-blossom",
  "sakura-drop-petal",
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

const AUDIO_EXTENSIONS = [".mp3", ".ogg", ".m4a", ".wav"] as const;

/**
 * Resolves the user's background music track inside public/audio/, public/sakura/,
 * or public/ without hardcoding filenames, URL-encoding filenames safely for HTML5 Audio.
 */
export function getZenAudioTrack(): string | null {
  const publicDir = path.join(process.cwd(), "public");
  const candidateDirs = [
    { dir: path.join(publicDir, "audio"), urlPrefix: "/audio" },
    { dir: path.join(publicDir, "sakura"), urlPrefix: "/sakura" },
    { dir: publicDir, urlPrefix: "" },
  ];

  for (const { dir, urlPrefix } of candidateDirs) {
    if (!fs.existsSync(dir)) continue;

    // Prefer standard zen-sakura-breeze filename if present
    for (const ext of AUDIO_EXTENSIONS) {
      const preferred = `zen-sakura-breeze${ext}`;
      if (fs.existsSync(path.join(dir, preferred))) {
        return `${urlPrefix}/${encodeURIComponent(preferred)}`;
      }
    }

    // Otherwise load the first matching audio track placed in the directory
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const lower = entry.name.toLowerCase();
      if (AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
        return `${urlPrefix}/${encodeURIComponent(entry.name)}`;
      }
    }
  }

  return null;
}
