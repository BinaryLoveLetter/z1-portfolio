import type { MetadataRoute } from "next";
import { chirenguanShengBook, chirenguanShengReadSections } from "@/data/chirenguanSheng";
import { allCreations } from "@/data/creations";
import { allProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/showcase`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/showcase/binary-love-letter`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/showcase/cinematic-prelude`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = allProjects.map((project) => ({
    url: `${baseUrl}/apps/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const creationRoutes: MetadataRoute.Sitemap = allCreations
    .filter((creation) => creation.kind !== "resume")
    .map((creation) => ({
      url: `${baseUrl}${creation.links.detail}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: creation.status === "featured" ? 0.75 : 0.65,
    }));

  const chirenguanShengReadRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}${chirenguanShengBook.readPath}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...chirenguanShengReadSections.map((section) => ({
      url: `${baseUrl}${chirenguanShengBook.readPath}/${section.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.62,
    })),
  ];

  return [...staticRoutes, ...projectRoutes, ...creationRoutes, ...chirenguanShengReadRoutes];
}
