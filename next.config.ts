import { join } from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Trims the fonts at the end of the build, then hands over to the host's adapter.
  adapterPath: join(process.cwd(), "scripts/fonts/adapter.mjs"),
  // The trim renames stylesheets, so they can't join the files Vercel shares between deployments by content hash.
  supportsImmutableAssets: false,
  // A stray package-lock.json in the home folder would otherwise be picked as the workspace root.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
