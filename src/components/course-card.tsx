"use client";

import Link from "next/link";
import { Clock, Play } from "lucide-react";
import { Avatar } from "./media";
import { CourseArt, Portrait } from "./art";
import { COURSE_PHOTOS } from "@/lib/photos";
import { TEACHERS, lessonCount, type Course } from "@/lib/data";
import { useT } from "@/lib/i18n";
import type { MessageKey } from "@/messages/en";

/** Cover colour and icon for each course, shared by every list that shows courses. */
export const courseTone = (c: Course) => ({ Digital: "navy", Creative: "yellow", Business: "green", Trades: "sage" } as const)[c.category];
export const courseIcon = (slug: string) => (slug.includes("colour") ? "Colour" : slug.includes("pricing") ? "Pricing" : undefined);

/** Total running time of a course in minutes. */
export const courseMinutes = (c: Course) => c.modules.reduce((n, m) => n + m.lessons.reduce((k, l) => k + l.minutes, 0), 0);

export function courseLength(c: Course) {
  const mins = courseMinutes(c);
  const h = Math.floor(mins / 60);
  return h ? `${h}h ${mins % 60}m` : `${mins}m`;
}

/**
 * A course in a grid: cover with level and running time on it, then title, teacher,
 * length in lessons, languages and a full-width action. Every value comes from the course data.
 */
export function CourseCard({ c }: { c: Course }) {
  const t = useT();
  const teacher = TEACHERS[c.teacher];
  const dots = c.level === "Intermediate" ? 2 : 1;
  return (
    <Link href={`/learn/${c.slug}`} className="card pop-in group flex h-full flex-col overflow-hidden transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.16)]">
      <div className="relative aspect-video overflow-hidden bg-sage">
        <CourseArt category={c.category} icon={courseIcon(c.slug)} tone={courseTone(c)} photo={COURSE_PHOTOS[c.slug]} className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]" />
        {c.level === "New" && <span className="absolute left-2.5 top-2.5 rounded-full bg-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy">{t("level.New")}</span>}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-7 text-[13px] font-semibold text-white">
          <span className="flex items-center gap-1.5">
            <span className="flex gap-0.5" aria-hidden>
              {[1, 2, 3].map((i) => (
                <span key={i} className={`size-1 rounded-full ${i <= dots ? "bg-white" : "bg-white/40"}`} />
              ))}
            </span>
            {t(`level.${c.level === "New" ? "Beginner" : c.level}`)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} aria-hidden /> {courseLength(c)}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.35] text-navy">{t(`course.${c.slug}` as MessageKey)}</h3>
        <div className="mt-2 flex items-center gap-2">
          <Portrait initials={teacher.initials} className="size-6 shrink-0 rounded-full" />
          <span className="truncate text-[14px] text-navy-soft">{teacher.name}</span>
        </div>
        <div className="mb-3 mt-1.5 text-[14px] text-ink-muted">
          {lessonCount(c)} {t("course.lessons")} · {c.languages.split(", ").map((l) => t(l === "English" ? "lang.en" : "lang.rw")).join(", ")}
        </div>
        <span className="mt-auto flex h-12 items-center justify-center gap-2 rounded-full bg-green text-[16px] font-semibold text-white transition-colors group-hover:bg-green-dark">
          <Play size={16} fill="currentColor" aria-hidden /> {t("course.start")}
        </span>
      </div>
    </Link>
  );
}

export { Avatar };
