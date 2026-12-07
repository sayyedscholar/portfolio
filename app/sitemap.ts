import type { MetadataRoute } from "next";
import { projectEntries } from "./lib/projects";
import { site } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectEntries.map(({ slug }) => ({
      url: `${site.url}/work/${slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: `${site.url}/playground`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
