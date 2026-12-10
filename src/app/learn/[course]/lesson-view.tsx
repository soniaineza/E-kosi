"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Download, Maximize, Check, ArrowRight, Upload } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Avatar, Progress } from "@/components/media";
import { Scene } from "@/components/art";
import { LoadingCat } from "@/components/loading-cat";
import { courseBySlug, fmtTime, LESSON_DETAIL, TEACHERS } from "@/lib/data";
import { SurpriseQuiz } from "./quiz";
import { Soon } from "@/components/soon";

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
    <div className="min-h-screen bg-mist">
      <AppNav
        wide
        crumbs={[{ label: "My courses", href: "/my-courses" }, { label: course.title, href: `/learn/${slug}` }, { label: lesson.title }]}
        right={
          <Soon what="Offline downloads" className="hidden h-[42px] items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-[15px] font-medium text-navy transition-colors hover:bg-mist sm:inline-flex">
            <Download size={16} /> Download course
          </Soon>
        }
      />

      {/* Theatre player */}
      <div className="bg-player">
        <div ref={playerRef} className="mx-auto max-w-[min(1060px,calc(66vh*16/9))] bg-player [&:fullscreen]:max-w-none">
          <div className="relative aspect-video w-full cursor-pointer select-none overflow-hidden bg-navy" onClick={() => !quizOpen && setPlaying(!isPlaying)}>
            <Scene variant="studio" className="absolute inset-0" />
            {!isPlaying && !quizOpen && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-yellow text-navy shadow-2xl transition hover:scale-110">
                  <Play size={28} fill="currentColor" />
                </span>
              </span>
            )}
            {cc !== "off" && (
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-black/70 px-2.5 py-1 text-center text-[13px] text-white sm:bottom-6 sm:text-[16px]">
                {cc === "rw" ? "Shyira aho ukatira ku njyana y\u2019indirimbo." : "Put your cut on the beat of the song."}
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
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-white">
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
                  CC: {cc === "rw" ? "Kinyarwanda" : cc === "en" ? "English" : "Off"}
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
                <Soon what="Offline downloads" ariaLabel="Download lesson">
                  <Download size={17} />
                </Soon>
                <button onClick={() => playerRef.current?.requestFullscreen?.()} aria-label="Full screen">
                  <Maximize size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-[calc(var(--page)+7.5rem)] items-start gap-6 px-4 pb-12 pt-6 md:px-7 lg:grid-cols-[minmax(0,1fr)_358px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-[15px] font-semibold text-green">
                Lesson {current} of {total}
              </div>
              <h1 className="pt-1 font-display text-[26px] leading-[1.15] text-navy md:text-[30px]">
                {lesson.title}
              </h1>
              <div className="flex items-center gap-2.5 pt-3">
                <Avatar initials={teacher.initials} size={36} />
                <div>
                  <div className="text-[16px] font-semibold text-navy">{teacher.name}</div>
                  <div className="text-[14px] text-ink-muted">{teacher.title}</div>
                </div>
              </div>
            </div>
            <div className="flex gap-2.5">
              <button onClick={() => setDone((d) => new Set(d).add(current))} className={`inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-[18px] text-[16px] font-medium transition-colors hover:bg-mist ${done.has(current) ? "text-green" : "text-navy"}`}>
                {done.has(current) ? <Check size={15} /> : null} Mark complete
              </button>
              {current < total && (
                <button
                  onClick={() => {
                    setDone((d) => new Set(d).add(current));
                    goTo(current + 1);
                  }}
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-yellow px-[18px] text-[16px] font-semibold text-navy transition-colors hover:bg-yellow-hover"
                >
                  Next lesson <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex gap-1 overflow-x-auto border-b border-line-strong text-[16px] no-scrollbar" role="tablist" aria-label="Lesson sections">
            {(
              [
                ["overview", "Overview"],
                ["resources", "Resources (3)"],
                ["notes", "My notes"],
                ["questions", "Questions (12)"],
              ] as const
            ).map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`-mb-px flex h-11 shrink-0 items-center border-b-[3px] px-4 ${tab === k ? "border-green font-semibold text-navy" : "border-transparent text-ink-muted hover:text-navy"}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="mt-5">
            {tab === "overview" && (
              <div className="grid items-start gap-5 md:grid-cols-[557fr_391fr]">
                <div>
                  <p className="text-[15px] leading-[1.7] text-navy-soft">{isDesigned ? LESSON_DETAIL.overview : `${teacher.name} walks you through ${lesson.title.toLowerCase()}, step by step, with a short task at the end so you can practise it straight away.`}</p>
                  <h3 className="pt-[18px] text-[16px] font-semibold text-navy">In this lesson</h3>
                  <ul className="list-disc pl-5 pt-2 text-[16px] leading-[1.9] text-navy-soft marker:text-navy-soft">
                    {(isDesigned ? LESSON_DETAIL.bullets : [`What ${lesson.title.toLowerCase()} means in practice`, "A worked example you can follow along with", "Common mistakes and how to fix them"]).map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <FilesCard />
              </div>
            )}
            {tab === "resources" && <FilesCard />}
            {tab === "notes" && <Notes time={time} />}
            {tab === "questions" && <Questions teacher={teacher.name} />}
          </div>

          <TaskCard designed={isDesigned} />
        </div>

        {/* Outline: quizzes are never listed */}
        <aside id="outline" className="h-fit scroll-mt-24 rounded-2xl border border-line-strong bg-white p-[18px] lg:sticky lg:top-20">
          <div className="text-[14px] font-semibold text-ink-muted">{course.category} path</div>
          <div className="pt-1 font-display text-[22px] text-navy">
            {course.title}
          </div>
          <div className="flex items-center gap-2.5 pt-3">
            <Progress value={(done.size / total) * 100} height={8} />
            <span className="shrink-0 text-[14px] text-ink-muted">
              {done.size} of {total} done
            </span>
          </div>
          <div className="pt-2">
            {course.modules.map((m) => (
              <div key={m.title} className="mb-3">
                <div className="mb-2 mt-3 text-[15px] font-semibold text-navy">{m.title}</div>
                {m.lessons.map((l) => {
                  const isCur = l.id === current;
                  const isDone = done.has(l.id);
                  return (
                    <button
                      key={l.id}
                      onClick={() => goTo(l.id)}
                      className={`mb-1 flex w-full items-center gap-2.5 rounded-[10px] border p-2.5 text-left text-[15px] text-navy ${isCur ? "border-yellow bg-yellow-soft font-semibold" : "border-transparent hover:bg-mist"}`}
                    >
                      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${isCur ? "bg-yellow" : isDone ? "bg-green text-white" : "border-2 border-line-strong"}`}>
                        {isCur ? <Play size={10} fill="currentColor" /> : isDone ? <Check size={12} strokeWidth={3} /> : null}
                      </span>
                      <span className="flex-1">
                        {l.id}. {l.title}
                      </span>
                      <span className={`text-[14px] font-normal ${isCur ? "text-navy-soft" : "text-ink-muted"}`}>{l.minutes} min</span>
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

const QUESTIONS = [
  { who: "Grace Iradukunda", initials: "GI", at: "03:12", q: "My timeline has no waveform. How do I turn it on?", a: "Right-click the audio track and choose Show waveform. In CapCut it is on by default, just zoom in." },
  { who: "Jean Paul Mugisha", initials: "JM", at: "06:40", q: "Can I place markers on my phone, or only on a laptop?", a: "Both work. On the phone, tap the marker button under the timeline while the music plays." },
];

function Questions({ teacher }: { teacher: string }) {
  return (
    <div className="flex flex-col gap-3">
      {QUESTIONS.map((x) => (
        <div key={x.q} className="rounded-[14px] border border-line-strong bg-white p-4">
          <div className="flex items-center gap-2.5">
            <Avatar initials={x.initials} size={30} tone="yellow" />
            <span className="text-[15px] font-semibold text-navy">{x.who}</span>
            <span className="rounded-md bg-green-wash px-2 py-0.5 text-[13px] font-semibold text-navy">at {x.at}</span>
          </div>
          <p className="pt-2 text-[16px] text-navy">{x.q}</p>
          <div className="mt-3 rounded-lg bg-mist p-3 text-[15px] leading-[1.55] text-navy-soft">
            <span className="font-semibold text-green">{teacher}:</span> {x.a}
          </div>
        </div>
      ))}
    </div>
  );
}

function FilesCard() {
  return (
    <div className="h-fit rounded-[14px] border border-line-strong bg-white p-4">
      <div className="pb-2.5 text-[16px] font-semibold text-navy">Lesson files</div>
      {LESSON_DETAIL.files.map((f, i) => (
        <div key={f.name} className={`flex items-center gap-3 py-2 ${i < LESSON_DETAIL.files.length - 1 ? "border-b border-mist-deep" : ""}`}>
          <div className="flex-1">
            <div className="text-[15px] font-medium text-navy">{f.name}</div>
            <div className="text-[14px] text-ink-muted">{f.meta}</div>
          </div>
          <Soon what="Lesson file downloads" ariaLabel={`Download ${f.name}`} className="flex size-9 items-center justify-center rounded-lg bg-green-wash text-green transition-colors hover:bg-green-tint">
            <Download size={16} />
          </Soon>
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
          <div key={i} className="card flex gap-3 p-3 text-[15px]">
            <span className="rounded-md bg-yellow-soft px-2 py-0.5 text-[13px] font-semibold text-yellow-ink">{fmtTime(n.at)}</span>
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
    <div id="task" className="mt-5 scroll-mt-24 rounded-2xl border border-[#bfddb5] bg-green-tint p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-[752px] flex-1">
          <div className="eyebrow">Your task</div>
          <h3 className="pt-1.5 text-[18px] font-semibold text-navy">{designed ? LESSON_DETAIL.task.title : "Practise what you just learned"}</h3>
          <p className="pt-1.5 text-[16px] leading-[1.6] text-navy-soft">{designed ? LESSON_DETAIL.task.body : "Make a short piece using this lesson, upload it, and your teacher will comment on exactly what to improve."}</p>
        </div>
        {stage === "idle" && (
          <>
            <button onClick={() => inputRef.current?.click()} className="inline-flex h-12 items-center gap-2 rounded-full bg-green px-5 text-[15px] font-semibold text-white transition-colors hover:bg-green-dark">
              <Upload size={18} /> Upload your edit
            </button>
            <input ref={inputRef} type="file" className="hidden" accept="video/*,image/*,application/pdf" onChange={(e) => e.target.files?.[0] && start(e.target.files[0].name)} />
          </>
        )}
      </div>
      {stage === "uploading" && (
        <div className="mt-4 rounded-xl bg-white p-4">
          <div className="flex justify-between text-[14px]">
            <span className="font-medium">{file}</span>
            <span className="tabular-nums text-ink-muted">{Math.round(pct)}%</span>
          </div>
          <Progress value={pct} className="mt-2" />
        </div>
      )}
      {stage === "done" && (
        <div className="pop-in mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
          <div className="flex items-center gap-2.5 text-[15px]">
            <Check size={18} className="text-green" />
            <span>
              <b>{file}</b>, version 1
            </span>
          </div>
          <Link href="/feedback" className="btn btn-yellow py-2">
            See feedback <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
