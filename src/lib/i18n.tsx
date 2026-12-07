import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import thMap from "./i18n-map.json";

/**
 * English is the source text. `t()` looks the English string up in `i18n-map.json` for Thai, and
 * returns the English string when there is no entry. Components receive labels already translated.
 */
const TH: Record<string, string> = thMap;

export type Language = "en" | "th";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (english: string) => string;
  /** For dates. Thai keeps the Gregorian year. */
  locale: string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "laboratory.language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "th" ? "th" : "en";
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (english: string) => (language === "th" ? (TH[english] ?? english) : english),
      locale: language === "th" ? "th-TH-u-ca-gregory" : "en-US",
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}

/** Convenience for components that only need the translate function. */
export function useT(): (english: string) => string {
  return useLanguage().t;
}
