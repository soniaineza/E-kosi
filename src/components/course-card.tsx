import Link from "next/link";
import { Media, Avatar } from "./media";
import { TEACHERS, lessonCount, type Course } from "@/lib/data";

export function CourseCard({ c }: { c: Course }) {
  const t = TEACHERS[c.teacher];
  return (
    <Link href={`/learn/${c.slug}`} className="pop-in group overflow-hidden rounded-2xl border border-line-strong bg-white transition-colors hover:border-green">
      <Media tone={c.tone === "yellow" ? "yellow" : "sage"} label="Course image" className="h-[150px]">
        <span className={`absolute left-2.5 top-2.5 rounded-md px-2 py-[3px] text-[11px] font-semibold ${c.level === "New" ? "bg-yellow text-navy" : "bg-navy text-white"}`}>{c.level}</span>
      </Media>
      <div className="flex flex-col gap-1.5 px-4 pb-4 pt-3.5">
        <div className="eyebrow">{c.category}</div>
        <div className="text-[16px] font-semibold leading-[1.35] text-navy group-hover:text-green">{c.title}</div>
        <div className="flex items-center gap-2 text-[13px] text-ink-muted">
          <span className="size-6 rounded-full bg-sage" /> {t.name}
        </div>
        <div className="text-[12px] text-ink-muted">
          {lessonCount(c)} lessons in {c.languages}
        </div>
      </div>
    </Link>
  );
}

export { Avatar };
