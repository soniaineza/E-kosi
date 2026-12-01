"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, Upload, Check, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { AppNav } from "@/components/nav";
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
  const [versions, setVersions] = useState<Version[]>([{ n: 1, label: "Version 1 · today", status: "needs" }]);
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
        setVersions((vs) => [...vs, { n: 2, label: "Version 2 · just now", status: "review" }]);
        setViewing(2);
        setFrame(0);
        setTimeout(() => setVersions((vs) => vs.map((v) => (v.n === 2 ? { ...v, status: "approved" } : v))), 3500);
      } else setUploadPct(p);
    }, 160);
  };

  const sorted = useMemo(() => [...shown].sort((a, b) => a.frame - b.frame), [shown]);

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav crumbs={[{ label: "My courses", href: "/my-courses" }, { label: "Edit your first video", href: "/learn/edit-your-first-video" }, { label: "Task 2 feedback" }]} />

      <main className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 lg:px-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[12px] font-semibold text-green">Task 2 · Version {viewing}</div>
            <h1 className="mt-1 font-display text-[26px] text-navy md:text-[30px]">{FEEDBACK.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            {latest.status === "needs" && (
              <span className="flex items-center gap-1.5 rounded-full bg-yellow-soft px-3 py-1.5 text-[12px] font-semibold text-yellow-ink">
                <span className="h-2 w-2 rounded-full bg-yellow" /> {toFix} {toFix === 1 ? "thing" : "things"} to fix
              </span>
            )}
            {latest.status === "review" && <span className="rounded-full bg-sage px-3 py-1.5 text-[12px] font-semibold text-navy-soft">Waiting for teacher review</span>}
            {latest.status === "approved" && (
              <span className="pop-in flex items-center gap-1.5 rounded-full bg-green px-3 py-1.5 text-[12px] font-semibold text-white">
                <CheckCircle2 size={14} /> Approved by your teacher
              </span>
            )}
            {versions.length === 1 && uploadPct === null && (
              <button onClick={uploadV2} className="btn btn-yellow">
                <Upload size={15} /> Upload version 2
              </button>
            )}
            {latest.status === "approved" && (
              <Link href="/projects/new?from=task" className="btn btn-green pop-in">
                <Sparkles size={15} /> Add to my portfolio
              </Link>
            )}
          </div>
        </div>
        {uploadPct !== null && (
          <div className="mt-4 max-w-[420px] rounded-xl border border-line bg-white p-3">
            <div className="flex justify-between text-[12px]">
              <span>intro-edit-v2.mp4</span>
              <span>{Math.round(uploadPct)}%</span>
            </div>
            <Progress value={uploadPct} className="mt-2" />
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="overflow-hidden rounded-2xl bg-player">
              <div className="relative aspect-video w-full cursor-crosshair select-none" onClick={pinAt}>
                <FrameArt frame={frame} version={viewing} />
                <span className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-1 text-[11px] text-white/80">
                  {v1 ? "Your intro edit · version 1" : "Your intro edit · version 2"}
                </span>
                {!isPlaying &&
                  onFrame.map((c) => (
                    <button
                      key={c.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActive(c.id);
                      }}
                      className="pop-in absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2"
                      style={{ left: `${c.x}%`, top: `${c.y}%` }}
                    >
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[13px] font-bold shadow-lg ${c.resolved ? "bg-green-mid text-white" : "pin-pulse bg-yellow text-navy"}`}>{c.id}</span>
                      {active === c.id && <span className="hidden max-w-[240px] rounded-lg bg-white px-3 py-2 text-left text-[12px] leading-snug text-navy shadow-xl md:block">{c.text}</span>}
                    </button>
                  ))}
                {draftPin && (
                  <span className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-dashed border-white bg-yellow/80 text-[13px] font-bold text-navy" style={{ left: `${draftPin.x}%`, top: `${draftPin.y}%` }}>
                    +
                  </span>
                )}
              </div>

              <div className="px-4 pb-4 pt-4 md:px-5">
                {/* Timeline with comment markers */}
                <div
                  className="relative h-2 cursor-pointer rounded-full bg-white/15"
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setFrame(Math.round(((e.clientX - r.left) / r.width) * total));
                  }}
                >
                  <div className="h-full rounded-full bg-white/70" style={{ width: `${(frame / total) * 100}%` }} />
                  {sorted.map((c) => (
                    <button
                      key={c.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        jump(c);
                      }}
                      className={`absolute top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[10px] font-bold ${c.resolved ? "bg-green-mid text-white" : active === c.id ? "bg-yellow text-navy ring-2 ring-white" : "bg-white text-navy"}`}
                      style={{ left: `${(c.frame / total) * 100}%` }}
                      aria-label={`Comment ${c.id}`}
                    >
                      {c.id}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] text-white">
                  <button onClick={() => setPlaying(!isPlaying)} aria-label={isPlaying ? "Pause" : "Play"}>
                    {isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
                  </button>
                  <button onClick={() => setFrame((f) => Math.max(0, f - 1))} className="flex items-center rounded-md border border-white/30 px-2 py-1">
                    <ChevronLeft size={13} /> frame
                  </button>
                  <button onClick={() => setFrame((f) => Math.min(total, f + 1))} className="flex items-center rounded-md border border-white/30 px-2 py-1">
                    frame <ChevronRight size={13} />
                  </button>
                  <span className="tabular-nums">
                    {frameToTime(frame)} · frame {frame} / {total}
                  </span>
                  <span className="ml-auto hidden text-white/60 sm:inline">{v1 ? "Click the video to pin a comment" : "Comments on version 2 will appear here"}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {versions.map((v) => (
                <button key={v.n} onClick={() => setViewing(v.n)} className={`rounded-full border px-4 py-2 text-[12px] ${viewing === v.n ? "border-green bg-white font-semibold" : "border-line-strong text-ink-muted"}`}>
                  {v.label}
                </button>
              ))}
              {versions.length === 1 && <span className="rounded-full border border-dashed border-line-strong px-4 py-2 text-[12px] text-ink-muted">Version 2 · not uploaded</span>}
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-white p-5 text-[13px] text-navy-soft">
              <b className="text-navy">How this works:</b> every comment is tied to an exact frame. Click a number on the timeline to jump to it, step frame by frame, fix it in your edit, then upload the next version. When your teacher approves it, add it to your portfolio in one click.
            </div>
          </div>

          {/* Comments */}
          <aside className="h-fit overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="text-[16px] font-semibold">{v1 ? `Comments (${shown.length})` : "Teacher review"}</span>
              {v1 && <span className="text-[12px] text-ink-muted">{shown.filter((c) => c.resolved).length} resolved</span>}
            </div>
            {v1 ? (
              <>
                <div className="border-b border-line bg-[#eef4e8] px-5 py-4">
                  <div className="eyebrow">Teacher&apos;s summary</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-navy-soft">{FEEDBACK.summary}</p>
                </div>
                <div className="max-h-[520px] overflow-auto">
                  {sorted.map((c) => (
                    <div key={c.id} onClick={() => jump(c)} className={`cursor-pointer border-b border-line px-5 py-4 transition ${active === c.id ? "border-l-4 border-l-yellow bg-yellow-soft/60" : "hover:bg-mist"}`}>
                      <div className="flex items-center gap-2">
                        <Avatar initials={c.initials} size={28} tone={c.role === "Teacher" ? "sage" : "yellow"} />
                        <span className="text-[13px] font-semibold">{c.author}</span>
                        {c.role === "Teacher" && <span className="rounded-full bg-green px-2 py-0.5 text-[10px] font-semibold text-white">Teacher</span>}
                        {c.resolved && (
                          <span className="ml-auto flex items-center gap-1 text-[11px] font-semibold text-green">
                            <Check size={12} /> Resolved
                          </span>
                        )}
                      </div>
                      <span className={`mt-2 inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${active === c.id ? "bg-yellow text-navy" : "bg-green-tint text-green-dark"}`}>
                        {c.id} · {frameToTime(c.frame)} · frame {c.frame}
                      </span>
                      <p className={`mt-2 text-[13px] leading-relaxed ${c.resolved ? "text-ink-muted line-through decoration-1" : ""}`}>{c.text}</p>
                      {c.replies?.map((r, k) => (
                        <div key={k} className="mt-2 rounded-lg bg-mist px-3 py-2 text-[12px]">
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
                          <input autoFocus className="input py-2 text-[12px]" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply" />
                          <button className="btn btn-green px-3 py-2 text-[12px]">Send</button>
                        </form>
                      ) : (
                        <div className="mt-2 flex gap-4 text-[12px]" onClick={(e) => e.stopPropagation()}>
                          <button onClick={() => setReplyTo(c.id)} className="font-semibold text-green">
                            Reply
                          </button>
                          <button onClick={() => setComments((cs) => cs.map((x) => (x.id === c.id ? { ...x, resolved: !x.resolved } : x)))} className="text-ink-muted hover:text-navy">
                            {c.resolved ? "Reopen" : "Mark as fixed"}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="px-5 py-4">
                  <div className="text-[12px] font-semibold text-ink-muted">
                    Add a comment at {frameToTime(frame)} · frame {frame}
                  </div>
                  <textarea ref={inputRef} value={draft} onChange={(e) => setDraft(e.target.value)} rows={2} className="input mt-2 resize-none" placeholder="Reply or ask a question" />
                  <div className="mt-2 flex justify-end">
                    <button onClick={post} className="btn btn-green">
                      Post comment
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="px-5 py-8 text-center text-[13px] text-ink-muted">
                {latest.status === "approved" ? (
                  <div className="pop-in">
                    <CheckCircle2 size={36} className="mx-auto text-green" />
                    <p className="mt-3 font-semibold text-navy">Eric approved version 2</p>
                    <p className="mt-1">&quot;Timing on the drop is spot on now and the skin tones look natural. Great work.&quot;</p>
                    <Link href="/projects/new?from=task" className="btn btn-green mt-5">
                      Add to my portfolio <ArrowRight size={14} />
                    </Link>
                  </div>
                ) : (
                  <p>Eric has been told your new version is ready. You&apos;ll get an SMS when he replies.</p>
                )}
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}

/** Placeholder frame of the learner's edit; changes as you scrub so frame stepping is visible. */
function FrameArt({ frame, version }: { frame: number; version: number }) {
  const shot = frame < 120 ? 0 : frame < 300 ? 1 : 2;
  const warm = version === 2;
  const bgs = [warm ? "#2b2a3d" : "#1b2c44", warm ? "#5a3e2b" : "#3b4a3a", "#13233A"];
  const t = frame / FPS;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-label="Learner's edit placeholder">
      <rect width="1600" height="900" fill={bgs[shot]} />
      {shot === 0 && (
        <>
          <rect x={200 + (frame % 120) * 2} y="300" width="520" height="340" rx="20" fill="#FFC531" opacity="0.9" />
          <circle cx="1100" cy="380" r="140" fill="#1E7A4C" />
          <text x="460" y="490" textAnchor="middle" fill="#13233A" fontFamily="Poppins" fontWeight="600" fontSize="54">
            CAFÉ
          </text>
        </>
      )}
      {shot === 1 && (
        <>
          <circle cx="800" cy="360" r="150" fill={warm ? "#c98a63" : "#9aa77a"} />
          <rect x="560" y="520" width="480" height="380" rx="200" fill={warm ? "#e0b48f" : "#b6bf91"} />
          <text x="800" y="820" textAnchor="middle" fill="#fff" opacity="0.5" fontFamily="Poppins" fontSize="30">
            interview shot
          </text>
        </>
      )}
      {shot === 2 && (
        <>
          <rect x="560" y="300" width="480" height="300" rx="40" fill="#1E7A4C" />
          <path d="M760 380 L880 450 L760 520Z" fill="#FFC531" />
          <text x="800" y="680" textAnchor="middle" fill="#fff" fontFamily="Poppins" fontWeight="600" fontSize="44">
            Inzu Café · Kigali
          </text>
        </>
      )}
      <text x="1560" y="870" textAnchor="end" fill="#fff" opacity="0.4" fontFamily="monospace" fontSize="26">
        {String(Math.floor(t / 60)).padStart(2, "0")}:{String(Math.floor(t % 60)).padStart(2, "0")}:{String(frame % FPS).padStart(2, "0")}
      </text>
    </svg>
  );
}
