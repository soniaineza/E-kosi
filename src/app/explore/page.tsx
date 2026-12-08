"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { AppNav } from "@/components/nav";
import { CourseCard } from "@/components/course-card";
import { CATEGORIES, COURSES, PATHS, TEACHERS, type Category } from "@/lib/data";

export default function Explore() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | Category>("All");

  const courses = useMemo(() => {
    const term = q.trim().toLowerCase();
    return COURSES.filter((c) => (cat === "All" || c.category === cat) && (!term || `${c.title} ${c.blurb} ${c.category} ${TEACHERS[c.teacher].name}`.toLowerCase().includes(term)));
  }, [q, cat]);
  const paths = PATHS.filter((p) => cat === "All" || p.category === cat);

  return (
    <div className="min-h-screen bg-mist">
      <AppNav />

      <section style={{ background: "radial-gradient(ellipse 1239px 1242px at 85% 30%, #ffe9a8 0%, #f3f7ec 35%, #f6f8f2 65%)" }}>
        <div className="mx-auto max-w-[1336px] px-4 pb-9 pt-12 md:px-7">
          <h1 className="font-display text-[32px] leading-[1.1] text-navy md:text-[44px]" style={{ fontWeight: 900 }}>
            What do you want to <span className="text-green">learn</span>?
          </h1>
          <form onSubmit={(e) => e.preventDefault()} className="mt-[22px] flex w-full max-w-[698px] items-center gap-2.5 rounded-[14px] border border-line-strong bg-white p-2" role="search">
            <Search size={18} className="ml-3 shrink-0 text-ink-muted" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Video editing, Excel, tailoring..." aria-label="Search courses" className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-navy outline-none placeholder:text-[#757575]" />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search">
                <X size={16} className="text-ink-muted" />
              </button>
            )}
            <button className="h-12 shrink-0 rounded-[10px] bg-yellow px-6 text-[15px] font-semibold text-navy transition-colors hover:bg-[#ffd257]">Search</button>
          </form>
          <div className="mt-[18px] flex flex-wrap gap-2.5">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`h-10 rounded-full px-[18px] text-[14px] transition-colors ${cat === c ? "border-2 border-navy bg-navy font-semibold text-white" : "border border-line-strong bg-white text-navy hover:border-green"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1336px] flex-col gap-10 px-4 pb-14 pt-2 md:px-7">
        {paths.length > 0 && (
          <section>
            <h2 className="text-[22px] font-semibold text-navy">Start with a goal</h2>
            <p className="pt-1 text-[14px] text-ink-muted">Each path mixes lessons from different teachers and ends with something you can earn from.</p>
            <div className="mt-[18px] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {paths.map((p) => {
                const tone = {
                  green: { box: "bg-green text-white", label: "text-[#ffe07a]", meta: "text-[#ddefd6]" },
                  yellow: { box: "bg-yellow text-navy", label: "text-yellow-ink", meta: "text-yellow-ink" },
                  navy: { box: "bg-navy text-white", label: "text-yellow", meta: "text-[#c9d3de]" },
                  white: { box: "bg-white text-navy border border-line-strong", label: "text-green", meta: "text-ink-muted" },
                }[p.tone as "green" | "yellow" | "navy" | "white"];
                return (
                  <Link key={p.slug} href={`/learn/${p.courses[0]}`} className={`pop-in flex min-h-[180px] flex-col gap-1.5 rounded-2xl p-5 transition-transform hover:-translate-y-0.5 ${tone.box}`}>
                    <div className={`text-[12px] font-semibold ${tone.label}`}>Goal</div>
                    <div className="font-display text-[18px] leading-[1.2]" style={{ fontWeight: 900 }}>
                      {p.goal}
                    </div>
                    <div className={`mt-auto text-[13px] ${tone.meta}`}>
                      {p.courses.length} courses, {p.lessons} lessons
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-semibold text-navy">Popular courses</h2>
            <button
              onClick={() => {
                setQ("");
                setCat("All");
              }}
              className="text-[14px] font-medium text-green hover:underline"
            >
              See all
            </button>
          </div>
          <div className="mt-[18px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <CourseCard key={c.slug} c={c} />
            ))}
          </div>
          {courses.length === 0 && <p className="mt-6 text-[14px] text-ink-muted">No courses match &ldquo;{q}&rdquo;. Try a shorter word, or pick another category.</p>}
        </section>

        <section id="teach" className="scroll-mt-24">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[20px] border border-line-strong bg-white p-8 md:flex-row md:items-center">
            <div>
              <div className="eyebrow">Teach on e-kosi</div>
              <h3 className="pt-1.5 font-display text-[22px] leading-[1.2] text-navy md:text-[24px]" style={{ fontWeight: 900 }}>
                Good at something? Teach it.
              </h3>
              <p className="pt-2 text-[15px] leading-[1.6] text-navy-soft">Send a short sample lesson. Once approved, you earn every month from how much your lessons are watched.</p>
            </div>
            <Link href="/signup" className="flex h-[50px] shrink-0 items-center rounded-[10px] bg-green px-6 text-[15px] font-semibold text-white transition-colors hover:bg-green-dark">
              Apply to teach
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
