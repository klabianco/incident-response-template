"use client";

import { createContext, useContext, useEffect, useState } from "react";
import enJson from "./en.json";
import viJson from "./vi.json";
import esJson from "./es.json";
import type { Locale, Strings } from "./strings";
import { interpolate } from "./strings";

const DICTIONARIES: Record<Locale, Strings> = {
  en: enJson as Strings,
  vi: viJson as Strings,
  es: esJson as Strings,
};

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (path: string, vars?: Record<string, string | number>) => string;
};

const LangContext = createContext<Ctx | null>(null);

function getNested(obj: unknown, path: string): string {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return path; // visible fallback so missing keys are obvious in dev
    }
  }
  return typeof cur === "string" ? cur : path;
}

export function LangProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  // Static export: detect locale on mount from cookie or browser language.
  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )lang=(en|vi|es)/);
    if (m) {
      if (m[1] !== locale) setLocaleState(m[1] as Locale);
      return;
    }
    const nav = (navigator.language || "en").toLowerCase();
    let detected: Locale = "en";
    if (nav.startsWith("vi")) detected = "vi";
    else if (nav.startsWith("es")) detected = "es";
    if (detected !== locale) {
      setLocaleState(detected);
      document.documentElement.lang = detected;
    }
  }, [locale]);

  const setLocale = (l: Locale) => {
    document.cookie = `lang=${l}; path=/; max-age=${60 * 60 * 24 * 365}`;
    setLocaleState(l);
    if (typeof document !== "undefined") {
      document.documentElement.lang = l;
    }
  };

  const t = (path: string, vars?: Record<string, string | number>) => {
    const raw = getNested(DICTIONARIES[locale] ?? DICTIONARIES.en, path);
    return vars ? interpolate(raw, vars) : raw;
  };

  return (
    <LangContext.Provider value={{ locale, setLocale, t }}>{children}</LangContext.Provider>
  );
}

export function useT() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // SSR / outside-provider fallback: English passthrough
    return {
      locale: "en" as Locale,
      setLocale: () => {},
      t: (path: string, vars?: Record<string, string | number>) => {
        const raw = getNested(DICTIONARIES.en, path);
        return vars ? interpolate(raw, vars) : raw;
      },
    };
  }
  return ctx;
}
