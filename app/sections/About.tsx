"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaCode, FaDatabase, FaGlobe, FaLaptop } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useAbout, getSkills } from "../lib/data";
import SectionHeader from "../components/SectionHeader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2: FaCode,
  Database: FaDatabase,
  Globe: FaGlobe,
  Laptop: FaLaptop,
};

export default function About() {
  const { t } = useLanguage();
  const about = useAbout();
  const stats = getSkills().stats;
  const reduceMotion = useReducedMotion();

  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          kicker={t("nav.about")}
          title={t("about.title")}
          highlight={t("about.titleHighlight")}
          subtitle={about.subtitle}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <motion.div {...reveal}>
            <div className="space-y-4 text-[0.975rem] leading-relaxed text-ink-600 dark:text-ink-300">
              {about.descriptions.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-black/[0.06] pt-6 dark:border-white/10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div {...reveal} className="grid gap-3 sm:grid-cols-2">
            {about.highlights.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={`${item.title}-${index}`}
                  className="card p-5 transition-colors hover:border-primary-300 dark:hover:border-primary-700"
                >
                  {Icon && (
                    <Icon className="mb-3 h-5 w-5 text-primary-500" aria-hidden />
                  )}
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          {...reveal}
          className="mt-10 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-8 dark:border-white/10"
        >
          <h3 className="me-2 text-sm font-semibold text-ink-500 dark:text-ink-400">
            {t("about.coreQualities")}
          </h3>
          {about.coreQualities.map((quality) => (
            <span key={quality} className="chip">
              {quality}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
