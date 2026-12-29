import type { MetadataRoute } from "next";
import { CASE_STUDIES, SITE_CONFIG } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "/services", priority: 0.95, freq: "weekly" as const },
    { path: "/case-studies", priority: 0.9, freq: "weekly" as const },
    ...CASE_STUDIES.map((study) => ({
      path: `/case-studies/${study.slug}`,
      priority: 0.85,
      freq: "monthly" as const,
    })),
    { path: "/about", priority: 0.9, freq: "monthly" as const },
    { path: "/creator-program", priority: 0.85, freq: "weekly" as const },
    { path: "/contact", priority: 0.85, freq: "monthly" as const },
    { path: "/careers", priority: 0.8, freq: "weekly" as const },
    { path: "/privacy-policy", priority: 0.3, freq: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.3, freq: "yearly" as const },
    { path: "/security-policy", priority: 0.3, freq: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.freq,
    priority: route.priority,
  }));
}
