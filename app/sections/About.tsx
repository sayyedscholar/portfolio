"use client";

import { motion } from "framer-motion";
import { FaCode, FaDatabase, FaGlobe, FaLaptop } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useAbout } from "../lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2: FaCode,
  Database: FaDatabase,
  Globe: FaGlobe,
  Laptop: FaLaptop,
};

export default function About() {
  const { t } = useLanguage();
  const about = useAbout();

  // Use localized data directly from portfolio.json
  const aboutMe = about.descriptions.join(" ");
  const experienceYears = "10+";
  const projectsCompleted = "15+";

  return (
    <section
      id="about"
      className="py-20 px-4 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">
            {t("about.title")}{" "}
            <span className="gradient-text">{t("about.titleHighlight")}</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            {about.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-4 dark:text-white">{about.journeyTitle}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {aboutMe}
            </p>
            <div className="flex gap-4 mt-6">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">{experienceYears}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">{projectsCompleted}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Projects</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {about.highlights.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              return (
                <div
                  key={index}
                  className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  {IconComponent && <IconComponent className="w-10 h-10 text-primary-500 mb-3" />}
                  <h3 className="font-semibold mb-2 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">
            {t("about.coreQualities")}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {about.coreQualities.map((quality) => (
              <span
                key={quality}
                className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full font-medium"
              >
                {quality}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
