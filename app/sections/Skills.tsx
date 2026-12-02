"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";
import { useSkills } from "../lib/data";
import SectionHeader from "../components/SectionHeader";

export default function Skills() {
  const { t } = useLanguage();
  const { categories } = useSkills();
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.toolkit")}
          title={t("skills.title")}
          highlight={t("skills.titleHighlight")}
          subtitle={t("skills.subtitle")}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}
              className="card p-5"
            >
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                {category.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
