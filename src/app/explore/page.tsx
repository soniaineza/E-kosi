"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { AppNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import { CourseCard, courseMinutes } from "@/components/course-card";
import { CATEGORIES, COURSES, PATHS, TEACHERS, type Course } from "@/lib/data";
import { useT } from "@/lib/i18n";
import type { MessageKey } from "@/messages/en";

/** The filter groups down the side: what each one reads from a course, and how its options are named. */
const FILTERS: { name: MessageKey; options: string[]; label: (option: string) => MessageKey; has: (c: Course, option: string) => boolean }[] = [
  { name: "explore.category", options: CATEGORIES, label: (o) => `category.${o}` as MessageKey, has: (c, o) => c.category === o },
  { name: "nav.language", options: ["Kinyarwanda", "English"], label: (o) => (o === "English" ? "lang.en" : "lang.rw"), has: (c, o) => c.languages.includes(o) },
  { name: "explore.level", options: ["Beginner", "Intermediate", "New"], label: (o) => `level.${o}` as MessageKey, has: (c, o) => c.level === o },
];

const SORTS = ["popular", "shortest", "title"] as const;

export default function Explore() {
  const t = useT();
  const title = (c: Course) => t(`course.${c.slug}` as MessageKey);
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<Record<string, string[]>>({});
  const [sort, setSort] = useState<(typeof SORTS)[number]>("popular");
  const [showFilters, setShowFilters] = useState(false);

  const term = q.trim().toLowerCase();
  const courses = COURSES.filter(
    (c) =>
      FILTERS.every((f) => !picked[f.name]?.length || picked[f.name].some((o) => f.has(c, o))) &&
      (!term || `${title(c)} ${c.title} ${c.blurb} ${t(`category.${c.category}`)} ${TEACHERS[c.teacher].name}`.toLowerCase().includes(term)),
  ).sort((a, b) => (sort === "shortest" ? courseMinutes(a) - courseMinutes(b) : sort === "title" ? title(a).localeCompare(title(b)) : 0));
  const cats = picked.Category ?? [];
  const paths = PATHS.filter((p) => !cats.length || cats.includes(p.category));
  const toggle = (group: string, o: string) =>
    setPicked((all) => {
      const now = all[group] ?? [];
      return { ...all, [group]: now.includes(o) ? now.filter((x) => x !== o) : [...now, o] };
    });
  const clear = () => {
    setQ("");
    setPicked({});
  };

  return (
    <div className="min-h-screen bg-mist">
      <AppNav />

      <nav className="border-b border-line" aria-label={t("nav.breadcrumb")}>
        <div className="mx-auto flex max-w-[var(--page)] items-center gap-2 px-4 py-2.5 text-[15px] text-ink-muted md:px-7">
          <Link href="/" className="hover:text-navy">{t("explore.home")}</Link>
          <span aria-hidden>›</span>
          <span className="text-navy">{t("nav.courses")}</span>
        </div>
      </nav>

      <div className="mx-auto max-w-[var(--page)] px-4 pb-10 pt-6 md:px-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-[26px] font-semibold leading-[1.2] text-navy">
            {t("explore.title")}{" "}
            <span className="whitespace-nowrap text-[16px] font-normal text-ink-muted" aria-live="polite">
              {t(courses.length === 1 ? "explore.countOne" : "explore.countMany", { n: String(courses.length) })}
            </span>
          </h1>
          <div className="flex h-11 w-full items-center gap-2 rounded-full border border-line-strong px-4 md:w-72" role="search">
            <Search size={16} className="shrink-0 text-ink-muted" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("explore.placeholder")} aria-label={t("nav.search")} type="search" className="min-w-0 flex-1 bg-transparent text-[16px] text-navy outline-none placeholder:text-[#757575]" />
          </div>
        </div>

        <div className="mt-5 grid items-start gap-8 lg:grid-cols-[200px_1fr]">
          <aside>
            <button className="btn btn-ghost lg:hidden" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
              <SlidersHorizontal size={15} /> {t("explore.filters")}
            </button>
            <div className={`${showFilters ? "mt-4 flex" : "hidden"} flex-col gap-5 lg:mt-0 lg:flex`}>
              {FILTERS.map((f) => (
                <fieldset key={f.name} className="border-b border-line pb-4">
                  <legend className="pb-2.5 text-[13px] font-bold uppercase tracking-wider text-navy">{t(f.name)}</legend>
                  {f.options.map((o) => (
                    <label key={o} className="flex cursor-pointer items-center gap-2.5 py-1 text-[15px] text-navy">
                      <input type="checkbox" checked={picked[f.name]?.includes(o) ?? false} onChange={() => toggle(f.name, o)} className="size-4 accent-green" />
                      {t(f.label(o))}
                      <span className="ml-auto text-[13px] text-ink-muted">{COURSES.filter((c) => f.has(c, o)).length}</span>
                    </label>
                  ))}
                </fieldset>
              ))}
              <button onClick={clear} className="self-start text-[15px] font-medium text-navy underline underline-offset-2 hover:text-green">
                {t("explore.clear")}
              </button>
            </div>
          </aside>

          <div>
            <label className="flex items-center justify-end gap-2 text-[15px] text-ink-muted">
              {t("explore.sortBy")}
              <select value={sort} onChange={(e) => setSort(e.target.value as (typeof SORTS)[number])} className="h-9 rounded-full border border-line-strong bg-white px-3 font-semibold text-navy">
                {SORTS.map((k) => (
                  <option key={k} value={k}>
                    {t(`sort.${k}`)}
                  </option>
                ))}
              </select>
            </label>
            <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <CourseCard key={c.slug} c={c} />
              ))}
            </div>
            {courses.length === 0 && <p className="mt-6 text-[16px] text-ink-muted">{t("explore.none")}</p>}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8">
        {paths.length > 0 && (
          <section>
            <h2 className="text-[22px] font-semibold text-navy">{t("explore.goalTitle")}</h2>
            <p className="pt-1 text-[16px] text-ink-muted">{t("explore.goalLead")}</p>
            <div className="mt-[18px] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {paths.map((p) => {
                const tone = {
                  green: { box: "bg-green text-white", label: "text-[#ffe07a]", meta: "text-[#ddefd6]" },
                  yellow: { box: "bg-yellow text-navy", label: "text-yellow-ink", meta: "text-yellow-ink" },
                  navy: { box: "bg-navy text-white", label: "text-yellow", meta: "text-[#c9d3de]" },
                  white: { box: "bg-white text-navy border border-line-strong", label: "text-green", meta: "text-ink-muted" },
                }[p.tone as "green" | "yellow" | "navy" | "white"];
                return (
                  <Link key={p.slug} href={`/learn/${p.courses[0]}`} className={`pop-in flex min-h-[124px] flex-col gap-1.5 rounded-lg p-5 transition-transform hover:-translate-y-0.5 ${tone.box}`}>
                    <div className={`text-[14px] font-semibold ${tone.label}`}>{t("explore.goal")}</div>
                    <div className="font-display text-[22px] leading-[1.2]">
                      {t(`goal.${p.slug}` as MessageKey)}
                    </div>
                    <div className={`mt-auto text-[15px] ${tone.meta}`}>
                      {t("explore.pathMeta", { courses: String(p.courses.length), lessons: String(p.lessons) })}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <section id="teach" className="scroll-mt-24">
          <div className="flex flex-col items-start justify-between gap-5 rounded-lg bg-mist p-6 md:flex-row md:items-center md:p-8">
            <div>
              <div className="eyebrow">{t("nav.teach")}</div>
              <h3 className="pt-1.5 font-display text-[22px] leading-[1.2] text-navy md:text-[24px]">
                {t("explore.teachTitle")}
              </h3>
              <p className="pt-2 text-[15px] leading-[1.6] text-navy-soft">{t("explore.teachLead")}</p>
            </div>
            <Link href="/teach" className="flex h-[50px] shrink-0 items-center rounded-[10px] bg-green px-6 text-[15px] font-semibold text-white transition-colors hover:bg-green-dark">
              {t("explore.apply")}
            </Link>
          </div>
        </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
