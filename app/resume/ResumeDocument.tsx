"use client";

import Link from "next/link";
import { FaArrowLeft, FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useJourney, useProfile, useSkills } from "../lib/data";
import { experience, site } from "../site";
import PrintButton from "./PrintButton";

/**
 * The résumé itself. Rendered only after the gate unlocks, so the locked
 * version never puts the document in the page HTML.
 */
export default function ResumeDocument() {
  const { t } = useLanguage();
  const profile = useProfile();
  const journey = useJourney();
  const skills = useSkills();

  const work = journey.filter((item) => item.type === "work");
  const education = journey.filter((item) => item.type !== "work");

  return (
    <div className="shell max-w-3xl pb-24 pt-28">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
        >
          <FaArrowLeft className="h-3.5 w-3.5" aria-hidden />
          {t("resume.back")}
        </Link>
        <PrintButton />
      </div>

      <article className="print-plain">
        <header className="border-b border-black/[0.08] pb-6 dark:border-white/10">
          <h1
            id="resume-title"
            tabIndex={-1}
            className="text-3xl font-bold tracking-tight outline-none"
          >
            {profile.name}
          </h1>
          <p className="mt-1 text-lg font-medium text-primary-700 dark:text-primary-300">
            {profile.title} · {experience.years}+ {t("resume.yearsExperience")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-600 dark:text-ink-300">
            <li>{site.email}</li>
            <li>{site.phone}</li>
            <li>{profile.location}</li>
            <li>
              <a
                href={site.socials.github}
                className="inline-flex items-center gap-1 hover:text-primary-600"
              >
                <FaGithub className="h-3.5 w-3.5" aria-hidden /> sayyedscholar
              </a>
            </li>
            <li>
              <a
                href={site.socials.linkedin}
                className="inline-flex items-center gap-1 hover:text-primary-600"
              >
                <FaLinkedin className="h-3.5 w-3.5" aria-hidden /> LinkedIn
              </a>
            </li>
          </ul>
        </header>

        <section className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("resume.summary")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
            {profile.description}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("resume.experience")}
          </h2>
          <div className="mt-4 space-y-6">
            {work.map((item) => (
              <div key={`${item.organization}-${item.year}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <span className="text-xs font-medium text-ink-500 dark:text-ink-400">
                    {item.year}
                  </span>
                </div>
                <p className="text-sm font-medium text-primary-700 dark:text-primary-300">
                  {item.organization}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {item.description}
                </p>
                {item.highlights.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-400"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("resume.skills")}
          </h2>
          <dl className="mt-3 space-y-2">
            {skills.categories.map((category) => (
              <div key={category.category} className="text-sm">
                <dt className="inline font-semibold">{category.category}: </dt>
                <dd className="inline text-ink-600 dark:text-ink-300">
                  {category.skills.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
            {t("resume.education")}
          </h2>
          <div className="mt-3 space-y-3">
            {education.map((item) => (
              <div key={`${item.title}-${item.year}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <span className="text-xs text-ink-500 dark:text-ink-400">
                    {item.year}
                  </span>
                </div>
                <p className="text-sm text-ink-600 dark:text-ink-300">
                  {item.organization} — {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
