import Link from "next/link";
import { Avatar } from "./media";
import { CourseArt, Portrait } from "./art";
import { COURSE_PHOTOS } from "@/lib/photos";
import { TEACHERS, lessonCount, type Course } from "@/lib/data";

/** Cover colour and icon for each course, shared by every list that shows courses. */
export const courseTone = (c: Course) => ({ Digital: "navy", Creative: "yellow", Business: "green", Trades: "sage" } as const)[c.category];
export const courseIcon = (slug: string) => (slug.includes("colour") ? "Colour" : slug.includes("pricing") ? "Pricing" : undefined);

/** Total running time of a course, from its lesson lengths. */
export function courseLength(c: Course) {
  const mins = c.modules.reduce((n, m) => n + m.lessons.reduce((k, l) => k + l.minutes, 0), 0);
  const h = Math.floor(mins / 60);
  return h ? `${h} h ${mins % 60} min` : `${mins} min`;
}

/**
 * A course in a grid: cover, level, category, title, one-line pitch, length and languages,
 * then the teacher. Every value comes from the course data; `title` lets a page keep its own wording.
 */
export function CourseCard({ c, title }: { c: Course; title?: string }) {
  const t = TEACHERS[c.teacher];
  return (
    <Link
      href={`/learn/${c.slug}`}
      className="pop-in group flex h-full flex-col overflow-hidden rounded-2xl border border-line-strong bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-green hover:shadow-[0_12px_28px_-12px_rgba(19,35,58,0.25)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-sage">
        <CourseArt category={c.category} icon={courseIcon(c.slug)} tone={courseTone(c)} photo={COURSE_PHOTOS[c.slug]} className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className={`absolute left-3 top-3 rounded-md px-2 py-[3px] text-[11px] font-semibold ${c.level === "New" ? "bg-yellow text-navy" : "bg-navy text-white"}`}>{c.level}</span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
        <div className="type-label text-green">{c.category}</div>
        <h3 className="type-h3 mt-1 line-clamp-2 text-navy group-hover:text-green">{title ?? c.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.5] text-ink-muted">{c.blurb}</p>
        <div className="type-caption mb-3.5 mt-2.5 text-navy-soft">
          {lessonCount(c)} lessons · {courseLength(c)} · {c.languages}
        </div>
        <div className="mt-auto flex items-center gap-2.5 border-t border-line pt-3">
          <Portrait initials={t.initials} className="size-8 shrink-0 rounded-full" />
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-navy">{t.name}</div>
            <div className="truncate text-[12px] text-ink-muted">{t.title}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export { Avatar };
