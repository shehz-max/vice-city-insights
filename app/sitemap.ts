import type { MetadataRoute } from "next";
import { getAllArticles, articleUrl, SITE_URL } from "@/lib/articles";

const STATIC_PATHS = [
  "",
  "/news",
  "/map",
  "/characters",
  "/story",
  "/missions",
  "/side-missions",
  "/guides",
  "/rumours",
  "/patch-notes",
  "/faq",
  "/checklist",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/disclaimer",
  "/search",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-11-26");
  return [
    ...STATIC_PATHS.map((p) => ({
      url: `${SITE_URL}${p || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...getAllArticles().map((a) => ({
      url: `${SITE_URL}${articleUrl(a.slug)}`,
      lastModified: new Date(a.updated),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
