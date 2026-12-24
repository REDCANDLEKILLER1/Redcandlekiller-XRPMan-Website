/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // GitHub Pages static export (no server dependency)
  poweredByHeader: false,
  env: {
    // Vercel injects VERCEL_GIT_COMMIT_SHA at build time. Locally this is
    // undefined and the diagnostics panel shows "unavailable".
    NEXT_PUBLIC_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
  },
};

export default nextConfig;
