"use client";

import { createContext, useContext } from "react";
import { useStored, writeStored } from "./store";

/**
 * Light Kinyarwanda / English switch for the demo.
 * Kinyarwanda strings MUST be checked by a native speaker before the demo is shown.
 */
const STRINGS = {
  en: {
    courses: "Courses",
    paths: "Paths",
    teach: "Teach on e-kosi",
    pricing: "Pricing",
    start: "Tangira kwiga",
    login: "Log in",
    signup: "Sign up",
    myCourses: "My courses",
    explore: "Explore",
    portfolio: "My portfolio",
    search: "Search courses",
    heroLine1: "Learn it.",
    heroLine2a: "Earn",
    heroLine2b: "from it.",
    heroSub: "Video lessons from Rwanda's best teachers. One monthly price. Real feedback on every project you make.",
    exploreAll: "Explore all courses",
    hello: "Muraho",
    pickUp: "Pick up where you left off.",
    resume: "Resume lesson",
  },
  rw: {
    courses: "Amasomo",
    paths: "Inzira",
    teach: "Igisha kuri e-kosi",
    pricing: "Igiciro",
    start: "Tangira kwiga",
    login: "Injira",
    signup: "Iyandikishe",
    myCourses: "Amasomo yanjye",
    explore: "Shakisha",
    portfolio: "Ibikorwa byanjye",
    search: "Shakisha amasomo",
    heroLine1: "Iga.",
    heroLine2a: "Kora.",
    heroLine2b: "Tera imbere.",
    heroSub: "Amasomo ya videwo atangwa n'abarimu beza bo mu Rwanda. Igiciro kimwe buri kwezi. Ibitekerezo nyabyo kuri buri gikorwa ukoze.",
    exploreAll: "Reba amasomo yose",
    hello: "Muraho",
    pickUp: "Komeza aho wari ugeze.",
    resume: "Komeza isomo",
  },
} as const;

export type Lang = keyof typeof STRINGS;
type Key = keyof (typeof STRINGS)["en"];

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => STRINGS.en[k],
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const saved = useStored("ekosi-lang");
  const lang: Lang = saved === "rw" ? "rw" : "en";
  const setLang = (l: Lang) => writeStored("ekosi-lang", l);
  return <Ctx.Provider value={{ lang, setLang, t: (k) => STRINGS[lang][k] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

export function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex rounded-full p-0.5 text-[11px] font-semibold ${dark ? "bg-white/10" : "bg-sage"}`} role="group" aria-label="Language">
      {(["rw", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 transition ${lang === l ? "bg-white text-navy shadow-sm" : dark ? "text-white/70" : "text-ink-muted"}`}
          aria-pressed={lang === l}
        >
          {l === "rw" ? "RW" : "EN"}
        </button>
      ))}
    </div>
  );
}
