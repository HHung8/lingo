import type { Lang } from "./types";

const LANGUAGE_PREFERENCE_KEY = "lingo.language-preference.v1";

export function getLanguagePreference(): Lang | null {
  const value = localStorage.getItem(LANGUAGE_PREFERENCE_KEY);
  if (value === "en") {
    localStorage.setItem(LANGUAGE_PREFERENCE_KEY, "ja");
    return "ja";
  }
  return value === "ja" || value === "en" ? value : null;
}

export function setLanguagePreference(lang: Lang): void {
  localStorage.setItem(LANGUAGE_PREFERENCE_KEY, lang);
}
