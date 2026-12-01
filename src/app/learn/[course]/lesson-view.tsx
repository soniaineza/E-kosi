"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Download, Maximize, Check, ArrowRight, Upload } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Avatar, Media, Progress } from "@/components/media";
import { LoadingCat } from "@/components/loading-cat";
import { courseBySlug, fmtTime, LESSON_DETAIL, TEACHERS } from "@/lib/data";
import { SurpriseQuiz } from "./quiz";

export function LessonView({ slug }: { slug: string }) {
  const course = courseBySlug(slug)!;
  const teacher = TEACHERS[course.teacher];
  const lessons = useMemo(() => course.modules.flatMap((m) => m.lessons), [course]);
  const total = lessons.length;
  const isVideoCourse = slug === "edit-your-first-video";

  const [current, setCurrent] = useState(Math.min(course.progress + 1, total));
  const [done, setDone] = useState<Set<number>>(() => new Set(lessons.filter((l) => l.id <= course.progress).map((l) => l.id)));
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"overview" | "resources" | "notes" | "questions">("overview");

  const lesson = lessons.find((l) => l.id === current)!;
  const isDesigned = isVideoCourse && current === 3;
  const duration = isDesigned ? LESSON_DETAIL.duration : lesson.minutes * 60;

  // Player state. The Figma frame shows 04:12 / 12:30.
  const [time, setTime] = useState(isVideoCourse ? 252 : 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState("4K");
  const [qualityOpen, setQualityOpen] = useState(false);
  const [cc, setCc] = useState<"rw" | "en" | "off">("rw");
  const [quizDone, setQuizDone] = useState(false);
  // Surprise quiz: pops up at the point the teacher chose. Never listed in the outline.
  const quizOpen = isDesigned && !quizDone && time >= LESSON_DETAIL.quizAt;
  const isPlaying = playing && !quizOpen && time < duration;
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300);
    return () => clearTimeout(t);
  }, [current]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setTime((t) => Math.min(duration, t + 1)), 1000 / speed);
    return () => clearInterval(id);
  }, [isPlaying, speed, duration]);

  const goTo = (id: number) => {
    if (id === current) return;
    setLoading(true);
    setCurrent(id);
    setTime(0);
    setPlaying(false);
    window.scrollTo({ top: 0 });
  };

  const pct = (time / duration) * 100;
  const chapters = isDesigned ? LESSON_DETAIL.chapters : [];

  if (loading) return <LoadingCat />;

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav
        crumbs={[{ label: "My courses", href: "/my-courses" }, { label: course.title, href: `/learn/${slug}` }, { label: lesson.title }]}
        right={
          <button className="btn btn-ghost hidden py-2 text-[13px] sm:inline-flex">
            <Download size={15} /> Download course
          </button>
        }
      />

      {/* Theatre player */}
      <div className="bg-player">
        <div ref={playerRef} className="mx-auto max-w-[1300px] bg-player">
          <div className="relative aspect-video max-h-[72vh] w-full cursor-pointer select-none overflow-hidden bg-navy" onClick={() => !quizOpen && setPlaying(!isPlaying)}>
            <Media tone="navy" label="Lesson video" corner className="absolute inset-0" />
            {!isPlaying && !quizOpen && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-yellow text-navy shadow-2xl transition hover:scale-110">
                  <Play size={28} fill="currentColor" />
                </span>
              </span>
            )}
            {cc !== "off" && (
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-black/70 px-2.5 py-1 text-center text-[11px] text-white sm:bottom-6 sm:text-[14px]">
                {cc === "rw" ? "[Kinyarwanda subtitle line]" : "[English subtitle line]"}
              </span>
            )}
            {quizOpen && (
              <SurpriseQuiz
                lessonTitle={lesson.title}
                onSkip={() => {
                  setPlaying(false);
                  setQuizDone(true);
                }}
                onFinish={() => {
                  setQuizDone(true);
                  setPlaying(true);
                }}
              />
            )}
          </div>

          {/* Controls */}
          <div className="px-4 pb-4 pt-3 md:px-6">
            <div
              className="group relative h-2 cursor-pointer rounded-full bg-white/15"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setTime(Math.round(((e.clientX - r.left) / r.width) * duration));
              }}
            >
              <div className="h-full rounded-full bg-yellow" style={{ width: `${pct}%` }} />
              {chapters.map((c) => (
                <span key={c.at} className="absolute top-1/2 h-3 w-[3px] -translate-y-1/2 rounded bg-white" style={{ left: `${(c.at / duration) * 100}%` }} />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-white">
              <button onClick={() => setPlaying(!isPlaying)} aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
              </button>
              <button onClick={() => setTime((t) => Math.max(0, t - 10))}>−10s</button>
              <button onClick={() => setTime((t) => Math.min(duration, t + 10))}>+10s</button>
              <span className="tabular-nums">
                {fmtTime(time)} / {fmtTime(duration)}
              </span>
              <div className="ml-auto flex items-center gap-2">
                <button onClick={() => setCc((c) => (c === "rw" ? "en" : c === "en" ? "off" : "rw"))} className="rounded-md border border-white/30 px-2.5 py-1">
                  CC · {cc === "rw" ? "Kinyarwanda" : cc === "en" ? "English" : "Off"}
                </button>
                <button onClick={() => setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : s === 1.5 ? 2 : s === 2 ? 0.75 : 1))} className="w-11 rounded-md border border-white/30 py-1">
                  {speed}×
                </button>
                <div className="relative">
                  <button onClick={() => setQualityOpen((o) => !o)} className={`rounded-md border px-2 py-1 font-semibold ${quality === "4K" ? "border-yellow text-yellow" : "border-white/30"}`}>
                    {quality}
                  </button>
                  {qualityOpen && (
                    <div className="pop-in absolute bottom-9 right-0 w-32 rounded-xl bg-white p-1.5 text-navy shadow-xl">
                      {["4K", "1080p", "720p", "480p", "Auto"].map((q) => (
                        <button
                          key={q}
                          onClick={() => {
                            setQuality(q);
                            setQualityOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left hover:bg-mist"
                        >
                          {q} {quality === q && <Check size={14} className="text-green" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button aria-label="Download lesson">
                  <Download size={17} />
                </button>
                <button onClick={() => playerRef.current?.requestFullscreen?.()} aria-label="Full screen">
                  <Maximize size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-[1300px] gap-6 px-4 py-7 md:px-6 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-[12px] font-semibold text-green">
                Lesson {current} of {total}
              </div>
              <h1 className="mt-1 font-display text-[26px] text-navy md:text-[30px]">{lesson.title}</h1>
              <div className="mt-3 flex items-center gap-2.5">
                <Avatar initials={teacher.initials} size={34} />
                <div>
                  <div className="text-[13px] font-semibold">{teacher.name}</div>
                  <div className="text-[11px] text-ink-muted">{teacher.title}</div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDone((d) => new Set(d).add(current))} className={`btn btn-ghost ${done.has(current) ? "text-green" : ""}`}>
                {done.has(current) ? <Check size={15} /> : null} Mark complete
              </button>
              {current < total && (
                <button
                  onClick={() => {
                    setDone((d) => new Set(d).add(current));
                    goTo(current + 1);
                  }}
                  className="btn btn-yellow"
                >
                  Next lesson <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex gap-6 overflow-x-auto border-b border-line text-[13px] no-scrollbar">
            {(
              [
                ["overview", "Overview"],
                ["resources", "Resources (3)"],
                ["notes", "My notes"],
                ["questions", "Questions (12)"],
              ] as const
            ).map(([k, label]) => (
              <button key={k} onClick={() => setTab(k)} className={`-mb-px shrink-0 border-b-2 pb-3 ${tab === k ? "border-green font-semibold text-navy" : "border-transparent text-ink-muted"}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="mt-5">
            {tab === "overview" && (
              <div className="grid gap-6 md:grid-cols-[1fr_300px]">
                <div>
                  <p className="text-[14px] leading-relaxed text-navy-soft">{isDesigned ? LESSON_DETAIL.overview : "[Lesson description]"}</p>
                  <h3 className="mt-5 text-[14px] font-semibold">In this lesson</h3>
                  <ul className="mt-2 space-y-1.5 text-[13px] text-navy-soft">
                    {(isDesigned ? LESSON_DETAIL.bullets : ["[Point 1]", "[Point 2]", "[Point 3]"]).map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-green">•</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <FilesCard />
              </div>
            )}
            {tab === "resources" && <FilesCard />}
            {tab === "notes" && <Notes time={time} />}
            {tab === "questions" && <div className="card p-5 text-[13px] text-ink-muted">[Questions from learners and answers from the teacher]</div>}
          </div>

          <TaskCard designed={isDesigned} />
        </div>

        {/* Outline: quizzes are never listed */}
        <aside id="outline" className="h-fit scroll-mt-24 rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-20">
          <div className="eyebrow">{course.category} path</div>
          <div className="mt-1 font-display text-[16px] text-navy">{course.title}</div>
          <div className="mt-3 flex items-center gap-3">
            <Progress value={(done.size / total) * 100} />
            <span className="shrink-0 text-[11px] text-ink-muted">
              {done.size} of {total} done
            </span>
          </div>
          <div className="mt-4 max-h-[60vh] overflow-auto pr-1">
            {course.modules.map((m) => (
              <div key={m.title} className="mb-3">
                <div className="mb-1.5 text-[12px] font-semibold">{m.title}</div>
                {m.lessons.map((l) => {
                  const isCur = l.id === current;
                  const isDone = done.has(l.id);
                  return (
                    <button
                      key={l.id}
                      onClick={() => goTo(l.id)}
                      className={`mb-1 flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left text-[12px] ${isCur ? "border-yellow bg-yellow-soft font-semibold" : "border-transparent hover:bg-mist"}`}
                    >
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${isCur ? "bg-yellow" : isDone ? "bg-green text-white" : "border-2 border-line-strong"}`}>
                        {isCur ? <Play size={9} fill="currentColor" /> : isDone ? <Check size={12} strokeWidth={3} /> : null}
                      </span>
                      <span className="flex-1">
                        {l.id} · {l.title}
                      </span>
                      <span className="text-[11px] font-normal text-ink-muted">{l.minutes} min</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}

function FilesCard() {
  return (
    <div className="card h-fit p-4">
      <div className="mb-2 text-[13px] font-semibold">Lesson files</div>
      {LESSON_DETAIL.files.map((f) => (
        <div key={f.name} className="flex items-center gap-3 border-t border-line py-2.5 first-of-type:border-0">
          <div className="flex-1">
            <div className="text-[13px] font-medium">{f.name}</div>
            <div className="text-[11px] text-ink-muted">{f.meta}</div>
          </div>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-tint text-green" aria-label={`Download ${f.name}`}>
            <Download size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

function Notes({ time }: { time: number }) {
  const [notes, setNotes] = useState<{ at: number; text: string }[]>([]);
  const [text, setText] = useState("");
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setNotes([...notes, { at: time, text }]);
          setText("");
        }}
        className="flex gap-2"
      >
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder={fmtTime(time)} />
        <button className="btn btn-green">Save</button>
      </form>
      <div className="mt-4 space-y-2">
        {notes.map((n, i) => (
          <div key={i} className="card flex gap-3 p-3 text-[13px]">
            <span className="rounded-md bg-yellow-soft px-2 py-0.5 text-[11px] font-semibold text-yellow-ink">{fmtTime(n.at)}</span>
            {n.text}
          </div>
        ))}
      </div>
    </div>
  );
}

function TaskCard({ designed }: { designed: boolean }) {
  const [stage, setStage] = useState<"idle" | "uploading" | "done">("idle");
  const [pct, setPct] = useState(0);
  const [file, setFile] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const start = (name: string) => {
    setFile(name);
    setStage("uploading");
    setPct(0);
    let p = 0;
    const id = setInterval(() => {
      p += 7 + Math.random() * 10;
      if (p >= 100) {
        clearInterval(id);
        setPct(100);
        setTimeout(() => setStage("done"), 300);
      } else setPct(p);
    }, 180);
  };

  return (
    <div id="task" className="mt-8 scroll-mt-24 rounded-2xl border border-green-pale bg-[#e8f3e4] p-6">
      <div className="eyebrow">Your task</div>
      <div className="mt-1.5 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[560px]">
          <h3 className="text-[18px] font-semibold">{designed ? LESSON_DETAIL.task.title : "[Task title]"}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-navy-soft">{designed ? LESSON_DETAIL.task.body : "[Task description]"}</p>
        </div>
        {stage === "idle" && (
          <>
            <button onClick={() => inputRef.current?.click()} className="btn btn-green">
              <Upload size={15} /> Upload your edit
            </button>
            <input ref={inputRef} type="file" className="hidden" accept="video/*,image/*,application/pdf" onChange={(e) => e.target.files?.[0] && start(e.target.files[0].name)} />
          </>
        )}
      </div>
      {stage === "uploading" && (
        <div className="mt-4 rounded-xl bg-white p-4">
          <div className="flex justify-between text-[12px]">
            <span className="font-medium">{file}</span>
            <span className="tabular-nums text-ink-muted">{Math.round(pct)}%</span>
          </div>
          <Progress value={pct} className="mt-2" />
        </div>
      )}
      {stage === "done" && (
        <div className="pop-in mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
          <div className="flex items-center gap-2.5 text-[13px]">
            <Check size={18} className="text-green" />
            <span>
              <b>{file}</b> · Version 1
            </span>
          </div>
          <Link href="/feedback" className="btn btn-yellow py-2">
            Feedback <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
