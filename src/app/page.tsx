"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Camera, PlayCircle, MessageCircle } from "lucide-react";
import { PublicNav } from "@/components/nav";
import { Logo } from "@/components/brand";
import { Media } from "@/components/media";
import { useLang } from "@/lib/i18n";
import { COURSES, CATEGORIES, DEMO_CONFIG, formatRwf, TEACHERS, type Category } from "@/lib/data";

const LAUNCH_PATHS = [
  { cat: "Digital" as Category, title: "Excel & Canva for the office", slug: "excel-and-canva" },
  { cat: "Creative" as Category, title: "Edit your first video", slug: "edit-your-first-video" },
  { cat: "Business" as Category, title: "Sell on WhatsApp & Instagram", slug: "sell-on-whatsapp" },
  { cat: "Trades" as Category, title: "Start a tailoring side business", slug: "tailoring-side-business" },
];

export default function Landing() {
  const { t } = useLang();
  const [filter, setFilter] = useState<"All" | Category>("All");
  const shown = LAUNCH_PATHS.filter((p) => filter === "All" || p.cat === filter);

  return (
    <div className="bg-mist">
      <PublicNav />

      {/* Hero */}
      <section className="relative mx-auto grid max-w-[1440px] gap-10 overflow-hidden px-5 pb-10 pt-10 md:px-[100px] lg:grid-cols-[1fr_520px] lg:pt-16">
        <div className="relative z-10">
          <h1 className="font-hero text-[64px] font-bold uppercase leading-[0.98] tracking-tight text-navy sm:text-[88px] lg:text-[104px]">
            {t("heroLine1")}
            <br />
            <span className="text-green">{t("heroLine2a")}</span> {t("heroLine2b")}
          </h1>
          <p className="mt-6 max-w-[430px] text-[17px] leading-relaxed text-navy-soft">{t("heroSub")}</p>

          <div className="mt-8 grid max-w-[480px] grid-cols-3 gap-3">
            {COURSES.slice(0, 3)
              .sort((a, b) => (a.slug === "excel-and-canva" ? -1 : b.slug === "excel-and-canva" ? 1 : 0))
              .map((c, i) => (
                <Link key={c.slug} href={`/learn/${c.slug}`} className="group overflow-hidden rounded-2xl border-2 border-green transition hover:-translate-y-1">
                  <Media tone={i === 1 ? "yellow" : "sage"} icon={null} className="h-[110px]" hills={false}>
                    <div className="absolute inset-0 flex items-end justify-center">
                      <TeacherFigure initials={TEACHERS[c.teacher].initials} />
                    </div>
                  </Media>
                  <div className="flex items-center justify-between gap-1 bg-navy px-2.5 py-2.5">
                    <span className="truncate text-[11px] font-medium text-white">{c.slug === "excel-and-canva" ? "Excel & Canva" : c.slug === "sell-on-whatsapp" ? "Sell on WhatsApp" : c.title}</span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow text-navy transition group-hover:translate-x-0.5">
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
          <Link href="/explore" className="btn btn-yellow mt-7 px-6 py-3.5">
            {t("exploreAll")}
          </Link>
        </div>

        {/* Hero art: sun over the hills with the learner photo */}
        <div className="relative hidden h-[560px] lg:block">
          <div className="absolute left-1/2 top-[110px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-yellow/25 blur-3xl" />
          <div className="absolute left-[40px] top-[150px] h-[400px] w-[400px] rounded-full bg-gradient-to-b from-[#ffd65e] to-yellow" />
          <div className="absolute left-[140px] top-[170px] h-[310px] w-[210px] overflow-hidden rounded-[22px] border-[6px] border-white bg-white shadow-xl">
            <Media tone="green" icon={null} className="h-full">
              <LearnerArt />
            </Media>
          </div>
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 520 130" aria-hidden>
            <path d="M0 90 C60 40 120 40 170 80 C220 35 290 35 340 80 C390 40 460 40 520 75 V130 H0Z" fill="#1E7A4C" />
            <path d="M0 115 C90 90 180 92 260 112 C340 92 430 92 520 108 V130 H0Z" fill="#155C39" />
          </svg>
          <div className="absolute right-0 top-[40px] space-y-5 border-l-2 border-navy/20 pl-3">
            {[
              ["Up to 4K", "video quality"],
              ["10+ lessons", "per course"],
              ["Offline", "download & watch"],
            ].map(([a, b]) => (
              <div key={a}>
                <div className="font-display text-[15px] uppercase text-navy">{a}</div>
                <div className="text-[11px] text-ink-muted">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Launch facts */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-5 py-14 md:px-[100px] lg:grid-cols-4">
        {[
          ["4", "subject areas", "at launch"],
          ["4", "learning paths", "at launch"],
          ["2", "languages:", "Kinyarwanda & English"],
          ["1", "monthly price", "for every course"],
        ].map(([n, a, b]) => (
          <div key={a} className="flex items-center gap-3">
            <span className="font-display text-[40px] leading-none text-navy">{n}</span>
            <span className="text-[13px] leading-tight text-ink-muted">
              {a}
              <br />
              {b}
            </span>
          </div>
        ))}
      </section>

      {/* Feedback showcase */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-16 md:px-[100px] lg:grid-cols-2">
        <div>
          <h2 className="font-hero text-[44px] font-bold uppercase leading-[1.02] text-navy md:text-[56px]">
            <span className="text-green">Real feedback</span>
            <br />
            on your work
          </h2>
          <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-navy-soft">
            Finish a lesson, upload what you made, and your teacher and classmates comment on the exact moment, spot or line that needs work. No guessing what &quot;make it better&quot; means.
          </p>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-navy-soft">Every project you finish lands on your public portfolio, a link you can send to any client or employer.</p>
          <Link href="/feedback" className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-semibold text-green hover:underline">
            See how feedback works <ArrowRight size={15} />
          </Link>
        </div>
        <div className="relative mx-auto h-[360px] w-full max-w-[520px]">
          <div className="absolute left-0 top-10 w-[62%] -rotate-3 rounded-2xl bg-white p-3 shadow-xl">
            <Media tone="yellow" icon={null} className="h-[160px] rounded-xl">
              <span className="pin-pulse absolute left-[60%] top-[28%] flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-yellow text-[12px] font-bold text-navy shadow">1</span>
            </Media>
            <div className="mt-3 h-1.5 rounded-full bg-sage">
              <div className="relative h-full w-[42%] rounded-full bg-green-soft">
                <span className="absolute -top-1.5 right-0 h-4 w-1 rounded bg-green" />
              </div>
            </div>
            <div className="mt-3 font-display text-[12px] uppercase text-navy">Edit your first video</div>
            <div className="text-[11px] text-ink-muted">Task 3 · Cut on the beat</div>
          </div>
          <div className="absolute right-0 top-20 w-[50%] rotate-2 rounded-2xl bg-white p-4 shadow-2xl">
            <div className="text-[10px] font-semibold text-green">0:14 · frame 337</div>
            <p className="mt-1 text-[13px] leading-snug text-navy">Cut 4 frames earlier so the drop lands on the clap.</p>
            <div className="my-3 h-px bg-line" />
            <div className="text-[10px] font-semibold text-green">0:22 · frame 529</div>
            <p className="mt-1 text-[13px] leading-snug text-navy">Skin tones lean green here. Pull the tint toward magenta.</p>
            <div className="mt-3 text-[11px] text-ink-muted">Your teacher</div>
          </div>
        </div>
      </section>

      {/* Paths */}
      <section id="paths" className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-16 text-center md:px-[100px]">
        <h2 className="font-display text-[30px] uppercase text-green md:text-[44px]">Pick a goal, follow the path</h2>
        <p className="mx-auto mt-3 max-w-[520px] text-[15px] text-navy-soft">Each path mixes short lessons from different teachers and ends with something you can earn from.</p>
        <div className="mt-10 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p) => (
            <Link key={p.slug} href={`/learn/${p.slug}`} className="pop-in group rounded-2xl border border-line bg-white p-3 transition hover:border-green hover:shadow-md">
              <Media tone={p.cat === "Creative" ? "yellow" : p.cat === "Digital" ? "green" : p.cat === "Business" ? "navy" : "sage"} icon={p.slug as never} className="h-[140px] rounded-xl" />
              <div className="eyebrow mt-3">{p.cat}</div>
              <div className="mt-1 font-display text-[13px] text-navy">{p.title}</div>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`min-w-[96px] rounded-lg border px-5 py-2.5 text-[13px] font-medium transition ${filter === c ? "border-yellow bg-yellow font-semibold text-navy" : "border-line-strong bg-white text-navy-soft hover:border-green"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-10 md:px-[100px]">
        <div className="rounded-3xl border border-line bg-gradient-to-b from-white to-[#eef4e8] px-6 py-14 text-center">
          <h2 className="font-display text-[28px] uppercase text-green md:text-[36px]">One price. Every course.</h2>
          <p className="mt-3 text-[15px] text-navy-soft">
            {formatRwf(DEMO_CONFIG.priceRwf)} a month. Cancel anytime.
          </p>
          <p className="mt-1 text-[12px] text-ink-muted">Pay with MTN MoMo, Airtel Money or card.</p>
          <Link href="/signup" className="btn btn-yellow mt-7 px-7 py-3.5">
            {t("start")}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-5 py-10 md:flex-row md:justify-between md:px-[100px]">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-2 text-[12px] text-ink-muted">Iga. Kora. Tera imbere. · A 10 Bitz project, Kigali</p>
          </div>
          <div className="flex gap-3">
            {[Camera, PlayCircle, MessageCircle].map((I, i) => (
              <span key={i} className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white">
                <I size={17} />
              </span>
            ))}
          </div>
          <div className="flex gap-6 text-[12px] text-navy-soft md:flex-col md:gap-1 md:text-right">
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Simple flat illustration of a teacher, used until real photos arrive. */
function TeacherFigure({ initials }: { initials: string }) {
  return (
    <svg width="78" height="92" viewBox="0 0 78 92" aria-label={`Teacher ${initials}`}>
      <circle cx="39" cy="30" r="17" fill="#5a3e2b" />
      <path d="M8 92 C8 62 70 62 70 92Z" fill="#13233A" />
      <path d="M30 60 L39 72 L48 60Z" fill="#fff" />
    </svg>
  );
}

/** Flat illustration of a learner with a laptop, standing in for the hero photo. */
function LearnerArt() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 300" preserveAspectRatio="xMidYMax slice" aria-label="A young Rwandan learner with a laptop">
      <circle cx="100" cy="96" r="34" fill="#5a3e2b" />
      <path d="M66 86 C66 58 134 58 134 86 C126 70 74 70 66 86Z" fill="#1a1a1a" />
      <path d="M30 300 C30 180 170 180 170 300Z" fill="#FFC531" />
      <rect x="44" y="210" width="112" height="70" rx="6" fill="#13233A" />
      <rect x="52" y="218" width="96" height="54" rx="3" fill="#2a4365" />
      <path d="M90 236 L108 245 L90 254Z" fill="#FFC531" />
      <rect x="34" y="280" width="132" height="8" rx="4" fill="#0b1712" />
    </svg>
  );
}
