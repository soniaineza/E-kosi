"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Download, Maximize, Check, ArrowRight, Upload, FileArchive, Music, FileText, MessageSquare, CheckCircle2 } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Avatar, Media, Progress } from "@/components/media";
import { LoadingCat } from "@/components/loading-cat";
import { courseBySlug, fmtTime, LESSON_DETAIL, QUIZ, TEACHERS } from "@/lib/data";
import { SurpriseQuiz } from "./quiz";

const SUBS: Record<"rw" | "en", [number, string][]> = {
  rw: [
    [0, "Muraho! Uyu munsi turiga gukata ku njyana."],
    [240, "Reba aho injyana ikubita ku murongo w'amajwi."],
    [256, "Shyira ikimenyetso kuri buri njyana."],
    [262, "Noneho kata mbere gato y'injyana."],
  ],
  en: [
    [0, "Hello! Today we learn to cut on the beat."],
    [240, "Look where the beat hits on the waveform."],
    [256, "Drop a marker on every beat."],
    [262, "Now cut just before the beat."],
  ],
};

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
  const [toast, setToast] = useState<string | null>(null);

  const lesson = lessons.find((l) => l.id === current)!;
  const duration = isVideoCourse && current === 3 ? LESSON_DETAIL.duration : lesson.minutes * 60;

  // Player state
  const [time, setTime] = useState(isVideoCourse ? 252 : 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState("Auto");
  const [qualityOpen, setQualityOpen] = useState(false);
  const [cc, setCc] = useState<"rw" | "en" | "off">("rw");
  const [quizDone, setQuizDone] = useState(false);
  // Surprise quiz: pops up at the timestamp the teacher chose. Never listed in the outline.
  const quizOpen = isVideoCourse && current === 3 && !quizDone && time >= LESSON_DETAIL.quizAt;
  const isPlaying = playing && !quizOpen && time < duration;
  const playerRef = useRef<HTMLDivElement>(null);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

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

  const markComplete = () => {
    setDone((d) => new Set(d).add(current));
    flash("Lesson marked complete");
  };

  const sub = cc === "off" ? null : [...SUBS[cc]].reverse().find(([at]) => time >= at)?.[1];
  const pct = (time / duration) * 100;
  const chapters = isVideoCourse && current === 3 ? LESSON_DETAIL.chapters : [];

  if (loading) return <LoadingCat />;

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav
        crumbs={[{ label: "My courses", href: "/my-courses" }, { label: course.title, href: `/learn/${slug}` }, { label: lesson.title }]}
        right={
          <button onClick={() => flash(`${course.title} saved for offline (demo)`)} className="btn btn-ghost hidden py-2 text-[13px] sm:inline-flex">
            <Download size={15} /> Download course
          </button>
        }
      />

      {/* Theatre player */}
      <div className="bg-player">
        <div ref={playerRef} className="mx-auto max-w-[1300px] bg-player">
          <div className="relative aspect-video max-h-[72vh] w-full cursor-pointer select-none overflow-hidden bg-navy" onClick={() => !quizOpen && setPlaying(!isPlaying)}>
            <Media tone="navy" icon={null} className="absolute inset-0">
              <LessonArt time={time} />
            </Media>
            {!isPlaying && !quizOpen && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-yellow text-navy shadow-2xl transition hover:scale-110">
                  <Play size={28} fill="currentColor" />
                </span>
              </span>
            )}
            {sub && <span className="absolute bottom-3 left-1/2 max-w-[86%] -translate-x-1/2 rounded-md bg-black/70 px-2.5 py-1 text-center text-[11px] text-white sm:bottom-6 sm:text-[14px] md:text-[16px]">{sub}</span>}
            {quizOpen && (
              <SurpriseQuiz
                lessonTitle={lesson.title}
                onSkip={() => {
                  setPlaying(false);
                  setQuizDone(true);
                  flash("Quiz saved for later. Find it in your course outline when you're ready.");
                }}
                onFinish={(score) => {
                  setQuizDone(true);
                  setPlaying(true);
                  flash(`Quiz done: ${score} of ${QUIZ.length} right`);
                }}
                onRewatch={(ts) => {
                  const [m, s] = ts.split(":").map(Number);
                  setQuizDone(true);
                  setPlaying(true);
                  setTime(m * 60 + s);
                  flash(`Jumped to ${ts} to rewatch`);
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
                <span key={c.at} title={c.label} className="absolute top-1/2 h-3 w-[3px] -translate-y-1/2 rounded bg-white" style={{ left: `${(c.at / duration) * 100}%` }} />
              ))}
              <span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-player bg-yellow opacity-0 transition group-hover:opacity-100" style={{ left: `${pct}%` }} />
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
              {chapters.length > 0 && <span className="hidden text-white/60 md:inline">· {[...chapters].reverse().find((c) => time >= c.at)?.label}</span>}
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
                    <div className="pop-in absolute bottom-9 right-0 w-44 rounded-xl bg-white p-1.5 text-navy shadow-xl">
                      {["Auto", "4K", "1080p", "720p", "360p · data saver"].map((q) => (
                        <button
                          key={q}
                          onClick={() => {
                            setQuality(q.split(" ")[0]);
                            setQualityOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left hover:bg-mist"
                        >
                          {q} {quality === q.split(" ")[0] && <Check size={14} className="text-green" />}
                        </button>
                      ))}
                      <p className="px-3 pb-1 pt-1.5 text-[10px] leading-tight text-ink-muted">Auto drops quality on slow connections to protect your data bundle.</p>
                    </div>
                  )}
                </div>
                <button onClick={() => flash("Lesson saved for offline (demo)")} aria-label="Download lesson">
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
              <button onClick={markComplete} className={`btn ${done.has(current) ? "btn-ghost text-green" : "btn-ghost"}`}>
                {done.has(current) ? (
                  <>
                    <Check size={15} /> Completed
                  </>
                ) : (
                  "Mark complete"
                )}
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
                ["resources", `Resources (${LESSON_DETAIL.files.length})`],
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
                  <p className="text-[14px] leading-relaxed text-navy-soft">{isVideoCourse ? LESSON_DETAIL.overview : `${course.blurb} In this lesson, ${teacher.name.split(" ")[0]} walks you through "${lesson.title}" step by step, with a short practice task at the end.`}</p>
                  <h3 className="mt-5 text-[14px] font-semibold">In this lesson</h3>
                  <ul className="mt-2 space-y-1.5 text-[13px] text-navy-soft">
                    {(isVideoCourse ? LESSON_DETAIL.bullets : ["Why this matters for your work", "A worked example, start to finish", "Common mistakes and how to fix them"]).map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-green">•</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <FilesCard onDownload={(n) => flash(`${n} downloaded (demo)`)} />
              </div>
            )}
            {tab === "resources" && <FilesCard onDownload={(n) => flash(`${n} downloaded (demo)`)} />}
            {tab === "notes" && <Notes time={time} />}
            {tab === "questions" && (
              <div className="space-y-3">
                {LESSON_DETAIL.questions.map((q) => (
                  <div key={q.text} className="card flex gap-3 p-4">
                    <Avatar initials={q.initials} size={32} tone="yellow" />
                    <div>
                      <div className="text-[12px] font-semibold">{q.who}</div>
                      <p className="mt-0.5 text-[14px]">{q.text}</p>
                      <div className="mt-1.5 flex items-center gap-1 text-[11px] text-green">
                        <MessageSquare size={12} /> {q.answers} answers · teacher replied
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <TaskCard isVideo={isVideoCourse} />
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

      {toast && <div className="pop-in fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-[13px] text-white shadow-xl">{toast}</div>}
    </div>
  );
}

function FilesCard({ onDownload }: { onDownload: (n: string) => void }) {
  const icons = [FileArchive, Music, FileText];
  return (
    <div className="card h-fit p-4">
      <div className="mb-2 text-[13px] font-semibold">Lesson files</div>
      {LESSON_DETAIL.files.map((f, i) => {
        const I = icons[i];
        return (
          <div key={f.name} className="flex items-center gap-3 border-t border-line py-2.5 first-of-type:border-0">
            <I size={17} className="text-ink-muted" />
            <div className="flex-1">
              <div className="text-[13px] font-medium">{f.name}</div>
              <div className="text-[11px] text-ink-muted">{f.meta}</div>
            </div>
            <button onClick={() => onDownload(f.name)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-tint text-green" aria-label={`Download ${f.name}`}>
              <Download size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function Notes({ time }: { time: number }) {
  const [notes, setNotes] = useState([{ at: 150, text: "Kick drum = strongest beat. Cut on that first." }]);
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
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder={`Add a note at ${fmtTime(time)}`} />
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

function TaskCard({ isVideo }: { isVideo: boolean }) {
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
          <h3 className="text-[18px] font-semibold">{isVideo ? LESSON_DETAIL.task.title : "Practise what you learnt"}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-navy-soft">{isVideo ? LESSON_DETAIL.task.body : "Upload your work and your teacher and classmates will comment on the exact spot that needs work."}</p>
        </div>
        {stage === "idle" && (
          <>
            <button onClick={() => inputRef.current?.click()} className="btn btn-green">
              <Upload size={15} /> Upload your edit
            </button>
            <input ref={inputRef} type="file" className="hidden" accept="video/*,image/*,application/pdf" onChange={(e) => start(e.target.files?.[0]?.name || "my-edit-v1.mp4")} />
          </>
        )}
      </div>
      {stage === "idle" && (
        <button onClick={() => start("beat-cut-v1.mp4")} className="mt-3 text-[12px] font-semibold text-green underline-offset-2 hover:underline">
          No file handy? Use a sample upload
        </button>
      )}
      {stage === "uploading" && (
        <div className="mt-4 rounded-xl bg-white p-4">
          <div className="flex justify-between text-[12px]">
            <span className="font-medium">{file}</span>
            <span className="tabular-nums text-ink-muted">{Math.round(pct)}%</span>
          </div>
          <Progress value={pct} className="mt-2" />
          <p className="mt-2 text-[11px] text-ink-muted">Slow connection? Uploads pick up where they left off.</p>
        </div>
      )}
      {stage === "done" && (
        <div className="pop-in mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
          <div className="flex items-center gap-2.5 text-[13px]">
            <CheckCircle2 size={20} className="text-green" />
            <span>
              <b>{file}</b> uploaded as version 1. Your teacher will review it.
            </span>
          </div>
          <Link href="/feedback" className="btn btn-yellow py-2">
            See an example of feedback <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}

/** Placeholder picture in the player, standing in for the lesson video. */
function LessonArt({ time }: { time: number }) {
  const beat = Math.floor(time / 2) % 2 === 0;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-label="Lesson video placeholder">
      <rect width="1600" height="900" fill="#13233A" />
      <rect x="260" y="160" width="1080" height="520" rx="18" fill="#1b3050" />
      <rect x="290" y="190" width="640" height="360" rx="10" fill="#22405f" />
      <rect x="960" y="190" width="350" height="360" rx="10" fill="#1e3a57" />
      {Array.from({ length: 48 }).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 1.7 + time / 3)) * 70;
        return <rect key={i} x={300 + i * 21} y={620 - h / 2} width="10" height={h} rx="5" fill={i % 6 === 0 ? "#FFC531" : "#3e9b5f"} opacity={i % 6 === 0 && beat ? 1 : 0.7} />;
      })}
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={300 + i * 126} y="574" width="3" height="96" fill="#FFC531" opacity="0.8" />
      ))}
      <text x="610" y="380" textAnchor="middle" fill="#ffffff" opacity="0.35" fontFamily="Poppins" fontSize="28">
        Lesson video
      </text>
    </svg>
  );
}
