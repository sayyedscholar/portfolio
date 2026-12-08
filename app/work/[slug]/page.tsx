import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/app/site";
import {
  englishText,
  getProjectEntry,
  projectEntries,
} from "@/app/lib/projects";
import CaseStudy from "./CaseStudy";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getProjectEntry(slug);
  if (!entry) return {};

  const title = englishText(entry.project.title);
  const description = englishText(entry.project.description).slice(0, 155);
  const url = `${site.url}/work/${entry.slug}`;

  return {
    title: `${title} — Case study`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getProjectEntry(slug);
  if (!entry) notFound();

  return <CaseStudy index={entry.index} />;
}
