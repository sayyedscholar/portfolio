import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amaanullah Sayyed - Portfolio",
    short_name: "AS Portfolio",
    description: "Full Stack Developer Portfolio - PHP, Java, JavaScript, Flutter, and more",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#3b82f6",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "32x32 48x48 64x64 96x96 128x128 192x192 256x256 512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
