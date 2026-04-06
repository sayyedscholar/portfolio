"use client";

import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { FaCode, FaFilter } from "react-icons/fa";
import { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { getProjects } from "../lib/data";

export default function Projects() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const projects = getProjects();

  // Extract all unique technologies
  const allTechnologies = Array.from(
    new Set(projects.flatMap((p) => p.technologies))
  ).sort();

  // Filter projects by selected technology
  const filteredProjects = selectedTech
    ? projects.filter((p) => p.technologies.includes(selectedTech))
    : projects;

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">
            {t("projects.title")}{" "}
            <span className="gradient-text">
              {t("projects.titleHighlight")}
            </span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            {t("projects.subtitle")}
          </p>

          {/* Technology Filter */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaFilter className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Filter by Technology
              </span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setSelectedTech(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedTech === null
                    ? "bg-primary-500 text-white shadow-md"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                All
              </button>
              {allTechnologies.map((tech) => (
                <button
                  key={tech}
                  onClick={() => setSelectedTech(tech === selectedTech ? null : tech)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedTech === tech
                      ? "bg-primary-500 text-white shadow-md"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="space-y-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 dark:text-white">{project.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                        {project.platform}
                      </span>
                      <span className="px-3 py-1 bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 rounded-full text-sm font-medium">
                        {t("projects.teamOf")} {project.teamSize}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm font-medium hover:shadow-md transition-all"
                        >
                          <FiExternalLink className="w-3.5 h-3.5" />
                          {t("projects.liveDemo")}
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:shadow-md transition-all"
                        >
                          <FaCode className="w-3.5 h-3.5" />
                          {t("projects.github")}
                        </a>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setSelectedProject(
                        selectedProject === index ? null : index,
                      )
                    }
                    className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <FaCode className="w-4 h-4" />
                    {selectedProject === index
                      ? t("projects.hideDetails")
                      : t("projects.viewDetails")}
                  </button>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>

                {selectedProject === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold mb-3 text-primary-600 dark:text-primary-400">
                          {t("projects.keyFeatures")}
                        </h4>
                        <ul className="space-y-2">
                          {project.features.map((feature, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-gray-600 dark:text-gray-300"
                            >
                              <span className="text-primary-500 mt-1">▸</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-primary-600 dark:text-primary-400">
                          {t("projects.technologiesUsed")}
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <h4 className="font-bold mb-2 text-primary-600 dark:text-primary-400">
                          {t("projects.myRole")}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300">
                          {project.role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
