import type { MetadataRoute } from "next";
import { articles, projects, services } from "@/data/content";
import { SITE_URL } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/hizmetler",
    "/projeler",
    "/blog",
    "/hakkimizda",
    "/iletisim",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
    })),
    ...services.map((item) => ({
      url: `${SITE_URL}/hizmetler/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...projects.map((item) => ({
      url: `${SITE_URL}/projeler/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((item) => ({
      url: `${SITE_URL}/blog/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
