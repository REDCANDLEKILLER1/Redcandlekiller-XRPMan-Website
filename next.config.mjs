/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // GitHub Pages static export (no server dependency)
  images: { unoptimized: true }, // no image-optimizer server on Pages — serve art files directly (2026-12-24: every <Image> 404'd via /_next/image)
  poweredByHeader: false,
  env: {
    // Vercel injects VERCEL_GIT_COMMIT_SHA at build time. Locally this is
    // undefined and the diagnostics panel shows "unavailable".
    NEXT_PUBLIC_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
  },
};

export default nextConfig;
