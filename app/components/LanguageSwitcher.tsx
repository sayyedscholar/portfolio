"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiGlobe } from "react-icons/fi";
import { LANGUAGES, useLanguage, type Language } from "../lib/LanguageContext";

const labels: Record<Language, { short: string; native: string; english: string }> = {
  en: { short: "EN", native: "English", english: "English" },
  hi: { short: "हिं", native: "हिन्दी", english: "Hindi" },
  ur: { short: "اردو", native: "اردو", english: "Urdu" },
  ar: { short: "ع", native: "العربية", english: "Arabic" },
};

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-9 items-center gap-1.5 rounded-lg border border-black/[0.06] bg-white/70 px-2.5 text-sm font-medium text-ink-600 transition-colors hover:text-ink-900 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-white"
        aria-label={`${t("language.change")}, ${labels[language].native}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <FiGlobe className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">{labels[language].short}</span>
        <FiChevronDown
          className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t("language.label")}
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-black/[0.08] bg-white py-1 shadow-xl dark:border-white/10 dark:bg-ink-900"
        >
          {LANGUAGES.map((code) => {
            const option = labels[code];
            const isSelected = code === language;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setLanguage(code);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-start text-sm transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${
                  isSelected
                    ? "font-semibold text-primary-700 dark:text-primary-300"
                    : "text-ink-700 dark:text-ink-200"
                }`}
              >
                <span>
                  {option.native}
                  {code !== "en" && (
                    <span className="ms-1.5 text-xs text-ink-500 dark:text-ink-400">
                      {option.english}
                    </span>
                  )}
                </span>
                {isSelected && <FiCheck className="h-4 w-4" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
