/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1200, 1600],
    // Next 16 blocks local images with query strings unless they match a
    // pattern. These are the only local sources the app renders.
    localPatterns: [
      { pathname: "/profile.jpg", search: "" },
      { pathname: "/api/qr" },
    ],
  },
};

module.exports = nextConfig;
