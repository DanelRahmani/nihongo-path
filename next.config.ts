import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Vercel turns this on and collects the files under /_next/static/immutable during `next build`, before the font trim
  // (scripts/fonts/run.ts) renames the stylesheets: the renamed ones were never deployed and the site lost its styles.
  supportsImmutableAssets: false,
  // A stray package-lock.json in the home folder would otherwise be picked as the workspace root.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
