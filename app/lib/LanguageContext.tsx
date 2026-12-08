"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { translations } from "../i18n/translations";

export type Language = "en" | "hi" | "ur" | "ar";

export const LANGUAGES: Language[] = ["en", "hi", "ur", "ar"];
export const RTL_LANGUAGES: Language[] = ["ur", "ar"];

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
};

const isLanguage = (value: string | null): value is Language =>
  value !== null && (LANGUAGES as string[]).includes(value);

/**
 * Resolve a dotted key against a dictionary. Missing keys fall back to
 * English and then to the key itself, so a partial translation never
 * renders an empty element.
 */
function translate(language: Language, key: string): string {
  const read = (dictionary: unknown): unknown =>
    key.split(".").reduce<unknown>((value, part) => {
      if (value && typeof value === "object" && part in value) {
        return (value as Record<string, unknown>)[part];
      }
      return undefined;
    }, dictionary);

  const localized = read(translations[language]);
  if (typeof localized === "string") return localized;

  const fallback = read(translations.en);
  if (typeof fallback === "string") return fallback;

  if (process.env.NODE_ENV !== "production") {
    console.warn(`[i18n] Missing translation key: ${key}`);
  }
  return key;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => translate("en", key),
  isRTL: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // English on the server and on first paint, so the prerendered HTML is
  // readable to crawlers, social previews and no-JS visitors.
  const [language, setLanguageState] = useState<Language>("en");

  const applyDocumentLanguage = useCallback((lang: Language) => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = RTL_LANGUAGES.includes(lang) ? "rtl" : "ltr";
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (isLanguage(saved) && saved !== "en") {
      setLanguageState(saved);
      applyDocumentLanguage(saved);
    }
  }, [applyDocumentLanguage]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      try {
        localStorage.setItem("language", lang);
      } catch {
        // Private mode / storage disabled — language still applies for the visit.
      }
      applyDocumentLanguage(lang);
    },
    [applyDocumentLanguage],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key: string) => translate(language, key),
      isRTL: RTL_LANGUAGES.includes(language),
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
