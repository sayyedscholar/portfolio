import portfolioData from "@/data/portfolio.json";

export type ProjectRecord = (typeof portfolioData.projects)[number];

export type EnglishText = string | { en?: string };

/** Titles are either plain strings (brand names) or localized objects. */
export const englishText = (value: EnglishText): string =>
  typeof value === "string" ? value : value.en ?? "";

export const slugify = (value: string): string =>
  value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * "PHP Platform" -> "php", ".NET Platform (Desktop)" -> "net-desktop".
 * Used only to disambiguate duplicate project titles, never as a filter.
 */
const platformToken = (platform: string): string =>
  slugify(platform).replace(/-?platform/g, "-").replace(/^-+|-+$/g, "");

const baseSlugs = portfolioData.projects.map((project) =>
  slugify(englishText(project.title as EnglishText)),
);

const baseCounts = baseSlugs.reduce((counts, slug) => {
  counts.set(slug, (counts.get(slug) ?? 0) + 1);
  return counts;
}, new Map<string, number>());

export type ProjectEntry = {
  index: number;
  slug: string;
  project: ProjectRecord;
};

export const projectEntries: ProjectEntry[] = portfolioData.projects.map(
  (project, index) => {
    const base = baseSlugs[index];
    const duplicate = (baseCounts.get(base) ?? 0) > 1;
    const token = platformToken(englishText(project.platform as EnglishText));
    return {
      index,
      slug: duplicate && token ? `${base}-${token}` : base,
      project,
    };
  },
);

export const getProjectEntry = (slug: string): ProjectEntry | undefined =>
  projectEntries.find((entry) => entry.slug === slug);

/** The four stacks the projects actually fall into. */
const PLATFORM_GROUPS = ["PHP", "Java", ".NET"] as const;

export type PlatformGroup = (typeof PLATFORM_GROUPS)[number];

export const platformGroup = (platform: string): PlatformGroup => {
  const value = platform.toLowerCase();
  if (value.includes(".net") || value.includes("dotnet")) return ".NET";
  if (value.includes("java")) return "Java";
  return "PHP";
};

export const platformGroups = PLATFORM_GROUPS;
