"use client";

import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { useLanguage } from "../../lib/LanguageContext";
import { useProjects } from "../../lib/data";
import { projectEntries } from "../../lib/projects";
import { site } from "../../site";

export default function CaseStudy({ index }: { index: number }) {
  const { t } = useLanguage();
  const projects = useProjects();
  const project = projects[index];
  if (!project) return null;

  const total = projects.length;
  const previous = projectEntries[(index - 1 + total) % total];
  const next = projectEntries[(index + 1) % total];
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="shell max-w-4xl pb-24 pt-28">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 transition-colors hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
      >
        <FaArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
        {t("caseStudy.back")}
      </Link>

      <header className="mt-8">
        <p className="eyebrow font-mono">
          {t("caseStudy.kicker")} / {number}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 dark:text-ink-300 sm:text-lg">
          {project.description}
        </p>
      </header>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-black/[0.08] bg-black/[0.08] sm:grid-cols-3 dark:border-white/10 dark:bg-white/10">
        <div className="bg-[var(--page-raised)] p-5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("caseStudy.platform")}
          </dt>
          <dd className="mt-1.5 text-sm font-medium">{project.platform}</dd>
        </div>
        <div className="bg-[var(--page-raised)] p-5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("caseStudy.team")}
          </dt>
          <dd className="mt-1.5 text-sm font-medium">
            {t("caseStudy.teamCount").replace("{count}", String(project.teamSize))}
          </dd>
        </div>
        <div className="bg-[var(--page-raised)] p-5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("caseStudy.stackSize")}
          </dt>
          <dd className="mt-1.5 text-sm font-medium">
            {project.technologies.length}
          </dd>
        </div>
      </dl>

      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
          {t("caseStudy.role")}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-700 dark:text-ink-200">
          {project.role}
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
          {t("caseStudy.whatItDoes")}
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {project.features.map((feature, featureIndex) => (
            <li
              key={feature}
              className="flex gap-3 rounded-xl border border-black/[0.06] bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span
                aria-hidden
                className="pt-0.5 font-mono text-[0.65rem] text-primary-600 dark:text-primary-300"
              >
                {String(featureIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-relaxed text-ink-700 dark:text-ink-200">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
          {t("caseStudy.stack")}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li key={technology} className="chip font-mono text-[0.75rem]">
              {technology}
            </li>
          ))}
        </ul>
      </section>

      {(project.demoUrl || project.githubUrl) && (
        <div className="mt-8 flex flex-wrap gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden />
              {t("caseStudy.live")}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FaCode className="h-3.5 w-3.5" aria-hidden />
              {t("caseStudy.code")}
            </a>
          )}
        </div>
      )}

      <nav
        aria-label={t("caseStudy.moreWork")}
        className="mt-16 grid gap-3 border-t border-black/[0.08] pt-8 sm:grid-cols-2 dark:border-white/10"
      >
        <Link
          href={`/work/${previous.slug}`}
          className="card group p-5 transition-colors hover:border-primary-300/70 dark:hover:border-primary-400/40"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
            <FaArrowLeft
              className="h-3 w-3 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5"
              aria-hidden
            />
            {t("caseStudy.previous")}
          </span>
          <span className="mt-2 block font-semibold tracking-tight">
            {projects[previous.index].title}
          </span>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="card group p-5 transition-colors hover:border-primary-300/70 dark:hover:border-primary-400/40 sm:text-end"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
            {t("caseStudy.next")}
            <FaArrowRight
              className="h-3 w-3 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              aria-hidden
            />
          </span>
          <span className="mt-2 block font-semibold tracking-tight">
            {projects[next.index].title}
          </span>
        </Link>
      </nav>

      <section className="card mt-12 border-primary-500/15 bg-primary-50/40 p-6 dark:border-primary-500/20 dark:bg-primary-500/[0.05] sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">
          {t("caseStudy.ctaTitle")}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600 dark:text-ink-300">
          {t("caseStudy.ctaBody")}
        </p>
        <a href={`mailto:${site.email}`} className="btn btn-primary mt-4">
          {t("caseStudy.ctaButton")}
          <FaArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
        </a>
      </section>
    </div>
  );
}
