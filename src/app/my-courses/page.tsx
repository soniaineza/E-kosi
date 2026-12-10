"use client";

import Link from "next/link";
import { Play, Check, Upload } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Soon } from "@/components/soon";
import { Progress } from "@/components/media";
import { CourseArt, Scene } from "@/components/art";
import { COURSE_PHOTOS } from "@/lib/photos";
import { courseIcon, courseTone } from "@/components/course-card";
import { useT } from "@/lib/i18n";
import type { MessageKey } from "@/messages/en";
import { courseBySlug, COURSES, DEMO_CONFIG, lessonCount } from "@/lib/data";

const MY = ["edit-your-first-video", "excel-and-canva", "sell-on-whatsapp"];

export default function MyCourses() {
  const t = useT();
  const video = courseBySlug("edit-your-first-video")!;
  const total = lessonCount(video);

  const list = MY.map((s) => courseBySlug(s)!);
  const title = (slug: string) => t(`course.${slug}` as MessageKey);

  return (
    <div className="min-h-screen bg-mist">
      <AppNav search />
      <main className="mx-auto flex max-w-[var(--page)] flex-col gap-5 px-4 pb-10 pt-5 md:px-7">
        <div>
          <h1 className="font-display text-[28px] text-navy md:text-[32px]">
            {t("learner.hello")}, {DEMO_CONFIG.learner.firstName}
          </h1>
          <p className="pt-1.5 text-[15px] text-ink-muted">{t("learner.pickUp")}</p>
        </div>

        {/* Resume card */}
        <div className="grid overflow-hidden rounded-[20px] border border-line-strong bg-white md:grid-cols-2">
          <Link href={`/learn/${video.slug}`} className="group relative block">
            <Scene variant="studio" className="flex h-full min-h-[240px] items-center justify-center">
              <span className="absolute left-4 top-3.5 rounded-md bg-black/40 px-2 py-0.5 text-[14px] text-white">3. {t("lessonName.beat")}</span>
              <span className="relative flex size-16 items-center justify-center rounded-full bg-yellow text-navy transition-transform group-hover:scale-105">
                <Play size={24} fill="currentColor" />
              </span>
              <span className="absolute bottom-0 left-0 h-1.5 w-full bg-[#2e3f37]">
                <span className="block h-full bg-yellow" style={{ width: "34%" }} />
              </span>
            </Scene>
          </Link>
          <div className="flex flex-col justify-center gap-2.5 p-7">
            <div className="eyebrow">{t("my.continue")}</div>
            <h2 className="font-display text-[22px] leading-[1.2] text-navy md:text-[24px]">
              {title(video.slug)}
            </h2>
            <p className="text-[15px] text-navy-soft">{t("my.lessonLeft", { n: "3", name: t("lessonName.beat"), minutes: "8" })}</p>
            <div className="flex items-center gap-2.5 pt-1">
              <Progress value={(video.progress / total) * 100} height={8} />
              <span className="shrink-0 text-[14px] text-ink-muted">
                {t("my.progress", { done: String(video.progress), total: String(total) })}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Link href={`/learn/${video.slug}`} className="flex h-12 items-center rounded-full bg-yellow px-6 text-[15px] font-semibold text-navy transition-colors hover:bg-yellow-hover">
                {t("learner.resume")}
              </Link>
              <Link href={`/learn/${video.slug}#outline`} className="flex h-[50px] items-center rounded-[10px] border border-line-strong px-5 text-[15px] font-medium text-navy transition-colors hover:bg-mist">
                {t("my.outline")}
              </Link>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[952fr_300fr]">
          <div className="flex flex-col gap-[18px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold text-navy">{t("my.paths")}</h2>
              <div className="flex gap-1.5 rounded-[10px] bg-mist-deep p-1 text-[15px]" role="tablist" aria-label={t("my.filterPaths")}>
                {[t("my.inProgress", { n: "3" }), t("my.completed", { n: "1" }), t("my.saved", { n: "2" })].map((label, k) => (
                  <span key={label} role="tab" aria-selected={k === 0} className={`flex h-9 items-center rounded-lg px-3.5 ${k === 0 ? "bg-white font-semibold text-navy" : "text-ink-muted"}`}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((c) => {
                const n = lessonCount(c);
                const pct = Math.round((c.progress / n) * 100);
                return (
                  <Link key={c.slug} href={`/learn/${c.slug}`} className="pop-in overflow-hidden rounded-2xl border border-line-strong bg-white transition-colors hover:border-green">
                    <CourseArt category={c.category} icon={courseIcon(c.slug)} tone={courseTone(c)} photo={COURSE_PHOTOS[c.slug]} className="h-[130px]" />
                    <div className="flex flex-col gap-1.5 px-4 pb-4 pt-3.5">
                      <div className="eyebrow">{t(`category.${c.category}`)}</div>
                      <div className="text-[15px] font-semibold leading-[1.35] text-navy">{title(c.slug)}</div>
                      <Progress value={pct} className="mt-1.5" />
                      <div className="text-[14px] text-ink-muted">{c.progress ? `${t("my.progress", { done: String(c.progress), total: String(n) })}, ${pct}%` : t("my.notStarted", { total: String(n) })}</div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <h2 className="pt-4 text-[20px] font-semibold text-navy">{t("my.suggested")}</h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {(
                [
                  [COURSES[4], "my.whyNext"],
                  [COURSES[5], "my.whyFreelance"],
                  [COURSES[3], "my.whyNew"],
                ] as const
              ).map(([course, why]) => {
                return (
                  <Link key={course.slug} href={`/learn/${course.slug}`} className="flex items-center gap-3.5 rounded-[14px] border border-line-strong bg-white p-3 transition-colors hover:border-green">
                    <CourseArt category={course.category} icon={courseIcon(course.slug)} tone={courseTone(course)} photo={COURSE_PHOTOS[course.slug]} compact className="size-16 shrink-0 rounded-[10px]" />
                    <div className="flex flex-col gap-0.5">
                      <div className="eyebrow">{t(`category.${course.category}`)}</div>
                      <div className="text-[16px] font-semibold text-navy">{title(course.slug)}</div>
                      <div className="text-[14px] text-ink-muted">{t(why)}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right column */}
          <aside className="flex flex-col gap-4">
            <div className="rounded-2xl border border-[#bfddb5] bg-green-tint p-[18px]">
              <div className="eyebrow">{t("my.task")}</div>
              <div className="pt-1.5 text-[15px] font-semibold text-navy">{t("my.taskTitle")}</div>
              <div className="pb-3 pt-1 text-[15px] text-navy-soft">{t("my.taskMeta", { course: title(video.slug), n: "3" })}</div>
              <Link href="/learn/edit-your-first-video#task" className="inline-flex h-11 items-center gap-2 rounded-full bg-green px-[18px] text-[16px] font-semibold text-white transition-colors hover:bg-green-dark">
                <Upload size={15} /> {t("my.upload")}
              </Link>
            </div>

            <Link href="/feedback" className="block rounded-2xl border border-line-strong bg-white p-[18px] transition-colors hover:border-green">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold text-navy">{t("my.feedback")}</span>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-yellow-soft px-2.5 py-[3px] text-[14px] font-semibold text-yellow-ink">{t("my.new", { n: "2" })}</span>
              </div>
              <div className="flex items-center gap-3 pt-3">
                <Scene variant="cafe" className="h-10 w-14 shrink-0 rounded-md" />
                <div>
                  <div className="text-[15px] font-semibold text-navy">{t("my.intro")}</div>
                  <div className="text-[14px] text-ink-muted">{t("my.comments", { n: "3", fix: "2" })}</div>
                </div>
              </div>
            </Link>

            <div className="rounded-2xl border border-line-strong bg-white p-[18px]">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold text-navy">{t("my.downloads")}</span>
                <Soon what={t("my.managing")} className="text-[14px] font-medium text-green hover:underline">{t("my.manage")}</Soon>
              </div>
              <div className="pt-2">
                {[
                  [`3. ${t("lessonName.beat")}`, `${title("edit-your-first-video")}, 96 MB`],
                  [`7. ${t("lessonName.pivot")}`, `${title("excel-and-canva")}, 74 MB`],
                ].map(([a, b], k) => (
                  <div key={a} className={`flex items-center justify-between py-2.5 ${k === 0 ? "border-b border-mist-deep" : ""}`}>
                    <div>
                      <div className="text-[15px] font-medium text-navy">{a}</div>
                      <div className="text-[14px] text-ink-muted">{b}</div>
                    </div>
                    <Check size={18} className="text-green" aria-label={t("my.downloaded")} />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line-strong bg-white p-[18px]">
              <div className="text-[15px] font-semibold text-navy">{t("my.plan")}</div>
              <div className="pt-1 text-[15px] text-ink-muted">{t("my.planMeta", { price: DEMO_CONFIG.price, date: t("my.renewDate") })}</div>
              <Soon what={t("my.planFeature")} className="mt-2.5 inline-block text-[15px] font-medium text-green hover:underline">{t("my.managePlan")}</Soon>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
