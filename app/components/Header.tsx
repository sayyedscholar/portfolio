"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "../lib/LanguageContext";
import { useProfile } from "../lib/data";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { href: "/#about", id: "about", key: "nav.about" },
  { href: "/#journey", id: "journey", key: "nav.journey" },
  { href: "/#projects", id: "projects", key: "nav.projects" },
  { href: "/playground", id: "playground", key: "nav.playground" },
  { href: "/#skills", id: "skills", key: "nav.skills" },
  { href: "/#contact", id: "contact", key: "nav.contact" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { t, language } = useLanguage();
  const profile = useProfile();
  const nameWords = profile.name.split(/\s+/).filter(Boolean);
  const initials = (
    (nameWords[0]?.charAt(0) ?? "") +
    (nameWords.length > 1 ? nameWords[nameWords.length - 1].charAt(0) : "")
  ).toUpperCase();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const pathname = usePathname();
  const onHome = pathname === "/";
  const activeId = onHome
    ? active
    : pathname === "/playground"
      ? "playground"
      : "home";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled || isOpen
          ? "border-b border-black/[0.06] bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-600 text-sm font-bold text-white shadow-sm">
            {initials.split("").join(language === "en" ? "" : " ")}
          </span>
          <span className="hidden text-[0.95rem] font-semibold tracking-tight sm:block">
            {profile.name}
            {language === "en" && (
              <span className="text-ink-500 dark:text-ink-400">.dev</span>
            )}
          </span>
        </a>

        <nav
          aria-label={t("header.mainNav")}
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-500/10 text-primary-700 dark:bg-primary-400/10 dark:text-primary-300"
                    : "text-ink-600 hover:bg-black/[0.04] hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                }`}
              >
                {t(link.key)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center rounded-lg border border-black/[0.06] bg-white/70 text-ink-600 transition-colors hover:text-ink-900 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-white"
            aria-label={
              theme === "dark" ? t("header.themeToLight") : t("header.themeToDark")
            }
            title={
              theme === "dark" ? t("header.themeToLight") : t("header.themeToDark")
            }
          >
            {theme === "dark" ? (
              <HiOutlineSun className="h-5 w-5" aria-hidden />
            ) : (
              <HiOutlineMoon className="h-5 w-5" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-black/[0.06] bg-white/70 text-ink-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-ink-200"
            aria-label={isOpen ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <FiX className="h-5 w-5" aria-hidden />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-black/[0.06] bg-white/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-ink-950/95"
        >
          <nav aria-label={t("header.mobileNav")} className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink-700 hover:bg-black/[0.04] dark:text-ink-200 dark:hover:bg-white/[0.06]"
              >
                {t(link.key)}
              </a>
            ))}
            <a
              href="/resume"
              onClick={() => setIsOpen(false)}
              className="mt-1 rounded-lg px-3 py-3 text-base font-medium text-primary-700 hover:bg-primary-500/10 dark:text-primary-300"
            >
              {t("hero.resume")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
