"use client";

import Link from "next/link";
import { useState } from "react";
import { Play, Check, Upload } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Media, Progress } from "@/components/media";
import { useLang } from "@/lib/i18n";
import { courseBySlug, COURSES, DEMO_CONFIG, lessonCount } from "@/lib/data";

const MY = ["edit-your-first-video", "excel-and-canva", "sell-on-whatsapp"];

export default function MyCourses() {
  const { t } = useLang();
  const [tab, setTab] = useState<"progress" | "done" | "saved">("progress");
  const video = courseBySlug("edit-your-first-video")!;
  const total = lessonCount(video);

  const list =
    tab === "progress"
      ? MY.map((s) => courseBySlug(s)!)
      : tab === "done"
        ? [{ ...courseBySlug("excel-and-canva")!, title: "Canva design basics", progress: 8 }]
        : [courseBySlug("colour-grading-basics")!, courseBySlug("tailoring-side-business")!];

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav />
      <main className="mx-auto max-w-[1440px] px-4 py-10 md:px-8 lg:px-20">
        <h1 className="font-display text-[30px] text-navy md:text-[34px]">
          {t("hello")}, {DEMO_CONFIG.learner.firstName}
        </h1>
        <p className="mt-1 text-[14px] text-ink-muted">{t("pickUp")}</p>

        {/* Resume card */}
        <div className="mt-7 grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-[1fr_1fr]">
          <Link href={`/learn/${video.slug}`} className="group relative block">
            <Media tone="navy" icon={null} className="h-[230px]">
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow text-navy shadow-lg transition group-hover:scale-110">
                  <Play size={24} fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-0 left-0 h-1.5 w-[34%] bg-yellow" />
            </Media>
          </Link>
          <div className="flex flex-col justify-center p-7">
            <div className="eyebrow">Continue · Creative path</div>
            <h2 className="mt-2 font-display text-[22px] text-navy">{video.title}</h2>
            <p className="mt-1.5 text-[13px] text-navy-soft">Lesson 3 · Cutting on the beat · 8 min left</p>
            <div className="mt-4 flex items-center gap-3">
              <Progress value={(video.progress / total) * 100} />
              <span className="shrink-0 text-[11px] text-ink-muted">
                {video.progress} of {total} lessons
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <Link href={`/learn/${video.slug}`} className="btn btn-yellow">
                {t("resume")}
              </Link>
              <Link href={`/learn/${video.slug}#outline`} className="btn btn-ghost">
                Course outline
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_290px]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">My paths</h2>
              <div className="flex rounded-xl bg-sage p-1 text-[12px]">
                {(
                  [
                    ["progress", "In progress (3)"],
                    ["done", "Completed (1)"],
                    ["saved", "Saved (2)"],
                  ] as const
                ).map(([k, label]) => (
                  <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-3 py-1.5 ${tab === k ? "bg-white font-semibold shadow-sm" : "text-ink-muted"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((c, i) => {
                const n = lessonCount(c);
                const pct = Math.round((c.progress / n) * 100);
                return (
                  <Link key={c.slug + tab} href={`/learn/${c.slug}`} className="pop-in overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-md">
                    <Media tone={i === 0 && tab === "progress" ? "yellow" : "sage"} icon={c.slug as never} className="h-[120px]" />
                    <div className="p-4">
                      <div className="eyebrow">{c.category}</div>
                      <div className="mt-1 text-[14px] font-semibold">{c.title}</div>
                      <Progress value={tab === "done" ? 100 : pct} className="mt-3" />
                      <div className="mt-2 text-[11px] text-ink-muted">
                        {tab === "done" ? "Finished · certificate on your profile" : c.progress ? `${c.progress} of ${n} lessons · ${pct}%` : `Not started · ${n} lessons`}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <h2 className="mt-10 text-[20px] font-semibold">Suggested for you</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                [COURSES[4], "Next step after editing"],
                [COURSES[5], "For freelancers"],
                [COURSES[3], "New path"],
              ].map(([c, why]) => {
                const course = c as (typeof COURSES)[number];
                return (
                  <Link key={course.slug} href={`/learn/${course.slug}`} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 transition hover:shadow-md">
                    <Media tone="sage" icon={course.slug as never} className="h-14 w-14 shrink-0 rounded-xl" hills={false} />
                    <div>
                      <div className="eyebrow">{course.category}</div>
                      <div className="text-[14px] font-semibold leading-tight">{course.title}</div>
                      <div className="text-[11px] text-ink-muted">{why as string}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right column */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-green-pale bg-[#e8f3e4] p-5">
              <div className="eyebrow">Your task</div>
              <div className="mt-1.5 text-[15px] font-semibold">Cut a 30-second clip on the beat</div>
              <div className="text-[12px] text-ink-muted">Edit your first video · Lesson 3</div>
              <Link href="/learn/edit-your-first-video#task" className="btn btn-green mt-4">
                <Upload size={15} /> Upload your edit
              </Link>
            </div>

            <Link href="/feedback" className="block rounded-2xl border border-line bg-white p-5 transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold">Feedback on your work</span>
                <span className="rounded-full bg-yellow-soft px-2.5 py-0.5 text-[11px] font-semibold text-yellow-ink">2 new</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Media tone="navy" icon={null} className="h-10 w-16 shrink-0 rounded-lg" hills={false} />
                <div>
                  <div className="text-[13px] font-semibold">Your intro edit · Task 2</div>
                  <div className="text-[11px] text-ink-muted">3 comments · 2 to fix</div>
                </div>
              </div>
            </Link>

            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold">Downloaded for offline</span>
                <span className="text-[12px] font-semibold text-green">Manage</span>
              </div>
              {[
                ["3 · Cutting on the beat", "Edit your first video · 212 MB"],
                ["7 · Pivot tables", "Excel and Canva · 148 MB"],
              ].map(([a, b]) => (
                <div key={a} className="mt-3 flex items-center justify-between border-t border-line pt-3 first-of-type:border-0">
                  <div>
                    <div className="text-[13px] font-medium">{a}</div>
                    <div className="text-[11px] text-ink-muted">{b}</div>
                  </div>
                  <Check size={16} className="text-green" />
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <div className="text-[14px] font-semibold">Monthly plan</div>
              <div className="mt-1 text-[12px] text-ink-muted">Every course included · renews 1 January</div>
              <Link href="/checkout" className="mt-3 inline-block text-[13px] font-semibold text-green">
                Manage plan
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
