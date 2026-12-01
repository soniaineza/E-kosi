import Link from "next/link";
import { Media, Avatar } from "./media";
import { TEACHERS, lessonCount, type Course } from "@/lib/data";

export function CourseCard({ c }: { c: Course }) {
  const t = TEACHERS[c.teacher];
  return (
    <Link href={`/learn/${c.slug}`} className="pop-in group overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <Media tone={c.tone === "yellow" ? "yellow" : "sage"} label="Course image" className="h-[150px]">
        <span className={`absolute left-2.5 top-2.5 rounded-md px-2 py-1 text-[10px] font-semibold ${c.level === "New" ? "bg-yellow text-navy" : "bg-navy text-white"}`}>{c.level}</span>
      </Media>
      <div className="p-4">
        <div className="eyebrow">{c.category}</div>
        <div className="mt-1 text-[15px] font-semibold leading-snug group-hover:text-green">{c.title}</div>
        <div className="mt-2.5 flex items-center gap-2 text-[13px] text-navy-soft">
          <span className="h-[22px] w-[22px] rounded-full bg-sage" /> {t.name}
        </div>
        <div className="mt-2 text-[11px] text-ink-muted">
          {lessonCount(c)} lessons · {c.languages}
        </div>
      </div>
    </Link>
  );
}

export { Avatar };
