"use client";

import { useCallback, useEffect } from "react";
import { en, type MessageKey } from "@/messages/en";
import { fr } from "@/messages/fr";
import { rw } from "@/messages/rw";
import { useStored, writeStored } from "./store";

/** The languages on offer. Their short codes are shown in the switcher. */
export const LOCALES = ["en", "fr", "rw"] as const;
export type Locale = (typeof LOCALES)[number];

const MESSAGES = { en, fr, rw };
const KEY = "ekosi-lang";

/** The visitor's chosen language. English until they pick another (and during server rendering). */
export function useLocale(): Locale {
  const stored = useStored(KEY);
  return LOCALES.find((l) => l === stored) ?? "en";
}

export const setLocale = (l: Locale) => writeStored(KEY, l);

/** `t("key")`, with `{name}` placeholders filled from the second argument. */
export function useT() {
  const locale = useLocale();
  return useCallback((key: MessageKey, vars: Record<string, string> = {}) => MESSAGES[locale][key].replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all), [locale]);
}

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useT();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return (
    <select value={locale} onChange={(e) => setLocale(e.target.value as Locale)} aria-label={t("nav.language")} className="h-10 shrink-0 rounded-full border border-line-strong bg-white px-2 text-[15px] font-semibold text-navy">
      {LOCALES.map((l) => (
        <option key={l} value={l}>
          {l.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
