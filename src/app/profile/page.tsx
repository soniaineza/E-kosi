"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LayoutGrid, ExternalLink, Check, Star, MessageSquare, Zap, MessageCircle, Camera, Mail, ArrowRight } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Soon, announce } from "@/components/soon";

/** Copies this profile's address so the learner can send it to clients. */
async function shareProfile() {
  const url = window.location.origin + "/profile";
  try {
    await navigator.clipboard.writeText(url);
    announce("Profile link copied.");
  } catch {
    announce(`Copy this link: ${url}`);
  }
}
import { Photo, Portrait } from "@/components/art";
import { SCENES } from "@/lib/photos";
import { activityGrid, DEMO_CONFIG } from "@/lib/data";

const LEVELS = ["#ebefe6", "#c6e3b8", "#8cc67a", "#3e9b5f", "#155c39"];
const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const CARD = "rounded-2xl border border-line-strong bg-white p-[18px]";
const COVER =
  "radial-gradient(circle 1039px at 80% 110%, #ffe07a 0%, #ffd356 9%, #ffc531 18%, #fcd260 25%, #f9de8f 32%, #f6ebbd 39%, #f3f7ec 46%, #eef4e8 100%)";

export default function Profile() {
  const me = DEMO_CONFIG.learner;
  const [isPublic, setPublic] = useState(true);
  const grid = useMemo(() => activityGrid(), []);

  return (
    <div className="min-h-screen bg-mist">
      <AppNav />
      <div className="mx-auto max-w-[var(--page)] px-4 pt-[18px] md:px-7">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#f2d68a] bg-yellow-soft px-4 py-2.5 text-[15px] text-yellow-ink">
          <span>This is how your profile looks to clients and employers.</span>
          <button onClick={() => setPublic(!isPublic)} className="flex shrink-0 items-center gap-2 font-semibold" role="switch" aria-checked={isPublic}>
            <span className={`relative h-5 w-9 rounded-full transition-colors ${isPublic ? "bg-green" : "bg-line-strong"}`}>
              <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-all ${isPublic ? "left-[18px]" : "left-0.5"}`} />
            </span>
            Public profile
          </button>
        </div>
      </div>
      <main className="mx-auto flex max-w-[var(--page)] flex-col gap-4 px-4 pb-10 pt-4 md:px-7">
        {/* Cover + header */}
        <div className="overflow-hidden rounded-[20px] border border-line-strong bg-white">
          <div className="relative h-[170px] overflow-hidden" style={{ background: COVER }}>
            <Photo id={SCENES.kigali} w={1280} h={170} alt="The hills of Kigali" position="center 60%" />
            <Soon what="Changing the cover photo" className="absolute right-3.5 top-3.5 h-9 rounded-lg bg-white/90 px-3.5 text-[15px] font-medium text-navy transition-colors hover:bg-white">Change cover</Soon>
          </div>
          <div className="flex flex-col gap-4 px-7 pb-[26px] md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-5 md:flex-row md:items-end">
              <div className="relative h-[72px] w-32 shrink-0">
                <Portrait initials={me.initials} className="absolute -top-14 left-0 size-32 rounded-full border-[5px] border-white" />
              </div>
              <div className="pb-1">
                <h1 className="font-display text-[26px] leading-[1.2] text-navy md:text-[28px]">
                  {me.name}
                </h1>
                <div className="pt-1 text-[15px] text-navy-soft">
                  {me.role}, {me.city}
                </div>
                <div className="pt-1.5 text-[15px] text-ink-muted">
                  e-kosi/{me.username}. Learning since {me.since}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/projects" className="inline-flex h-11 items-center gap-2 rounded-full bg-green px-[18px] text-[16px] font-semibold text-white transition-colors hover:bg-green-dark">
                <LayoutGrid size={16} /> My Projects
              </Link>
              <Soon what="Profile editing" className="h-11 rounded-full border border-line-strong bg-white px-[18px] text-[16px] font-medium text-navy transition-colors hover:bg-mist">Edit profile</Soon>
              <button type="button" onClick={shareProfile} className="inline-flex h-11 items-center gap-2 rounded-full bg-yellow px-[18px] text-[16px] font-semibold text-navy transition-colors hover:bg-yellow-hover">
                <ExternalLink size={16} /> Share profile link
              </button>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[300fr_956fr]">
          <aside className="flex min-w-0 flex-col gap-4">
            <div className={CARD}>
              <h2 className="text-[15px] font-semibold text-navy">About</h2>
              <p className="pt-2 text-[16px] leading-[1.6] text-navy-soft">I edit short videos for cafés, shops and events in Kigali. Right now I&apos;m learning colour grading, and I&apos;m looking for small businesses that need social media content every month.</p>
            </div>
            <div className={CARD}>
              <h2 className="text-[15px] font-semibold text-navy">Skills from finished paths</h2>
              <div className="flex flex-wrap gap-2 pt-3">
                {["Canva design", "Excel basics"].map((x) => (
                  <span key={x} className="inline-flex items-center gap-1.5 rounded-full bg-green-tint px-3 py-1.5 text-[15px] font-medium text-green-dark">
                    <Check size={12} /> {x}
                  </span>
                ))}
                <span className="rounded-full bg-mist-deep px-3 py-1.5 text-[15px] text-navy-soft">Video editing, in progress</span>
              </div>
            </div>
            <div className={CARD}>
              <h2 className="text-[15px] font-semibold text-navy">Badges</h2>
              <div className="grid grid-cols-3 gap-2.5 pt-3 text-center">
                {[
                  [Star, "First path finished", "bg-yellow text-navy"],
                  [MessageSquare, "Helpful classmate", "bg-green text-white"],
                  [Zap, "7-day streak", "bg-navy text-yellow"],
                ].map(([I, label, cls]) => {
                  const Icon = I as typeof Star;
                  return (
                    <div key={label as string}>
                      <span className={`mx-auto flex size-14 items-center justify-center rounded-2xl ${cls}`}>
                        <Icon size={26} strokeWidth={1.75} />
                      </span>
                      <div className="pt-1.5 text-[13px] leading-[1.3] text-navy-soft">{label as string}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={CARD}>
              <h2 className="text-[15px] font-semibold text-navy">Contact</h2>
              <div className="flex flex-col gap-2 pt-2.5 text-[16px] text-navy">
                {[
                  [MessageCircle, "WhatsApp"],
                  [Camera, "Instagram"],
                  [Mail, "Email"],
                ].map(([I, l]) => {
                  const Icon = I as typeof Mail;
                  return (
                    <Soon key={l as string} what={`Contact by ${l as string}`} className="flex items-center gap-2.5 text-left hover:text-green">
                      <Icon size={18} className="text-green" /> {l as string}
                    </Soon>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="flex min-w-0 flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["1", "Path finished"],
                ["4", "Projects"],
                ["3", "Teacher approved"],
                ["18", "Lessons done"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-[14px] border border-line-strong bg-white px-4 py-3.5">
                  <div className="font-display text-[24px] leading-[1.2] text-navy">
                    {n}
                  </div>
                  <div className="pt-0.5 text-[14px] text-ink-muted">{l}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-line-strong bg-white px-5 py-[18px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[16px] font-semibold text-navy">172 learning days in the last year</h2>
                <span className="text-[15px] text-ink-muted">Longest streak: 12 days. Current streak: 6 days</span>
              </div>
              <div className="overflow-x-auto pt-3.5 no-scrollbar">
                <div className="flex min-w-[860px] gap-1.5">
                  <div className="grid shrink-0 grid-rows-[16px_repeat(7,12px)] gap-y-[3px] pr-1 text-[10px] leading-[12px] text-ink-muted">
                    <span />
                    <span />
                    <span>Mon</span>
                    <span />
                    <span>Wed</span>
                    <span />
                    <span>Fri</span>
                    <span />
                  </div>
                  <div className="flex-1">
                    <div className="grid h-4 grid-cols-12 text-[10px] text-ink-muted">
                      {MONTHS.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                    <div className="grid auto-cols-[12px] grid-flow-col grid-rows-7 justify-start gap-[3px] pt-[3px]" role="img" aria-label="Learning activity over the last year, one square per day, darker means more lessons that day">
                      {grid.flatMap((w, wi) => w.map((v, di) => <span key={`${wi}-${di}`} title={v ? `${v * 2} activities` : "No activity"} className="size-3 rounded-[3px]" style={{ background: LEVELS[v] }} />))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-[13px] text-ink-muted">
                <span>Counts lessons watched, quizzes taken, projects uploaded and feedback given.</span>
                <span className="flex items-center gap-1">
                  Less {LEVELS.map((c) => <span key={c} className="size-3 rounded-[3px]" style={{ background: c }} />)} More
                </span>
              </div>
            </div>

            <Link href="/projects" className="flex flex-wrap items-center gap-4 rounded-2xl border border-line-strong bg-white p-[18px] transition-colors hover:border-green">
              <div className="grid grid-cols-2 gap-1.5">
                <span className="size-7 rounded-lg bg-navy" />
                <span className="size-7 rounded-lg bg-yellow" />
                <span className="size-7 rounded-lg bg-sage" />
                <span className="size-7 rounded-lg bg-green-pale" />
              </div>
              <div className="flex-1">
                <div className="text-[16px] font-semibold text-navy">My Projects</div>
                <div className="text-[15px] text-ink-muted">4 projects: videos, designs and documents</div>
              </div>
              <span className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-green px-[18px] text-[16px] font-semibold text-white">
                Open My Projects <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
