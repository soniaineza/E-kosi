"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Camera, Check, PlayCircle, MessageCircle } from "lucide-react";
import { PublicNav } from "@/components/nav";
import { Soon } from "@/components/soon";
import { Photo, Portrait, Scene } from "@/components/art";
import { CourseCard } from "@/components/course-card";
import { SCENES } from "@/lib/photos";
import { t } from "@/lib/i18n";
import { CATEGORIES, COURSES, DEMO_CONFIG, FEEDBACK, PATHS, TEACHERS, courseBySlug, frameToTime, type Category } from "@/lib/data";

const LAUNCH_PATHS = [
  { cat: "Digital" as Category, title: "Excel & Canva for the office", slug: "excel-and-canva" },
  { cat: "Creative" as Category, title: "Edit your first video", slug: "edit-your-first-video" },
  { cat: "Business" as Category, title: "Sell on WhatsApp & Instagram", slug: "sell-on-whatsapp" },
  { cat: "Trades" as Category, title: "Start a tailoring side business", slug: "tailoring-side-business" },
];

const HERO_CARDS = [
  { label: "Excel & Canva", slug: "excel-and-canva" },
  { label: "Edit your first video", slug: "edit-your-first-video" },
  { label: "Sell on WhatsApp", slug: "sell-on-whatsapp" },
];

// Background washes, taken from the Figma frame.
const HERO_GLOW = "radial-gradient(ellipse 1138px 1138px at 72% 62%, #ffe9a8 0%, #f3f7ec 30%, #f6f8f2 58%)";
const FEEDBACK_GLOW = "radial-gradient(ellipse 1328px 431px at 70% 60%, #e3f0dc 0%, #f6f8f2 60%)";
// Counted from the demo data, so the strip always matches what the site shows.
const NUMBERS = [
  [String(COURSES.length), "courses", "at launch"],
  [String(Object.keys(TEACHERS).length), "approved", "teachers"],
  [String(PATHS.length), "learning paths", "to start with"],
  ["2", "languages:", "Kinyarwanda, English"],
];

// The landing preview shows the same task and comments as the Project feedback page.
const PREVIEW = FEEDBACK.comments.slice(0, 2);
const PREVIEW_COURSE = courseBySlug("edit-your-first-video")!;

const SUN = "radial-gradient(circle 372px at 168px 147px, #ffe07a 0%, #ffd356 30%, #ffc531 60%, #c9901a 100%)";

export default function Landing() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const shown = LAUNCH_PATHS.filter((p) => filter === "All" || p.cat === filter);

  return (
    <div className="bg-mist">
      <div style={{ background: HERO_GLOW }}>
        <PublicNav />

        {/* Hero */}
        <section className="container-page grid items-end gap-8 overflow-hidden pt-8 lg:grid-cols-[1fr_550px] lg:pt-10">
          <div className="pb-10">
            <h1 className="type-h1 text-navy">
              Learn it.
              <br />
              <span className="text-green">Earn</span> from it.
            </h1>
            <p className="type-lead mt-4 max-w-[470px] text-navy-soft">Video lessons from Rwanda&apos;s best teachers. One monthly price. Real feedback on every project you make.</p>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:gap-3">
              {HERO_CARDS.map((c) => (
                <Link key={c.slug} href={`/learn/${c.slug}`} className="group flex h-[168px] flex-col overflow-hidden rounded-[16px] border-2 border-green bg-navy transition-transform hover:-translate-y-0.5 sm:w-[150px]">
                  <Portrait initials={TEACHERS[courseBySlug(c.slug)!.teacher].initials} className="h-[114px] shrink-0" />
                  <div className="flex flex-1 items-center justify-between gap-1.5 px-2.5 sm:gap-2 sm:px-3">
                    <span className="text-[11px] font-semibold leading-[1.3] text-white sm:text-[12px]">{c.label}</span>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-yellow text-navy transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/explore" className="mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-yellow px-6 text-[15px] font-semibold text-navy transition-colors hover:bg-[#ffd257]">
              {t("exploreAll")} <ArrowRight size={16} />
            </Link>
          </div>

          {/* Hero art: the sun rising over the hills, with the photo card */}
          <div className="relative hidden h-[480px] overflow-hidden lg:block">
            <div className="absolute left-[65px] top-[10px] size-[420px] rounded-full" style={{ background: SUN }} />
            <div className="absolute left-[160px] top-[40px] h-[330px] w-[230px] overflow-hidden rounded-[28px] border-[3px] border-yellow bg-white">
              <Photo id={SCENES.hero} w={230} h={330} alt="A young woman learning on her phone" position="center 30%" />
            </div>
            <svg className="absolute left-0 top-[300px]" width="550" height="190" viewBox="0 0 550 190" aria-hidden>
              <path d="M0 78 C55 22 125 18 185 66 C240 20 315 18 372 64 C425 24 495 24 550 66 V190 H0Z" fill="#1E7A4C" />
              <path d="M0 132 C95 104 190 104 280 126 C370 104 465 104 550 122 V190 H0Z" fill="#155C39" />
            </svg>
            <div className="absolute left-[420px] top-2 flex w-[130px] flex-col gap-4 whitespace-nowrap border-l border-[#c9d3c2] pl-3.5">
              <div>
                <div className="text-[15px] font-bold text-navy">Up to 4K</div>
                <div className="pt-0.5 text-[11px] text-ink-muted">video quality</div>
              </div>
              <div className="text-[15px] font-bold text-navy">10+ lessons</div>
              <div>
                <div className="text-[15px] font-bold text-navy">Offline</div>
                <div className="pt-0.5 text-[11px] text-ink-muted">download &amp; watch</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Numbers */}
      <section className="container-page pt-6 md:pt-8" aria-label="e-kosi in numbers">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line-strong bg-white lg:grid-cols-4">
          {NUMBERS.map(([n, a, b], i) => (
            <div key={a} className={`flex items-center gap-3 px-5 py-4 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <span className="font-display text-[30px] leading-none text-green sm:text-[34px]">{n}</span>
              <span className="text-[13px] leading-[1.3] text-ink-muted">
                {a}
                <br />
                {b}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Feedback showcase */}
      <div style={{ background: FEEDBACK_GLOW }}>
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
                  <span key={c.id} className="absolute flex size-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-yellow text-[11px] font-bold text-navy shadow" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
                    {c.id}
                  </span>
                ))}
              </Scene>
              <div className="relative mt-2.5 h-1.5 rounded-[3px] bg-[#d5ded0]">
                {PREVIEW.map((c) => (
                  <span key={c.id} className="absolute top-[-4px] h-3.5 w-1 rounded-[2px] bg-green" style={{ left: `${(c.frame / FEEDBACK.totalFrames) * 100}%` }} />
                ))}
              </div>
              <div className="pt-2.5 text-[13px] font-bold text-navy">{PREVIEW_COURSE.title}</div>
              <div className="pt-0.5 text-[11px] text-navy-soft">{FEEDBACK.title}</div>
            </div>
            <div className="relative -ml-7 mt-5 w-[268px] rotate-[5deg] rounded-2xl bg-[#f4f7f1] p-3.5" style={{ filter: "drop-shadow(0 24px 24px rgba(19,35,58,0.15))" }}>
              {PREVIEW.map((c, i) => (
                <div key={c.id} className={i ? "mt-3 border-t border-[#d5ded0] pt-3" : ""}>
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 items-center justify-center rounded-full bg-yellow text-[10px] font-bold text-navy">{c.id}</span>
                    <span className="rounded bg-green-tint px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-green-dark">
                      {frameToTime(c.frame)} · frame {c.frame}
                    </span>
                  </div>
                  <p className="pt-1.5 text-[13px] leading-[1.5] text-navy">{c.text}</p>
                </div>
              ))}
              <div className="pt-3 text-[11px] text-navy-soft">
                {PREVIEW[0].author}, {PREVIEW[0].role.toLowerCase()}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Paths */}
      <section id="paths" className="container-page section-y scroll-mt-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="type-h2 text-navy">
              Pick a goal, <span className="text-green">follow the path</span>
            </h2>
            <p className="type-body mt-2 max-w-[560px] text-navy-soft">Each path mixes short lessons from different teachers and ends with something you can earn from.</p>
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter paths by area">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`h-9 shrink-0 rounded-full border px-4 text-[14px] transition-colors ${filter === c ? "border-yellow bg-yellow font-semibold text-navy" : "border-line-strong bg-white text-navy hover:border-green"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {/* Phones: one swipeable row. Tablets and up: a grid. */}
        <div className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {shown.map((p) => (
            <div key={p.slug} className="w-[80%] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <CourseCard c={courseBySlug(p.slug)!} title={p.title} />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-page scroll-mt-20 pb-10 md:pb-14">
        <div className="flex flex-col gap-6 rounded-2xl border border-line-strong bg-gradient-to-br from-white to-[#eef4e8] px-6 py-7 md:flex-row md:items-center md:justify-between md:px-10 md:py-8">
          <div>
            <h2 className="type-h2 text-green">One price. Every course.</h2>
            <p className="type-lead mt-1.5 text-navy">
              <span className="font-bold">{DEMO_CONFIG.price} RWF</span> a month. Cancel anytime.
            </p>
            <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {["Every course for one monthly price", "Download lessons to watch offline", "A portfolio you can send to clients"].map((x) => (
                <li key={x} className="flex items-center gap-2 text-[14px] text-navy-soft">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-white">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/signup" className="inline-flex h-12 shrink-0 items-center justify-center self-start rounded-lg bg-yellow px-8 text-[15px] font-semibold text-navy transition-colors hover:bg-[#ffd257] md:self-center">
            {t("start")}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line-strong">
        <div className="container-page flex flex-col items-center gap-6 py-6 md:flex-row md:justify-between">
          <div className="text-center md:w-[272px] md:text-left">
            <Link href="/" className="text-[24px] font-bold tracking-[-0.02em] text-green">
              e-kosi
            </Link>
            <p className="pt-1 text-[12px] text-ink-muted">Iga. Kora. Tera imbere. A 10 Bitz project, Kigali</p>
          </div>
          <div className="flex gap-3">
            {[
              [Camera, "Instagram"],
              [PlayCircle, "YouTube"],
              [MessageCircle, "WhatsApp"],
            ].map(([I, name]) => {
              const Icon = I as typeof Camera;
              return (
                <Soon key={name as string} what={`e-kosi on ${name as string}`} ariaLabel={name as string} className="flex size-11 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-green">
                  <Icon size={20} />
                </Soon>
              );
            })}
          </div>
          <div className="flex gap-6 text-[12px] text-navy-soft md:w-[272px] md:flex-col md:items-end md:gap-1.5">
            <Soon what="Terms &amp; Conditions" className="text-left hover:text-navy md:text-right">Terms &amp; Conditions</Soon>
            <Soon what="The privacy policy" className="text-left hover:text-navy md:text-right">Privacy</Soon>
          </div>
        </div>
      </footer>
    </div>
  );
}
