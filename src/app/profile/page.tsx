"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LayoutGrid, ExternalLink, Check, Star, MessageSquare, Zap, MessageCircle, Camera, Mail, ArrowRight } from "lucide-react";
import { AppNav } from "@/components/nav";
import { activityGrid, DEMO_CONFIG } from "@/lib/data";

const LEVELS = ["#ebefe6", "#c6e3b8", "#8cc67a", "#3e9b5f", "#155c39"];
const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

export default function Profile() {
  const me = DEMO_CONFIG.learner;
  const [isPublic, setPublic] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const grid = useMemo(() => activityGrid(), []);
  const days = grid.flat().filter(Boolean).length;

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav />
      <main className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 lg:px-20">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-yellow/60 bg-yellow-soft px-4 py-3 text-[13px]">
          <span>{isPublic ? "This is how your profile looks to clients and employers." : "Your profile is private. Only you can see it."}</span>
          <button onClick={() => setPublic(!isPublic)} className="flex items-center gap-2 font-semibold" aria-pressed={isPublic}>
            <span className={`relative h-5 w-9 rounded-full transition ${isPublic ? "bg-green" : "bg-line-strong"}`}>
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${isPublic ? "left-[18px]" : "left-0.5"}`} />
            </span>
            {isPublic ? "Public profile" : "Private"}
          </button>
        </div>

        {/* Cover + header */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="relative h-[170px] bg-gradient-to-r from-[#eef4e8] via-[#fff1c4] to-yellow md:h-[210px]">
            <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ height: "60%" }} aria-hidden>
              <path d="M0 70 C200 20 400 20 600 60 C800 20 1000 30 1200 60 V120 H0Z" fill="#3e9b5f" />
              <path d="M0 90 C250 60 500 60 700 85 C900 60 1050 62 1200 80 V120 H0Z" fill="#1E7A4C" />
              <path d="M0 108 C300 92 600 92 900 104 C1000 98 1100 98 1200 102 V120 H0Z" fill="#155C39" />
            </svg>
            <button onClick={() => flash("Cover picker opens here (demo)")} className="btn btn-ghost absolute right-4 top-4 py-2 text-[12px]">
              Change cover
            </button>
          </div>
          <div className="relative flex flex-col gap-4 px-6 pb-6 md:flex-row md:items-end md:px-8">
            <div className="-mt-16 flex h-[132px] w-[132px] shrink-0 items-center justify-center rounded-full border-[6px] border-white bg-green-tint font-display text-[36px] text-green">{me.initials}</div>
            <div className="flex-1">
              <h1 className="font-display text-[26px] text-navy">{me.name}</h1>
              <div className="text-[14px] text-navy-soft">
                {me.role} · {me.city}
              </div>
              <div className="mt-1 text-[12px] text-ink-muted">
                e-kosi.rw/{me.username} · Learning since {me.since}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/projects" className="btn btn-green">
                <LayoutGrid size={15} /> My Projects
              </Link>
              <button onClick={() => flash("Edit profile is next on the design list")} className="btn btn-ghost">
                Edit profile
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(`https://e-kosi.rw/${me.username}`).catch(() => {});
                  flash("Profile link copied");
                }}
                className="btn btn-yellow"
              >
                <ExternalLink size={15} /> Share profile link
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-4">
            <div className="card p-5">
              <h2 className="text-[14px] font-semibold">About</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-navy-soft">I edit short videos for cafés, shops and events in Kigali. Learning colour grading next. Open to freelance work and a junior editor role.</p>
            </div>
            <div className="card p-5">
              <h2 className="text-[14px] font-semibold">Skills from finished paths</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="chip">
                  <Check size={12} /> Canva design
                </span>
                <span className="chip">
                  <Check size={12} /> Excel basics
                </span>
                <span className="chip bg-sage text-navy-soft">Video editing · in progress</span>
              </div>
            </div>
            <div className="card p-5">
              <h2 className="text-[14px] font-semibold">Badges</h2>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] text-navy-soft">
                {[
                  [Star, "First path finished", "bg-yellow text-navy"],
                  [MessageSquare, "Helpful classmate", "bg-green text-white"],
                  [Zap, "7-day streak", "bg-navy text-yellow"],
                ].map(([I, label, cls]) => {
                  const Icon = I as typeof Star;
                  return (
                    <div key={label as string}>
                      <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${cls}`}>
                        <Icon size={20} />
                      </span>
                      <div className="mt-1.5 leading-tight">{label as string}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="card p-5">
              <h2 className="text-[14px] font-semibold">Contact</h2>
              <div className="mt-3 space-y-2.5 text-[13px]">
                {[
                  [MessageCircle, "WhatsApp"],
                  [Camera, "Instagram"],
                  [Mail, "Email"],
                ].map(([I, l]) => {
                  const Icon = I as typeof Mail;
                  return (
                    <div key={l as string} className="flex items-center gap-2.5">
                      <Icon size={15} className="text-green" /> {l as string}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ["1", "Path finished"],
                ["4", "Projects"],
                ["3", "Teacher approved"],
                ["18", "Lessons done"],
              ].map(([n, l]) => (
                <div key={l} className="card p-4">
                  <div className="font-display text-[22px] text-navy">{n}</div>
                  <div className="mt-1 text-[11px] text-ink-muted">{l}</div>
                </div>
              ))}
            </div>

            <div className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[15px] font-semibold">{days} learning days in the last year</h2>
                <span className="text-[12px] text-ink-muted">Longest streak: 12 days · Current streak: 6 days</span>
              </div>
              <div className="mt-4 overflow-x-auto no-scrollbar">
                <div className="w-max">
                  <div className="ml-8 flex text-[10px] text-ink-muted">
                    {MONTHS.map((m) => (
                      <span key={m} style={{ width: (52 / 12) * 15 }}>
                        {m}
                      </span>
                    ))}
                  </div>
                  <div className="mt-1 flex gap-[3px]">
                    <div className="mr-1 flex w-7 flex-col justify-between py-[2px] text-[9px] text-ink-muted">
                      <span />
                      <span>Mon</span>
                      <span />
                      <span>Wed</span>
                      <span />
                      <span>Fri</span>
                      <span />
                    </div>
                    {grid.map((w, wi) => (
                      <div key={wi} className="flex flex-col gap-[3px]">
                        {w.map((v, di) => (
                          <span key={di} title={v ? `${v * 2} activities` : "No activity"} className="h-3 w-3 rounded-[3px]" style={{ background: LEVELS[v] }} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
                <span>Counts lessons watched, quizzes taken, projects uploaded and feedback given.</span>
                <span className="flex items-center gap-1">
                  Less {LEVELS.map((c) => <span key={c} className="h-3 w-3 rounded-[3px]" style={{ background: c }} />)} More
                </span>
              </div>
            </div>

            <Link href="/projects" className="card flex flex-wrap items-center gap-4 p-5 transition hover:shadow-md">
              <div className="grid grid-cols-2 gap-1">
                <span className="h-6 w-6 rounded-md bg-navy" />
                <span className="h-6 w-6 rounded-md bg-yellow" />
                <span className="h-6 w-6 rounded-md bg-sage" />
                <span className="h-6 w-6 rounded-md bg-green-pale" />
              </div>
              <div className="flex-1">
                <div className="text-[16px] font-semibold">My Projects</div>
                <div className="text-[12px] text-ink-muted">4 projects · videos, designs and documents</div>
              </div>
              <span className="btn btn-green">
                Open My Projects <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </main>
      {toast && <div className="pop-in fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-[13px] text-white shadow-xl">{toast}</div>}
    </div>
  );
}
