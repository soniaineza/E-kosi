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
    <div className="min-h-screen bg-mist pb-24">
      <AppNav />

      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute -right-20 -top-40 h-[520px] w-[620px] rounded-full bg-yellow/25 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-4 py-12 md:px-8 lg:px-20">
          <h1 className="font-display text-[34px] text-navy md:text-[44px]">
            What do you want to <span className="text-green">learn</span>?
          </h1>
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-[660px] items-center gap-2 rounded-2xl border border-line bg-white p-2 shadow-sm">
            <Search size={18} className="ml-2 text-ink-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Video editing, Excel, tailoring..." className="flex-1 bg-transparent px-1 py-2 text-[14px] outline-none" />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear">
                <X size={16} className="text-ink-muted" />
              </button>
            )}
            <button className="btn btn-yellow">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap gap-2">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-[13px] transition ${cat === c ? "border-navy bg-navy font-semibold text-white" : "border-line-strong bg-white text-navy-soft hover:border-green"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-20">
        {paths.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[22px] font-semibold">Start with a goal</h2>
            <p className="mt-1 text-[13px] text-ink-muted">Each path mixes lessons from different teachers and ends with something you can earn from.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {paths.map((p) => {
                const cls = p.tone === "green" ? "bg-green text-white" : p.tone === "yellow" ? "bg-yellow text-navy" : p.tone === "navy" ? "bg-navy text-white" : "bg-white text-navy border border-line";
                return (
                  <Link key={p.slug} href={`/learn/${p.courses[0]}`} className={`pop-in flex h-[170px] flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${cls}`}>
                    <div>
                      <div className={`text-[11px] font-bold uppercase tracking-wider ${p.tone === "white" ? "text-green" : p.tone === "yellow" ? "text-green-dark" : "text-yellow"}`}>Goal</div>
                      <div className="mt-1.5 font-display text-[16px]">{p.goal}</div>
                    </div>
                    <div className="text-[11px] opacity-80">
                      {p.courses.length} courses · {p.lessons} lessons
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <section className="mt-12">
          <div className="flex items-end justify-between">
            <h2 className="text-[22px] font-semibold">Popular courses</h2>
            <button
              onClick={() => {
                setQ("");
                setCat("All");
              }}
              className="text-[13px] font-semibold text-green"
            >
              See all
            </button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <CourseCard key={c.slug} c={c} />
            ))}
          </div>
        </section>

        <section id="teach" className="mt-14 scroll-mt-24">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-white p-7 md:flex-row md:items-center">
            <div>
              <div className="eyebrow">Teach on e-kosi</div>
              <h3 className="mt-1.5 font-display text-[22px] text-navy">Good at something? Teach it.</h3>
              <p className="mt-2 max-w-[560px] text-[14px] text-navy-soft">Send a short sample lesson. Once approved, you earn every month from how much your lessons are watched.</p>
            </div>
            <Link href="/signup" className="btn btn-green px-6 py-3">
              Apply to teach
            </Link>
          </div>
        </section>
      </div>

    </div>
  );
}
