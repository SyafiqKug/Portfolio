import { useEffect, useState } from "react";

export type LanguageMode = "en" | "ms";

export const LANGUAGE_EVENT = "portfolio-language-change";

export function useLanguageMode() {
  const [languageMode, setLanguageMode] = useState<LanguageMode>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-language");
    if (saved === "ms") setLanguageMode("ms");

    const handleLanguageChange = (event: Event) => {
      const mode = (event as CustomEvent<LanguageMode>).detail;
      if (mode === "en" || mode === "ms") setLanguageMode(mode);
    };

    window.addEventListener(LANGUAGE_EVENT, handleLanguageChange);
    return () => window.removeEventListener(LANGUAGE_EVENT, handleLanguageChange);
  }, []);

  return languageMode;
}
