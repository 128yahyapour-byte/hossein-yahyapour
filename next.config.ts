import type { NextConfig } from "next";

// Static export: the built site lands in out/ and is served as plain files
// (GitHub Pages, FreeMilk preview). No server runtime is needed.
// Set NEXT_PUBLIC_BASE_PATH when hosting under a sub-path (e.g. GitHub Pages
// project sites: /hossein-yahyapour). Leave unset for root-hosted previews.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
