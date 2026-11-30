"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import {
  LOCALE_OPTIONS,
  Locale,
  TRANSLATIONS,
  TranslationDictionary,
} from "@/lib/i18n/translations";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDictionary;
}

const STORAGE_KEY = "nelliys-feedback-locale";
const LOCALE_EVENT = "nelliys-locale-change";

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: TRANSLATIONS.en,
});

function isValidLocale(value: string | null): value is Locale {
  return value === "en" || value === "am" || value === "om";
}

function getClientLocaleSnapshot(): Locale {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (isValidLocale(queryLang)) {
    return queryLang;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (isValidLocale(stored)) {
    return stored;
  }
  return "en";
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

function subscribeLocale(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (nextLocale: Locale) => {
    localStorage.setItem(STORAGE_KEY, nextLocale);

    const url = new URL(window.location.href);
    if (nextLocale === "en") {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", nextLocale);
    }
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(LOCALE_EVENT));
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export { LOCALE_OPTIONS };
