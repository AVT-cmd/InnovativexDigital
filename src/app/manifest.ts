import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — Digital Marketing & Personal Branding Agency`,
    short_name: "Innovative X Digital",
    description: SITE_CONFIG.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0d3320",
    theme_color: "#1B5E38",
    categories: ["business", "marketing", "design", "technology"],
    icons: [
      {
        src: "/images/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
