/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for GitHub Pages (served from lumieremedspa.skylinewebx.com).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    // All media is self-hosted from /public — no remote image hosts needed.
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
