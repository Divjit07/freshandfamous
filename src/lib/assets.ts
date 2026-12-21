import "server-only";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// Resolves optional imagery dropped into /public. Server-only (touches fs), so
// client components must receive resolved paths as props. Any slot without a
// file returns null and the UI falls back to its crafted placeholder — so the
// site works whether or not the renders have landed yet.
//
// URLs include a content-hash query (?v=…) so replacing a public asset at the
// same path busts Next’s image optimizer cache automatically. A hash, not the
// mtime: every Vercel build is a fresh git checkout with new mtimes, which
// re-optimized every image on every deploy.

const PUBLIC_DIR = path.join(process.cwd(), "public");

// Keyed by path + mtime so a file swapped while the dev server runs is re-hashed.
const hashes = new Map<string, string>();
function contentHash(abs: string, mtimeMs: number): string {
  const key = `${abs}:${mtimeMs}`;
  let hash = hashes.get(key);
  if (!hash) {
    hash = createHash("sha1").update(fs.readFileSync(abs)).digest("hex").slice(0, 10);
    hashes.set(key, hash);
  }
  return hash;
}

// First match wins. Modern formats preferred; PNG kept for transparent bottles.
const EXTENSIONS = ["webp", "avif", "png", "jpg", "jpeg"] as const;

/** Given a public-relative path without extension, return the served URL or null. */
export function findAsset(relativeNoExt: string): string | null {
  const clean = relativeNoExt.replace(/^\/+/, "");
  for (const ext of EXTENSIONS) {
    const rel = `${clean}.${ext}`;
    const abs = path.join(PUBLIC_DIR, rel);
    try {
      if (!fs.existsSync(abs)) continue;
      const { mtimeMs } = fs.statSync(abs);
      return `/${rel}?v=${contentHash(abs, mtimeMs)}`;
    } catch {
      // Unreadable path — treat as absent and keep the fallback.
    }
  }
  return null;
}

/** Resolve several slots at once, keyed for convenient destructuring. */
export function findAssets<K extends string>(
  slots: Record<K, string>,
): Record<K, string | null> {
  const out = {} as Record<K, string | null>;
  for (const key in slots) out[key] = findAsset(slots[key]);
  return out;
}
