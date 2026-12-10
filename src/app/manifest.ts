import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: "Innovate X",
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#1B5E38",
    icons: [
      {
        src: "/images/logo-mark.png",
        sizes: "176x176",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
