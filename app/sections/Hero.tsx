"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaEnvelope,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { getSocial, getTechnologies, useHero, useProfile } from "../lib/data";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  email: FaEnvelope,
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  facebook: FaFacebook,
};

const socialNames: Record<string, string> = {
  email: "Email",
  github: "GitHub",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
};

export default function Hero() {
  const { t } = useLanguage();
  const profile = useProfile();
  const hero = useHero();
  const social = getSocial();
  const technologies = getTechnologies();
  const reduceMotion = useReducedMotion();

  const fade = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-28 sm:pt-32">
      <div className="shell">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:gap-16">
          <div>
            <motion.div {...fade(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/70 px-3 py-1.5 text-xs font-medium text-ink-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-ink-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t("hero.available")}
              </span>
            </motion.div>

            <motion.h1
              {...fade(0.05)}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="block text-ink-500 dark:text-ink-400">
                {hero.greeting}
              </span>
              <span className="gradient-text mt-1 block">{profile.name}</span>
            </motion.h1>

            <motion.p
              {...fade(0.1)}
              className="mt-4 text-lg font-medium text-ink-700 dark:text-ink-200"
            >
              {profile.title}
            </motion.p>

            <motion.p
              {...fade(0.15)}
              className="mt-3 max-w-xl text-base leading-relaxed text-ink-500 dark:text-ink-400"
            >
              {profile.description}
            </motion.p>

            <motion.div
              {...fade(0.2)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#contact" className="btn btn-primary">
                {t("hero.getInTouch")}
                <FaArrowRight className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a href="#projects" className="btn btn-secondary">
                {t("hero.viewProjects")}
              </a>
              <a
                href="/resume"
                className="btn border border-transparent text-ink-600 hover:text-primary-600 dark:text-ink-300 dark:hover:text-primary-300"
              >
                <FaDownload className="h-3.5 w-3.5" aria-hidden />
                {t("hero.resume")}
              </a>
            </motion.div>

            <motion.div
              {...fade(0.25)}
              className="mt-8 flex items-center gap-2"
            >
              {Object.entries(social).map(([key, href]) => {
                const Icon = socialIcons[key];
                if (!Icon) return null;
                const isEmail = key === "email";
                return (
                  <a
                    key={key}
                    href={href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    aria-label={socialNames[key]}
                    title={socialNames[key]}
                    className="grid h-10 w-10 place-items-center rounded-full border border-black/[0.06] bg-white/70 text-ink-600 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-primary-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            {...fade(0.15)}
            className="relative mx-auto w-full max-w-[20rem] md:max-w-none"
          >
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(99,102,241,0.22),transparent_75%)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(99,102,241,0.3),transparent_75%)]"
            />
            <div className="overflow-hidden rounded-[1.75rem] border border-black/[0.08] bg-white p-2 shadow-[0_30px_60px_-34px_rgba(24,24,27,0.35)] dark:border-white/10 dark:bg-white/[0.04]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-ink-100 dark:bg-ink-800">
                <Image
                  src={profile.image}
                  alt={`${profile.name} — ${profile.title}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 88vw, 420px"
                  className="object-cover object-[50%_12%]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                    {t("hero.basedIn")}
                  </p>
                  <p className="text-sm font-semibold">{profile.location}</p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {t("hero.availableShort")}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quiet stack strip instead of scattered floating icons */}
      <div className="mt-14 overflow-hidden border-y border-black/[0.06] py-4 dark:border-white/10">
        <div className="marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((pass) => (
            <div
              key={pass}
              aria-hidden={pass === 1}
              className="flex items-center gap-8"
            >
              {technologies.slice(0, 18).map((tech) => (
                <span
                  key={`${pass}-${tech.name}`}
                  className="flex items-center gap-8 text-sm font-medium text-ink-500 dark:text-ink-400"
                >
                  {tech.name}
                  <span aria-hidden className="text-ink-300 dark:text-ink-700">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
