import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { portfolioConfig } from "@/config/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: portfolioConfig.site.url, lastModified: new Date(), priority: 1 },
    ...projects.map((project) => ({ url: `${portfolioConfig.site.url}/projects/${project.slug}`, lastModified: new Date(), priority: 0.7 })),
  ];
}
