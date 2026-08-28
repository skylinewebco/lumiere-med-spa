/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All media is self-hosted from /public — no remote image hosts needed.
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
