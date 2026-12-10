"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Upload } from "lucide-react";
import { Logo } from "@/components/brand";
import { Avatar } from "@/components/media";
import { Soon } from "@/components/soon";
import { useStored, writeStored } from "@/lib/store";
import { COURSES, FEEDBACK } from "@/lib/data";

const LABEL = "flex flex-col gap-1.5 text-[16px] font-semibold text-navy";
const KEY = "ekosi-teacher-lessons";

/** The demo teacher is Eric, who also writes the comments on the Project feedback page. */
const MY_COURSES = COURSES.filter((c) => c.teacher === "eric");

/** Student work waiting for this teacher. Only the first one has a feedback screen in the demo. */
const QUEUE = [
  { name: "Uwase Mutoni", initials: "UM", work: FEEDBACK.title, when: "Today", href: "/feedback" },
  { name: "Grace Iradukunda", initials: "GI", work: "Cut a 30-second clip on the beat", when: "Yesterday" },
];

type Added = { title: string; course: string; file: string; task: string; question: string };

function readLessons(raw: string | null): Added[] {
  try {
    const list = JSON.parse(raw ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** Teacher studio: upload lessons, set a task and a quiz question, and see work to review. */
export default function Studio() {
  const lessons = readLessons(useStored(KEY));
  const [saved, setSaved] = useState("");

  function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const lesson = { title: text("title"), course: text("course"), file: (data.get("video") as File).name, task: text("task"), question: text("question") };
    writeStored(KEY, JSON.stringify([lesson, ...lessons]));
    setSaved(lesson.title);
    form.reset();
  }

  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-line-strong bg-white">
        <div className="mx-auto flex max-w-[var(--page)] items-center gap-3 px-4 py-3.5 md:px-7">
          <Logo size="sm" />
          <span className="rounded-full bg-green-tint px-3 py-1 text-[14px] font-semibold text-green-dark">Teacher studio</span>
          <span className="ml-auto">
            <Avatar initials="EN" size={40} />
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[var(--page)] px-4 py-6 md:px-7">
        <h1 className="type-h2 text-navy">Muraho, Eric</h1>
        <p className="type-body text-navy-soft">Add a lesson, or help a student with their work.</p>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          <section id="review" className="card p-5" aria-labelledby="review-title">
            <h2 id="review-title" className="flex items-center gap-2.5 text-[19px] font-semibold text-navy">
              <MessageCircle size={22} className="text-green" aria-hidden /> Work to review ({QUEUE.length})
            </h2>
            <ul className="mt-3 flex flex-col gap-3">
              {QUEUE.map((q) => (
                <li key={q.name} className="flex flex-wrap items-center gap-3 rounded-lg border border-line-strong p-3">
                  <Avatar initials={q.initials} size={44} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[16px] font-semibold text-navy">{q.name}</div>
                    <div className="text-[15px] text-ink-muted">
                      {q.work} · {q.when}
                    </div>
                  </div>
                  {q.href ? (
                    <Link href={q.href} className="btn btn-green">
                      Review <ArrowRight size={16} aria-hidden />
                    </Link>
                  ) : (
                    <Soon what="Reviewing this task" className="btn btn-ghost">
                      Review
                    </Soon>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5" aria-labelledby="add-title">
            <h2 id="add-title" className="flex items-center gap-2.5 text-[19px] font-semibold text-navy">
              <Upload size={22} className="text-green" aria-hidden /> Add a lesson
            </h2>
            <form className="mt-3 flex flex-col gap-4" onSubmit={add} onChange={() => setSaved("")}>
              <label className={LABEL}>
                Lesson name
                <input className="input" name="title" required pattern=".*\S.*" />
              </label>
              <label className={LABEL}>
                Course
                <select className="input" name="course">
                  {MY_COURSES.map((c) => (
                    <option key={c.slug}>{c.title}</option>
                  ))}
                </select>
              </label>
              <label className={LABEL}>
                Lesson video
                <input className="input" name="video" type="file" accept="video/*" required />
              </label>
              <label className={LABEL}>
                Task for students
                <textarea className="input" name="task" rows={2} required />
              </label>
              <label className={LABEL}>
                Surprise quiz question (optional)
                <input className="input" name="question" />
              </label>
              <button className="btn btn-yellow">Save lesson</button>
              {saved && (
                <p className="flex items-center gap-2 text-[15px] font-semibold text-green" role="status">
                  <CheckCircle2 size={18} aria-hidden /> Saved “{saved}” in this browser. The video itself is not uploaded in the demo.
                </p>
              )}
            </form>
          </section>
        </div>

        <section className="card mt-5 p-5" aria-labelledby="mine-title">
          <h2 id="mine-title" className="text-[19px] font-semibold text-navy">
            Lessons you added ({lessons.length})
          </h2>
          {lessons.length === 0 ? (
            <p className="mt-2 text-[15px] text-ink-muted">Nothing yet. Your new lessons will show here.</p>
          ) : (
            <ul className="mt-3 flex flex-col divide-y divide-line">
              {lessons.map((l, i) => (
                <li key={i} className="py-3">
                  <div className="text-[16px] font-semibold text-navy">{l.title}</div>
                  <div className="break-words text-[15px] text-ink-muted">
                    {l.course} · {l.file}
                  </div>
                  <div className="text-[15px] text-navy-soft">Task: {l.task}</div>
                  {l.question && <div className="text-[15px] text-navy-soft">Quiz: {l.question}</div>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
