import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // findAsset appends ?v=<content hash>, so a replaced photo gets a new URL and
    // a fresh optimized copy; omitting `search` allows that param. TTL 0 made
    // Vercel re-optimize on every request and burned the image quota.
    // shortcut: images not loaded via findAsset (hardcoded /celebrity/* paths)
    // stay cached up to 31 days, so rename the file to replace one.
    minimumCacheTTL: 2678400, // 31 days
    qualities: [75],
    // Few widths on purpose: every extra one is another billed transformation.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [128, 384],
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
