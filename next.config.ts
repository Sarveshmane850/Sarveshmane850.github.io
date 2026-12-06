import type { NextConfig } from "next";

// `npm run export` produces a fully static site in /out (Netlify, GitHub Pages, any static host).
// `npm run build` produces a regular Next.js build (Vercel, Node).
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStatic ? { output: "export", images: { unoptimized: true }, trailingSlash: true } : {}),
  // Relative asset paths, only for single-page previews served from an unknown base path.
  ...(process.env.RELATIVE_ASSETS === "1" ? { assetPrefix: "." } : {}),
};

export default nextConfig;
