"use client";

import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap, FaAward, FaExternalLinkAlt } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useJourney } from "../lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  work: FaBriefcase,
  education: FaGraduationCap,
  certification: FaAward,
};

export default function Journey() {
  const { t } = useLanguage();
  const timeline = useJourney();

  return (
    <section id="journey" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">
            {t("journey.title")}{" "}
            <span className="gradient-text">{t("journey.titleHighlight")}</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            {t("journey.subtitle")}
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const IconComponent = iconMap[item.type];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start gap-8"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 w-16 h-16 bg-white dark:bg-gray-900 rounded-full border-4 border-primary-500 flex items-center justify-center z-10 flex-shrink-0">
                    {IconComponent && <IconComponent className="w-8 h-8 text-primary-500" />}
                  </div>

                  {/* Content Card */}
                  <div className="w-full ml-24">
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                      <span className="inline-block px-4 py-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold mb-2 dark:text-white">{item.title}</h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                        {item.organization}
                      </p>

                      {/* Website Links */}
                      {item.website && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
                          >
                            <FaExternalLinkAlt className="w-4 h-4" />
                            <span>Website</span>
                          </a>
                          {'altWebsite' in item && item.altWebsite && (
                            <a
                              href={item.altWebsite}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
                            >
                              <FaExternalLinkAlt className="w-4 h-4" />
                              <span>Alt Site</span>
                            </a>
                          )}
                          {'ecomSite' in item && item.ecomSite && (
                            <a
                              href={item.ecomSite}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm text-accent-500 hover:text-accent-600 dark:text-accent-400 dark:hover:text-accent-300 transition-colors"
                            >
                              <FaExternalLinkAlt className="w-4 h-4" />
                              <span>E-commerce</span>
                            </a>
                          )}
                        </div>
                      )}

                      <p className="text-gray-600 dark:text-gray-400 mb-3">
                        {item.description}
                      </p>
                      {item.highlights && item.highlights.length > 0 && (
                        <div className="mt-4">
                          <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                            Key Achievements
                          </h4>
                          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            {item.highlights.map((highlight, i) => {
                              const isZRA =
                                highlight.includes("ZRA Smart Invoice");
                              return (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="text-primary-500 mt-1 flex-shrink-0">
                                    •
                                  </span>
                                  <span className="flex-1">
                                    {highlight}
                                    {isZRA && (
                                      <span className="ml-2 inline-block px-2 py-0.5 text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded">
                                        Gov Integration
                                      </span>
                                    )}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
