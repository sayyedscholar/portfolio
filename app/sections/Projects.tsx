"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { FaCode, FaChevronDown } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useProjects } from "../lib/data";
import SectionHeader from "../components/SectionHeader";

const covers = [
  "from-sky-500/90 via-cyan-400/80 to-blue-600/90",
  "from-violet-500/90 via-purple-400/80 to-indigo-600/90",
  "from-emerald-500/85 via-teal-400/80 to-cyan-600/90",
  "from-amber-500/85 via-orange-400/80 to-rose-500/90",
  "from-rose-500/85 via-pink-400/80 to-fuchsia-600/90",
  "from-slate-500/85 via-slate-400/80 to-slate-700/90",
];

export default function Projects() {
  const { t } = useLanguage();
  const projects = useProjects();
  const [selectedTech, setSelectedTech] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const technologies = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((project) => project.technologies))).sort(
        (a, b) => a.localeCompare(b),
      ),
    [projects],
  );

  const filtered = useMemo(
    () =>
      selectedTech === "all"
        ? projects
        : projects.filter((project) =>
            project.technologies.includes(selectedTech),
          ),
    [projects, selectedTech],
  );

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            kicker={t("kicker.selectedWork")}
            title={t("projects.title")}
            highlight={t("projects.titleHighlight")}
            subtitle={t("projects.subtitle")}
          />

          <div className="flex items-center gap-3">
            <label
              htmlFor="tech-filter"
              className="text-sm font-medium text-ink-500 dark:text-ink-400"
            >
              {t("projects.filterBy")}
            </label>
            <select
              id="tech-filter"
              value={selectedTech}
              onChange={(event) => {
                setSelectedTech(event.target.value);
                setOpenIndex(null);
              }}
              className="field w-auto min-w-36 py-2 text-sm"
            >
              <option value="all">{t("projects.all")}</option>
              {technologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-4 text-sm text-ink-500 dark:border-white/10 dark:text-ink-400">
          <p>
            {filtered.length} {t("projects.showing")}
          </p>
          {selectedTech !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedTech("all")}
              className="text-xs font-medium text-primary-700 hover:underline dark:text-primary-300"
            >
              {t("projects.clear")}
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filtered.map((project, index) => {
            const globalIndex = projects.indexOf(project);
            const isOpen = openIndex === globalIndex;
            return (
              <motion.article
                key={`${project.title}-${globalIndex}`}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
                className="card group flex flex-col overflow-hidden"
              >
                <div
                  className={`relative flex h-28 items-end justify-between bg-gradient-to-br p-5 text-white ${covers[globalIndex % covers.length]}`}
                >
                  <span
                    aria-hidden
                    className="absolute -end-6 -top-8 text-[7rem] font-bold leading-none text-white/10"
                  >
                    {String(globalIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="relative rounded-full bg-black/20 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                    {project.platform}
                  </span>
                  <span className="relative text-xs font-medium text-white/80">
                    {t("projects.teamOf")} {project.teamSize}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-ink-100 px-2 py-0.5 text-[0.7rem] font-medium text-ink-600 dark:bg-white/[0.06] dark:text-ink-300"
                      >
                        {tech}
                      </li>
                    ))}
                    {project.technologies.length > 5 && (
                      <li className="rounded-md bg-ink-100 px-2 py-0.5 text-[0.7rem] font-medium text-ink-600 dark:bg-white/[0.06] dark:text-ink-300">
                        +{project.technologies.length - 5}
                      </li>
                    )}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                      aria-expanded={isOpen}
                      aria-controls={`project-${globalIndex}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 dark:text-primary-300"
                    >
                      {isOpen ? t("projects.hideDetails") : t("projects.viewDetails")}
                      <FaChevronDown
                        className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
                        >
                          <FiExternalLink className="h-3.5 w-3.5" aria-hidden />
                          {t("projects.liveDemo")}
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
                        >
                          <FaCode className="h-3.5 w-3.5" aria-hidden />
                          {t("projects.github")}
                        </a>
                      )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`project-${globalIndex}`}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 space-y-4 border-t border-black/[0.06] pt-5 dark:border-white/10">
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                              {t("projects.keyFeatures")}
                            </h4>
                            <ul className="mt-2 space-y-1.5">
                              {project.features.map((feature) => (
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
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                              {t("projects.myRole")}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                              {project.role}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                              {t("projects.technologiesUsed")}
                            </h4>
                            <ul className="mt-2 flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <li key={tech} className="chip">
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
