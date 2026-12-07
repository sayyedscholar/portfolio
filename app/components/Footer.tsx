"use client";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useProfile } from "../lib/data";
import { site } from "../site";

const socials = [
  { icon: FaGithub, href: site.socials.github, label: "GitHub" },
  { icon: FaLinkedin, href: site.socials.linkedin, label: "LinkedIn" },
  { icon: FaInstagram, href: site.socials.instagram, label: "Instagram" },
  { icon: FaFacebook, href: site.socials.facebook, label: "Facebook" },
  { icon: FaEnvelope, href: `mailto:${site.email}`, label: "Email" },
];

export default function Footer() {
  const { t, language } = useLanguage();
  const profile = useProfile();
  const year = new Date().getFullYear();
  const nameWords = profile.name.split(/\s+/).filter(Boolean);
  const initials = (
    (nameWords[0]?.charAt(0) ?? "") +
    (nameWords.length > 1 ? nameWords[nameWords.length - 1].charAt(0) : "")
  ).toUpperCase();

  const links = [
    { href: "/#about", label: t("nav.about") },
    { href: "/#journey", label: t("nav.journey") },
    { href: "/#projects", label: t("nav.projects") },
    { href: "/playground", label: t("nav.playground") },
    { href: "/#contact", label: t("nav.contact") },
    { href: "/resume", label: t("hero.resume") },
  ];

  return (
    <footer className="border-t border-black/[0.06] bg-white/50 dark:border-white/10 dark:bg-ink-950/60">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-600 text-sm font-bold text-white">
                {initials.split("").join(language === "en" ? "" : " ")}
              </span>
              <span className="font-semibold tracking-tight">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500 dark:text-ink-400">
              {t("footer.description")}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-sm font-medium text-primary-700 hover:underline dark:text-primary-300"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label={t("footer.navLabel")}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
              {t("footer.quickLinks")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-600 transition-colors hover:text-primary-600 dark:text-ink-300 dark:hover:text-primary-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
              {t("footer.connect")}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel={social.label === "Email" ? undefined : "noopener noreferrer"}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-black/[0.06] bg-white text-ink-600 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-primary-300"
                  aria-label={social.label}
                  title={social.label}
                >
                  <social.icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">
              {profile.location}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-black/[0.06] pt-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-ink-400">
          <p>
            © {year} {profile.name}. {t("footer.copyright")}
          </p>
          <p>{t("footer.builtWith")}</p>
        </div>
      </div>
    </footer>
  );
}
