"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FaBriefcase,
  FaGraduationCap,
  FaAward,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";
import { useJourney } from "../lib/data";
import SectionHeader from "../components/SectionHeader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  work: FaBriefcase,
  education: FaGraduationCap,
  certification: FaAward,
};

export default function Journey() {
  const { t } = useLanguage();
  const timeline = useJourney();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="scroll-mt-24 border-y border-black/[0.06] bg-white/40 py-20 sm:py-24 dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.experience")}
          title={t("journey.title")}
          highlight={t("journey.titleHighlight")}
          subtitle={t("journey.subtitle")}
        />

        <ol className="mt-12 space-y-3">
          {timeline.map((item, index) => {
            const Icon = iconMap[item.type] ?? FaBriefcase;
            return (
              <motion.li
                key={`${item.title}-${index}`}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="grid gap-4 rounded-2xl border border-transparent px-1 py-6 sm:grid-cols-[7.5rem_1fr] sm:gap-6 sm:px-4 sm:hover:border-black/[0.06] sm:hover:bg-white/60 dark:sm:hover:border-white/10 dark:sm:hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span dir="ltr"
                    className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                    {item.year.replace(/Present/g, t("journey.present"))}
                  </span>
                </div>

                <div className="relative border-s border-black/[0.08] ps-6 dark:border-white/10">
                  <span className="absolute -start-[13px] top-1 grid h-6 w-6 place-items-center rounded-full border border-black/[0.06] bg-white text-primary-500 dark:border-white/10 dark:bg-ink-900">
                    <Icon className="h-3 w-3" aria-hidden />
                  </span>

                  <h3 className="text-lg font-semibold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-primary-700 dark:text-primary-300">
                    {item.organization}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-3">
                    {item.website && (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
                      >
                        {t("journey.website")}
                        <FaArrowUpRightFromSquare className="h-3 w-3" aria-hidden />
                      </a>
                    )}
                    {"ecomSite" in item && item.ecomSite && (
                      <a
                        href={item.ecomSite as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
                      >
                        {t("journey.ecommerce")}
                        <FaArrowUpRightFromSquare className="h-3 w-3" aria-hidden />
                      </a>
                    )}
                  </div>

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                      {item.description}
                    </p>
                  )}

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {item.highlights.map((highlight, i) => {
                        const isGovernment = highlight.includes("ZRA Smart Invoice");
                        return (
                          <li
                            key={i}
                            className="flex gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                          >
                            <span
                              aria-hidden
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-400"
                            />
                            <span>
                              {highlight}
                              {isGovernment && (
                                <span className="ms-2 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[0.7rem] font-semibold text-emerald-700 dark:text-emerald-300">
                                  {t("journey.government")}
                                </span>
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
