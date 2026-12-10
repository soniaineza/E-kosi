"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, Upload, Check, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Scene } from "@/components/art";
import { Avatar, Progress } from "@/components/media";
import { DEMO_CONFIG, FEEDBACK, FPS, frameToTime, type FeedbackComment } from "@/lib/data";

type Version = { n: number; label: string; status: "needs" | "review" | "approved" };

export default function FeedbackPage() {
  const total = FEEDBACK.totalFrames;
  const [frame, setFrame] = useState(97);
  const [playing, setPlaying] = useState(false);
  const [comments, setComments] = useState<FeedbackComment[]>(FEEDBACK.comments);
  const [active, setActive] = useState<number>(1);
  const [draftPin, setDraftPin] = useState<{ x: number; y: number } | null>(null);
  const [draft, setDraft] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [reply, setReply] = useState("");
  const [versions, setVersions] = useState<Version[]>([{ n: 1, label: "Version 1, today", status: "needs" }]);
  const [viewing, setViewing] = useState(1);
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const isPlaying = playing && frame < total;
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setFrame((f) => Math.min(total, f + 1)), 1000 / FPS);
    return () => clearInterval(id);
  }, [isPlaying, total]);

  const v1 = viewing === 1;
  const shown = useMemo(() => (v1 ? comments : []), [v1, comments]);
  const toFix = comments.filter((c) => !c.resolved).length;
  const onFrame = shown.filter((c) => Math.abs(c.frame - frame) <= 6);
  const latest = versions[versions.length - 1];

  const jump = (c: FeedbackComment) => {
    setPlaying(false);
    setFrame(c.frame);
    setActive(c.id);
    setDraftPin(null);
  };

  const pinAt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!v1) return;
    const r = e.currentTarget.getBoundingClientRect();
    setPlaying(false);
    setDraftPin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const post = () => {
    if (!draft.trim()) return;
    const id = Math.max(...comments.map((c) => c.id)) + 1;
    const pin = draftPin ?? { x: 50, y: 50 };
    setComments([...comments, { id, author: DEMO_CONFIG.learner.name, initials: DEMO_CONFIG.learner.initials, role: "Classmate", frame, text: draft, resolved: false, x: pin.x, y: pin.y }]);
    setActive(id);
    setDraft("");
    setDraftPin(null);
  };

  const uploadV2 = () => {
    setUploadPct(0);
    let p = 0;
    const id = setInterval(() => {
      p += 9 + Math.random() * 12;
      if (p >= 100) {
        clearInterval(id);
        setUploadPct(null);
        setVersions((vs) => [...vs, { n: 2, label: "Version 2, today", status: "review" }]);
        setViewing(2);
        setFrame(0);
        setTimeout(() => setVersions((vs) => vs.map((v) => (v.n === 2 ? { ...v, status: "approved" } : v))), 3500);
      } else setUploadPct(p);
    }, 160);
  };

  const sorted = useMemo(() => [...shown].sort((a, b) => a.frame - b.frame), [shown]);

  const stamp = (f: number) => `${frameToTime(f)}, frame ${f}`;
  const markerTone = (c: FeedbackComment) => (c.resolved ? "bg-[#7fb89a] text-player" : active === c.id ? "bg-yellow text-navy" : "bg-mist text-navy");

  return (
    <div className="min-h-screen bg-mist">
      <AppNav crumbs={[{ label: "My courses", href: "/my-courses" }, { label: "Edit your first video", href: "/learn/edit-your-first-video" }, { label: "Task 2 feedback" }]} />

      <main className="mx-auto flex max-w-[var(--page)] flex-col gap-4 px-4 pb-10 pt-5 md:px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[15px] font-semibold text-green">Task 2, version {viewing}</div>
            <h1 className="pt-1 font-display text-[24px] leading-[1.2] text-navy md:text-[28px]">
              {FEEDBACK.title}
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            {latest.status === "needs" && (
              <span className="flex h-8 items-center gap-1.5 rounded-full bg-yellow-soft px-3 text-[15px] font-semibold text-yellow-ink">
                <span className="size-2 rounded-full bg-[#c9901a]" /> {toFix} {toFix === 1 ? "thing" : "things"} to fix
              </span>
            )}
            {latest.status === "review" && <span className="flex h-8 items-center rounded-full bg-sage px-3 text-[15px] font-semibold text-navy-soft">Waiting for review</span>}
            {latest.status === "approved" && (
              <span className="pop-in flex h-8 items-center gap-1.5 rounded-full bg-green px-3 text-[15px] font-semibold text-white">
                <CheckCircle2 size={14} /> Approved
              </span>
            )}
            {versions.length === 1 && uploadPct === null && (
              <button onClick={uploadV2} className="inline-flex h-11 items-center gap-2 rounded-full bg-yellow px-[18px] text-[16px] font-semibold text-navy transition-colors hover:bg-yellow-hover">
                <Upload size={16} /> Upload version 2
              </button>
            )}
            {latest.status === "approved" && (
              <Link href="/projects/new?from=task" className="pop-in inline-flex h-11 items-center gap-2 rounded-full bg-green px-[18px] text-[16px] font-semibold text-white transition-colors hover:bg-green-dark">
                <Sparkles size={16} /> Add to my portfolio
              </Link>
            )}
          </div>
        </div>
        {uploadPct !== null && (
          <div className="max-w-[420px] rounded-xl border border-line-strong bg-white p-3">
            <div className="flex justify-between text-[14px] text-navy">
              <span>Version 2</span>
              <span className="tabular-nums">{Math.round(uploadPct)}%</span>
            </div>
            <Progress value={uploadPct} className="mt-2" />
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[914fr_342fr]">
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-2xl bg-player">
              <div className="relative aspect-video w-full cursor-crosshair select-none overflow-hidden" onClick={pinAt}>
                <Scene variant="cafe" className="absolute inset-0" />
                <span className="absolute left-4 top-3.5 rounded-md bg-black/40 px-2 py-0.5 text-[14px] text-white">Uwase&apos;s edit, {isPlaying ? "playing" : `paused at ${frameToTime(frame)}`}</span>
                {!isPlaying &&
                  onFrame.map((c) => (
                    <button
                      key={c.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActive(c.id);
                      }}
                      className="pop-in absolute flex -translate-x-[17px] -translate-y-1/2 items-center gap-2.5"
                      style={{ left: `${c.x}%`, top: `${c.y}%` }}
                      aria-label={`Comment ${c.id}`}
                    >
                      <span className={`flex size-[34px] shrink-0 items-center justify-center rounded-full text-[16px] font-bold ${c.resolved ? "bg-[#7fb89a] text-player" : "pin-pulse bg-yellow text-navy shadow-[0_0_0_6px_rgba(255,197,49,0.35)]"}`}>{c.id}</span>
                      {active === c.id && <span className="hidden max-w-[244px] rounded-[10px] bg-white px-3 py-2 text-left text-[15px] leading-[1.4] text-navy md:block">{c.text}</span>}
                    </button>
                  ))}
                {draftPin && (
                  <span className="absolute flex size-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-dashed border-white bg-yellow/80 text-[16px] font-bold text-navy" style={{ left: `${draftPin.x}%`, top: `${draftPin.y}%` }}>
                    +
                  </span>
                )}
              </div>

              <div className="px-4 pb-4 pt-3">
                {/* Timeline with comment markers */}
                <div
                  className="relative h-[34px] cursor-pointer"
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setFrame(Math.round(((e.clientX - r.left) / r.width) * total));
                  }}
                  aria-label="Timeline"
                >
                  <div className="absolute inset-x-0 top-3.5 h-1.5 rounded-[3px] bg-[#2e3f37]">
                    <div className="h-full rounded-[3px] bg-mist" style={{ width: `${(frame / total) * 100}%` }} />
                  </div>
                  {sorted.map((c) => (
                    <button
                      key={c.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        jump(c);
                      }}
                      className={`absolute top-1.5 flex size-[22px] -translate-x-1/2 items-center justify-center rounded-full text-[13px] font-bold ${markerTone(c)}`}
                      style={{ left: `${(c.frame / total) * 100}%` }}
                      aria-label={`Go to comment ${c.id}`}
                    >
                      {c.id}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2 text-[15px] text-mist">
                  <button onClick={() => setPlaying(!isPlaying)} aria-label={isPlaying ? "Pause" : "Play"} className="flex size-9 items-center justify-center">
                    {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                  </button>
                  <button onClick={() => setFrame((f) => Math.max(0, f - 1))} className="flex h-8 items-center gap-0.5 rounded-md border border-[#3e5a4a] px-2.5 text-[14px] transition-colors hover:border-mist" aria-label="Previous frame">
                    <ChevronLeft size={13} /> frame
                  </button>
                  <button onClick={() => setFrame((f) => Math.min(total, f + 1))} className="flex h-8 items-center gap-0.5 rounded-md border border-[#3e5a4a] px-2.5 text-[14px] transition-colors hover:border-mist" aria-label="Next frame">
                    frame <ChevronRight size={13} />
                  </button>
                  <span>
                    {frameToTime(frame)}, frame {frame} / {total}
                  </span>
                  {v1 && <span className="ml-auto hidden text-[14px] text-[#9fb5a8] sm:inline">Click the video to pin a comment</span>}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {versions.map((v) => (
                <button
                  key={v.n}
                  onClick={() => setViewing(v.n)}
                  aria-pressed={viewing === v.n}
                  className={`h-10 rounded-full px-4 text-[15px] ${viewing === v.n ? "border-2 border-green bg-green-wash font-semibold text-navy" : "border border-line-strong bg-white text-ink-muted hover:text-navy"}`}
                >
                  {v.label}
                </button>
              ))}
              {versions.length === 1 && <span className="flex h-10 items-center rounded-full border border-dashed border-[#b5c2ae] px-4 text-[15px] text-ink-muted">Version 2, not uploaded</span>}
            </div>
          </div>

          {/* Comments */}
          <aside className="h-fit overflow-hidden rounded-2xl border border-line-strong bg-white">
            <div className="flex items-center justify-between border-b border-mist-deep px-[18px] py-4">
              <span className="text-[16px] font-semibold text-navy">{v1 ? `Comments (${shown.length})` : "Teacher review"}</span>
              {v1 && <span className="text-[14px] text-ink-muted">{shown.filter((c) => c.resolved).length} resolved</span>}
            </div>
            {v1 ? (
              <>
                <div className="border-b border-mist-deep bg-[#f3f8ef] px-[18px] py-3.5">
                  <div className="eyebrow">Teacher&apos;s summary</div>
                  <p className="pt-1.5 text-[15px] leading-[1.55] text-[#2f4a3a]">{FEEDBACK.summary}</p>
                </div>
                <div className="max-h-[560px] overflow-auto">
                  {sorted.map((c) => {
                    const on = active === c.id && !c.resolved;
                    return (
                      <div key={c.id} onClick={() => jump(c)} className={`cursor-pointer border-b px-[18px] py-3.5 transition-colors ${on ? "border-b-yellow border-l-4 border-l-yellow bg-[#fffbeb]" : "border-b-mist-deep hover:bg-mist"}`}>
                        <div className="flex items-center gap-2.5">
                          <Avatar initials={c.initials} size={32} tone={c.role === "Teacher" ? "sage" : "yellow"} />
                          <span className="text-[15px] font-semibold text-navy">{c.author}</span>
                          {c.role === "Teacher" && <span className="rounded-full bg-green px-2 py-0.5 text-[13px] font-semibold text-white">Teacher</span>}
                          {c.resolved && (
                            <span className="flex items-center gap-1 text-[13px] font-semibold text-green">
                              <Check size={12} /> Resolved
                            </span>
                          )}
                        </div>
                        <span className={`mt-2 inline-block rounded-md px-[9px] py-[3px] text-[14px] font-semibold text-navy ${on ? "bg-yellow" : "bg-green-wash"}`}>
                          {c.id}. {stamp(c.frame)}
                        </span>
                        <p className={`pt-1.5 text-[16px] leading-[1.5] ${c.resolved ? "text-ink-muted" : "text-navy"}`}>{c.text}</p>
                        {c.replies?.map((r, k) => (
                          <div key={k} className="mt-2 rounded-lg bg-mist px-3 py-2 text-[14px] text-navy">
                            <b>{r.author}:</b> {r.text}
                          </div>
                        ))}
                        {replyTo === c.id ? (
                          <form
                            onClick={(e) => e.stopPropagation()}
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!reply.trim()) return;
                              setComments((cs) => cs.map((x) => (x.id === c.id ? { ...x, replies: [...(x.replies || []), { author: DEMO_CONFIG.learner.name, text: reply }] } : x)));
                              setReply("");
                              setReplyTo(null);
                            }}
                            className="mt-2 flex gap-2"
                          >
                            <input autoFocus className="h-9 w-full rounded-lg border border-line-strong bg-white px-3 text-[14px] outline-none focus:border-green" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply" aria-label="Reply" />
                            <button className="h-9 rounded-lg bg-green px-3 text-[14px] font-semibold text-white">Send</button>
                          </form>
                        ) : c.resolved ? null : (
                          <div className="flex gap-3.5 pt-2 text-[14px] font-medium" onClick={(e) => e.stopPropagation()}>
                            <button onClick={() => setReplyTo(c.id)} className="text-green hover:underline">
                              Reply
                            </button>
                            <button onClick={() => setComments((cs) => cs.map((x) => (x.id === c.id ? { ...x, resolved: !x.resolved } : x)))} className="text-ink-muted hover:text-navy">
                              Mark as fixed
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-col items-end gap-2.5 px-[18px] py-3.5">
                  <label htmlFor="new-comment" className="w-full text-[14px] font-semibold text-ink-muted">
                    Add a comment at {stamp(frame)}
                  </label>
                  <textarea
                    id="new-comment"
                    ref={inputRef}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={2}
                    className="h-[62px] w-full resize-none rounded-[10px] border border-line-strong bg-mist px-3 py-2.5 text-[15px] text-navy outline-none placeholder:text-[#757575] focus:border-green"
                    placeholder="Reply or ask a question"
                  />
                  <button onClick={post} className="h-10 rounded-full bg-green px-[18px] text-[15px] font-semibold text-white transition-colors hover:bg-green-dark">
                    Post comment
                  </button>
                </div>
              </>
            ) : (
              <div className="px-5 py-8 text-center text-[15px] text-ink-muted">
                {latest.status === "approved" ? (
                  <div className="pop-in">
                    <CheckCircle2 size={36} className="mx-auto text-green" />
                    <p className="mt-3 font-semibold text-navy">Approved</p>
                    <p className="mt-1">Timing and colour are fixed. This is ready for your portfolio.</p>
                    <Link href="/projects/new?from=task" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-green px-[18px] text-[16px] font-semibold text-white">
                      Add to my portfolio <ArrowRight size={14} />
                    </Link>
                  </div>
                ) : (
                  <p>Eric Nshimiyimana is reviewing version 2</p>
                )}
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
