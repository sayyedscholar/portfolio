"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useProjects } from "../lib/data";
import {
  platformGroup,
  platformGroups,
  projectEntries,
  type PlatformGroup,
} from "../lib/projects";
import SectionHeader from "../components/SectionHeader";

type Filter = "all" | PlatformGroup;

/**
 * Bento slots: featured and the second project are wide, the middle pair is
 * square, the fifth is wide and the last closes the grid edge-to-edge. A
 * project keeps its slot while filtering, so the rhythm survives.
 */
const spanFor = (index: number) => {
  if (index === 5) return "sm:col-span-2 lg:col-span-4";
  if (index === 0 || index === 1 || index === 4)
    return "sm:col-span-2 lg:col-span-2";
  return "";
};

export default function Projects() {
  const { t } = useLanguage();
  const projects = useProjects();
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const map = new Map<PlatformGroup, number>();
    for (const project of projects) {
      const group = platformGroup(project.platform);
      map.set(group, (map.get(group) ?? 0) + 1);
    }
    return map;
  }, [projects]);

  const filtered = useMemo(
    () =>
      projects
        .map((project, index) => ({ project, index }))
        .filter(({ project }) =>
          filter === "all" ? true : platformGroup(project.platform) === filter,
        ),
    [projects, filter],
  );

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.selectedWork")}
          title={t("projects.title")}
          highlight={t("projects.titleHighlight")}
          subtitle={t("projects.subtitle")}
        />

        <div
          role="group"
          aria-label={t("projects.filterLabel")}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {(["all", ...platformGroups] as Filter[]).map((group) => {
            const active = filter === group;
            const label =
              group === "all" ? t("projects.allPlatforms") : group;
            const count = group === "all" ? projects.length : counts.get(group) ?? 0;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setFilter(group)}
                aria-pressed={active}
                disabled={count === 0}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  active
                    ? "bg-ink-900 text-white dark:bg-white dark:text-ink-950"
                    : "border border-black/[0.08] bg-white/60 text-ink-600 hover:text-ink-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300 dark:hover:text-white"
                }`}
              >
                {label}
                <span
                  className={`font-mono text-[0.65rem] ${
                    active ? "text-white/60 dark:text-ink-950/60" : "text-ink-400"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
          <p className="ms-auto text-sm text-ink-500 dark:text-ink-400">
            {filtered.length} {t("projects.showing")}
          </p>
        </div>

        <div className="mt-6 grid auto-rows-[minmax(11rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map(({ project, index }, order) => {
            const slug = projectEntries[index]?.slug;
            const featured = index === 0;
            const technologies = project.technologies.slice(0, featured ? 5 : 3);
            const extra = project.technologies.length - technologies.length;

            return (
              <motion.article
                key={`${project.title}-${index}`}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: Math.min(order * 0.04, 0.2) }}
                className={`min-w-0 ${spanFor(index)}`}
              >
                <Link
                  href={`/work/${slug}`}
                  className={`card group relative flex h-full flex-col overflow-hidden p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary-300/70 hover:shadow-[0_18px_40px_-30px_rgba(2,132,199,0.7)] dark:hover:border-primary-400/40 sm:p-6 ${
                    featured
                      ? "bg-[linear-gradient(135deg,rgba(14,165,233,0.06),transparent_45%,rgba(139,92,246,0.06))]"
                      : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -top-4 end-3 select-none font-mono text-[5.5rem] font-bold leading-none text-ink-900/[0.035] dark:text-white/[0.045] ${
                      featured ? "hidden" : ""
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
                      {project.platform}
                    </span>
                    {featured && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/20 bg-primary-500/[0.08] px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-primary-700 dark:text-primary-300">
                        <span
                          aria-hidden
                          className="h-1 w-1 rounded-full bg-primary-500"
                        />
                        {t("projects.featured")}
                      </span>
                    )}
                  </div>

                  <div className="relative mt-5 flex-1">
                    <h3
                      className={`font-semibold tracking-tight ${
                        featured ? "text-2xl sm:text-[1.75rem]" : "text-lg"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300 ${
                        featured ? "line-clamp-4" : "line-clamp-3"
                      }`}
                    >
                      {project.description}
                    </p>

                    {featured && project.features.length > 0 && (
                      <ul className="mt-5 space-y-1.5">
                        {project.features.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                          >
                            <span
                              aria-hidden
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-400"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative mt-5 flex items-end justify-between gap-3">
                    <ul className="flex min-w-0 flex-wrap gap-1.5">
                      {technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-black/[0.06] bg-white/60 px-1.5 py-0.5 font-mono text-[0.65rem] text-ink-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-300"
                        >
                          {tech}
                        </li>
                      ))}
                      {extra > 0 && (
                        <li className="px-1 py-0.5 font-mono text-[0.65rem] text-ink-400 dark:text-ink-500">
                          +{extra}
                        </li>
                      )}
                    </ul>

                    <span
                      aria-hidden
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/[0.08] text-ink-500 transition-colors group-hover:border-primary-400/60 group-hover:text-primary-600 dark:border-white/10 dark:text-ink-400 dark:group-hover:text-primary-300"
                    >
                      <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-sm text-ink-500 dark:text-ink-400">
            {t("projects.empty")}
          </p>
        )}
      </div>
    </section>
  );
}
