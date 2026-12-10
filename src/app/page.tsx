"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, MessageCircle, MousePointerClick, PlayCircle } from "lucide-react";
import { PublicNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import { CourseArt, Photo, Scene } from "@/components/art";
import { CourseCard } from "@/components/course-card";
import { COURSE_PHOTOS, SCENES } from "@/lib/photos";
import { t } from "@/lib/i18n";
import { CATEGORIES, COURSES, DEMO_CONFIG, FEEDBACK, PATHS, TEACHERS, courseBySlug, frameToTime, type Category } from "@/lib/data";

// Counted from the demo data, so the hero always matches what the site shows.
const HERO_GLOW = "radial-gradient(ellipse 1138px 1138px at 72% 62%, #ffe9a8 0%, #f3f7ec 30%, #f6f8f2 58%)";
const STEPS = [
  [MousePointerClick, "Pick", "Choose a course you like."],
  [PlayCircle, "Watch", "Learn with short videos."],
  [MessageCircle, "Make", "Share your work and get help."],
] as const;
const NUMBERS = [
  [String(COURSES.length), "courses"],
  [String(Object.keys(TEACHERS).length), "approved teachers"],
  [String(PATHS.length), "learning paths"],
  ["2", "languages"],
];

// The landing preview shows the same task and comments as the Project feedback page.
const PREVIEW = FEEDBACK.comments.slice(0, 2);
const PREVIEW_COURSE = courseBySlug("edit-your-first-video")!;

export default function Landing() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const shown = COURSES.filter((c) => filter === "All" || c.category === filter);

  return (
    <div className="bg-mist">
      <PublicNav />

      {/* Hero: your sun glow, with one large photo */}
      <section style={{ background: HERO_GLOW }}>
        <div className="container-page grid items-center gap-8 py-8 md:py-10 lg:grid-cols-[1fr_minmax(0,46%)]">
          <div>
          <h1 className="type-h1 text-navy">
            Learn it.
            <br />
            <span className="text-green">Earn</span> from it.
          </h1>
          <p className="type-lead mt-4 max-w-[440px] text-navy-soft">Video lessons from Rwanda&apos;s best teachers. One monthly price. Real feedback on every project you make.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/signup" className="btn btn-yellow h-12 px-7">
              {t("start")}
            </Link>
            <Link href="/explore" className="btn h-12 border border-line-strong bg-white px-6 text-navy hover:border-green">
              {t("exploreAll")} <ArrowRight size={16} />
            </Link>
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-ink-muted" aria-label="e-kosi in numbers">
            {NUMBERS.map(([n, label]) => (
              <div key={label} className="flex items-baseline gap-1.5">
                <dt className="sr-only">{label}</dt>
                <dd className="text-[18px] font-bold text-navy">{n}</dd>
                <span aria-hidden>{label}</span>
              </div>
            ))}
          </dl>
          </div>
          <div className="relative hidden h-[360px] min-[1400px]:h-[440px] overflow-hidden rounded-2xl border-[3px] border-yellow bg-sage lg:block">
            <Photo id={SCENES.hero} w={600} alt="A young woman learning on her phone" position="center 22%" />
          </div>
        </div>
      </section>

      {/* How it works: three steps, readable at a glance */}
      <section className="border-y border-line-strong bg-white" aria-label="How it works">
        <ol className="container-page grid gap-5 py-6 md:grid-cols-3">
          {STEPS.map(([Icon, title, text], i) => (
            <li key={title} className="flex items-center gap-4">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-yellow text-navy">
                <Icon size={30} aria-hidden />
              </span>
              <div>
                <h2 className="text-[19px] font-semibold text-navy">
                  {i + 1}. {title}
                </h2>
                <p className="text-[16px] text-navy-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Categories and courses */}
      <section id="paths" className="container-page section-y scroll-mt-20">
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-[22px] font-semibold text-navy">Pick a goal, follow the path</h2>
            <p className="mt-1 text-[16px] leading-[1.55] text-ink-muted">Short lessons that end with something you can earn from.</p>
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter courses by area">
            {(["All", ...CATEGORIES] as const).map((c) => {
              const first = COURSES.find((x) => c === "All" || x.category === c)!;
              return (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={`flex h-14 shrink-0 items-center gap-2.5 rounded-full pl-1.5 pr-5 text-[16px] font-semibold transition-colors ${filter === c ? "bg-navy text-white" : "border border-line-strong bg-white text-navy hover:border-green"}`}
                >
                  <CourseArt category={first.category} photo={COURSE_PHOTOS[first.slug]} compact className="size-11 shrink-0 rounded-full" />
                  {c}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <CourseCard key={c.slug} c={c} />
          ))}
        </div>
      </section>

      {/* Feedback showcase */}
      <div className="bg-white">
        <section className="container-page section-y grid items-center gap-8 overflow-hidden lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="type-h2 text-navy">
              <span className="text-green">Real feedback</span> on your work
            </h2>
            <p className="type-body mt-3 max-w-[560px] text-navy-soft">
              Finish a lesson, upload what you made, and your teacher and classmates comment on the exact moment, spot or line that needs work. No guessing what &quot;make it better&quot; means.
            </p>
            <p className="type-body mt-2.5 max-w-[560px] text-navy-soft">Every project you finish lands on your public portfolio, a link you can send to any client or employer.</p>
            <Link href="/feedback" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-green underline-offset-4 hover:underline">
              See how feedback works <ArrowRight size={16} />
            </Link>
          </div>

          {/* Frame-pinned comments: numbered pins on the frame match the numbered notes and the timeline marks. */}
          <div className="feedback-art flex min-w-0 justify-center py-3">
            <div className="relative w-[262px] -rotate-6 rounded-2xl bg-[#f4f7f1] p-3" style={{ filter: "drop-shadow(0 24px 24px rgba(19,35,58,0.15))" }}>
              <Scene variant="cafe" className="h-[150px] rounded-[10px]">
                {PREVIEW.map((c) => (
                  <span key={c.id} className="absolute flex size-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-yellow text-[13px] font-bold text-navy shadow" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
                    {c.id}
                  </span>
                ))}
              </Scene>
              <div className="relative mt-2.5 h-1.5 rounded-[3px] bg-[#d5ded0]">
                {PREVIEW.map((c) => (
                  <span key={c.id} className="absolute top-[-4px] h-3.5 w-1 rounded-[2px] bg-green" style={{ left: `${(c.frame / FEEDBACK.totalFrames) * 100}%` }} />
                ))}
              </div>
              <div className="pt-2.5 text-[15px] font-bold text-navy">{PREVIEW_COURSE.title}</div>
              <div className="pt-0.5 text-[13px] text-navy-soft">{FEEDBACK.title}</div>
            </div>
            <div className="relative -ml-7 mt-5 w-[268px] rotate-[5deg] rounded-2xl bg-[#f4f7f1] p-3.5" style={{ filter: "drop-shadow(0 24px 24px rgba(19,35,58,0.15))" }}>
              {PREVIEW.map((c, i) => (
                <div key={c.id} className={i ? "mt-3 border-t border-[#d5ded0] pt-3" : ""}>
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 items-center justify-center rounded-full bg-yellow text-[10px] font-bold text-navy">{c.id}</span>
                    <span className="rounded bg-green-tint px-1.5 py-0.5 text-[13px] font-semibold tabular-nums text-green-dark">
                      {frameToTime(c.frame)} · frame {c.frame}
                    </span>
                  </div>
                  <p className="pt-1.5 text-[15px] leading-[1.5] text-navy">{c.text}</p>
                </div>
              ))}
              <div className="pt-3 text-[13px] text-navy-soft">
                {PREVIEW[0].author}, {PREVIEW[0].role.toLowerCase()}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-t border-line-strong bg-green-wash">
        <div className="container-page flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="type-h2 text-green">One price. Every course.</h2>
            <p className="type-lead mt-1.5 text-navy">
              <span className="font-bold">{DEMO_CONFIG.price} RWF</span> a month. Cancel anytime.
            </p>
            <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {["Every course for one monthly price", "Download lessons to watch offline", "A portfolio you can send to clients"].map((x) => (
                <li key={x} className="flex items-center gap-2 text-[16px] text-navy-soft">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-white">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/signup" className="btn btn-yellow h-12 shrink-0 self-start px-8 md:self-center">
            {t("start")}
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
