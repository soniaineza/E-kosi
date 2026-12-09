"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Camera, PlayCircle, MessageCircle } from "lucide-react";
import { PublicNav } from "@/components/nav";
import { Soon } from "@/components/soon";
import { CourseArt, Photo, Portrait, Scene } from "@/components/art";
import { COURSE_PHOTOS, SCENES } from "@/lib/photos";
import { t } from "@/lib/i18n";
import { CATEGORIES, DEMO_CONFIG, TEACHERS, courseBySlug, type Category } from "@/lib/data";

const CAT_TONE = { Digital: "navy", Creative: "yellow", Business: "green", Trades: "sage" } as const;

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
const SUN = "radial-gradient(circle 372px at 168px 147px, #ffe07a 0%, #ffd356 30%, #ffc531 60%, #c9901a 100%)";

export default function Landing() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const shown = LAUNCH_PATHS.filter((p) => filter === "All" || p.cat === filter);

  return (
    <div className="bg-mist">
      <div style={{ background: HERO_GLOW }}>
        <PublicNav />

        {/* Hero */}
        <section className="mx-auto grid max-w-[1304px] items-end gap-10 overflow-hidden px-5 pt-12 md:px-8 lg:grid-cols-[650fr_550fr] lg:pt-[72px]">
          <div className="pb-16">
            <h1 className="font-hero text-[60px] text-navy sm:text-[88px]">
              Learn it.
              <br />
              <span className="text-green">Earn</span> from it.
            </h1>
            <p className="mt-5 max-w-[470px] text-[17px] leading-[1.6] text-navy-soft">Video lessons from Rwanda&apos;s best teachers. One monthly price. Real feedback on every project you make.</p>

            <div className="mt-8 grid grid-cols-3 gap-2 sm:flex sm:gap-4">
              {HERO_CARDS.map((c) => (
                <Link key={c.slug} href={`/learn/${c.slug}`} className="group flex h-[175px] flex-col overflow-hidden rounded-[18px] border-2 border-green bg-navy sm:w-[154px]">
                  <Portrait initials={TEACHERS[courseBySlug(c.slug)!.teacher].initials} className="h-[120px] shrink-0" />
                  <div className="flex flex-1 items-center justify-between gap-1.5 px-2.5 sm:gap-2 sm:px-3">
                    <span className="text-[11px] font-semibold leading-[1.3] text-white sm:text-[12px]">{c.label}</span>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-yellow text-navy transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/explore" className="mt-8 inline-flex h-[53px] items-center rounded-lg bg-yellow px-6 text-[16px] font-semibold text-navy transition-colors hover:bg-[#ffd257]">
              {t("exploreAll")}
            </Link>
          </div>

          {/* Hero art: the sun rising over the hills, with the photo card */}
          <div className="relative hidden h-[520px] lg:block">
            <div className="absolute left-[65px] top-10 size-[420px] rounded-full" style={{ background: SUN }} />
            <div className="absolute left-[160px] top-[70px] h-[330px] w-[230px] overflow-hidden rounded-[28px] border-[3px] border-yellow bg-white">
              <Photo id={SCENES.hero} w={230} h={330} alt="A young woman learning on her phone" position="center 30%" />
            </div>
            <svg className="absolute left-0 top-[330px]" width="550" height="190" viewBox="0 0 550 190" aria-hidden>
              <path d="M0 78 C55 22 125 18 185 66 C240 20 315 18 372 64 C425 24 495 24 550 66 V190 H0Z" fill="#1E7A4C" />
              <path d="M0 132 C95 104 190 104 280 126 C370 104 465 104 550 122 V190 H0Z" fill="#155C39" />
            </svg>
            <div className="absolute left-[420px] top-6 flex w-[130px] flex-col gap-[18px] whitespace-nowrap border-l border-[#c9d3c2] pl-3.5">
              <div>
                <div className="font-semibold text-[15px] text-navy">Up to 4K</div>
                <div className="pt-0.5 text-[11px] text-ink-muted">video quality</div>
              </div>
              <div className="font-semibold text-[15px] text-navy">10+ lessons</div>
              <div>
                <div className="font-semibold text-[15px] text-navy">Offline</div>
                <div className="pt-0.5 text-[11px] text-ink-muted">download &amp; watch</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Numbers */}
      <section className="mx-auto grid max-w-[1304px] grid-cols-2 gap-6 px-5 py-12 md:px-8 lg:grid-cols-4">
        {[
          ["6", "courses", "at launch"],
          ["6", "approved", "teachers"],
          ["4", "learning paths", "to start with"],
          ["2", "languages:", "Kinyarwanda, English"],
        ].map(([n, a, b]) => (
          <div key={a} className="flex items-center gap-3">
            <span className="font-display text-[30px] leading-none text-navy sm:text-[36px]">
              {n}
            </span>
            <span className="text-[13px] leading-[1.3] text-ink-muted">
              {a}
              <br />
              {b}
            </span>
          </div>
        ))}
      </section>

      {/* Feedback showcase */}
      <div style={{ background: FEEDBACK_GLOW }}>
        <section className="mx-auto grid max-w-[1304px] items-center gap-12 overflow-hidden px-5 py-[72px] md:px-8 lg:grid-cols-[616fr_576fr]">
          <div>
            <h2 className="font-hero text-[44px] text-navy sm:text-[56px]">
              <span className="text-green">Real feedback</span>
              <br />
              on your work
            </h2>
            <p className="mt-5 max-w-[616px] text-[16px] leading-[1.7] text-navy-soft">
              Finish a lesson, upload what you made, and your teacher and classmates comment on the exact moment, spot or line that needs work. No guessing what &quot;make it better&quot; means.
            </p>
            <p className="mt-3.5 max-w-[616px] text-[16px] leading-[1.7] text-navy-soft">Every project you finish lands on your public portfolio, a link you can send to any client or employer.</p>
            <Link href="/feedback" className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-green underline-offset-4 hover:underline">
              See how feedback works <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flex min-w-0 justify-center py-5 feedback-art">
            <div className="relative h-[235px] w-[254px] -rotate-6 rounded-2xl bg-[#f4f7f1] p-3" style={{ filter: "drop-shadow(0 24px 24px rgba(19,35,58,0.15))" }}>
              <Scene variant="cafe" className="h-[150px] rounded-[10px]">
                <span className="absolute left-[142px] top-[42px] flex size-[22px] items-center justify-center rounded-full bg-mist text-[11px] font-bold text-green">1</span>
              </Scene>
              <div className="relative mt-2.5 h-1.5 rounded-[3px] bg-[#d5ded0]">
                <span className="absolute left-[87px] top-[-4px] h-3.5 w-1 rounded-[2px] bg-green" />
              </div>
              <div className="pt-2.5 font-semibold text-[13px] text-navy">Edit your first video</div>
              <div className="pt-0.5 text-[11px] text-navy-soft">Task 3: Cut on the beat</div>
            </div>
            <div className="relative -ml-7 mt-5 h-[235px] w-[258px] rotate-[5deg] rounded-2xl bg-[#f4f7f1] p-3.5" style={{ filter: "drop-shadow(0 24px 24px rgba(19,35,58,0.15))" }}>
              <div className="text-[11px] font-semibold text-green">0:14, frame 337</div>
              <p className="pt-1.5 text-[13px] leading-[1.5] text-navy">Cut 4 frames earlier so the drop lands on the clap.</p>
              <div className="mt-3 h-px bg-[#d5ded0]" />
              <div className="pt-3 text-[11px] font-semibold text-green">0:22, frame 529</div>
              <p className="pt-1.5 text-[13px] leading-[1.5] text-navy">Skin tones lean green here. Pull the tint toward magenta.</p>
              <div className="pt-3 text-[11px] text-navy-soft">Your teacher</div>
            </div>
          </div>
        </section>
      </div>

      {/* Paths */}
      <section id="paths" className="mx-auto max-w-[1304px] scroll-mt-24 px-5 py-[72px] text-center md:px-8">
        <h2 className="font-display text-[30px] leading-[1.15] text-green md:text-[46px]">
          Pick a goal, follow the path
        </h2>
        <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.6] text-navy-soft">Each path mixes short lessons from different teachers and ends with something you can earn from.</p>
        <div className="mt-11 grid gap-[18px] text-left sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p) => (
            <Link key={p.slug} href={`/learn/${p.slug}`} className={`pop-in rounded-[14px] border bg-white p-3 transition-colors hover:border-green ${p.cat === "Creative" ? "border-green" : "border-line-strong"}`}>
              <CourseArt category={p.cat} tone={CAT_TONE[p.cat]} photo={COURSE_PHOTOS[p.slug]} className="h-[150px] rounded-[10px]" />
              <div className="pt-3 text-[12px] font-semibold text-green">{p.cat}</div>
              <div className="pt-1 font-semibold text-[15px] text-navy">{p.title}</div>
            </Link>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`h-11 min-w-[120px] rounded-lg border-2 px-1.5 text-[15px] transition-colors ${filter === c ? "border-yellow bg-yellow font-semibold text-navy" : "border-line-strong text-navy hover:border-green"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-[1304px] scroll-mt-24 px-5 pb-[72px] md:px-8">
        <div className="rounded-2xl border border-line-strong bg-gradient-to-b from-white to-[#eef4e8] px-8 py-12 text-center">
          <h2 className="font-display text-[26px] text-green md:text-[34px]">
            One price. Every course.
          </h2>
          <p className="pt-3 text-[15px] leading-[1.6] text-navy-soft">{DEMO_CONFIG.price} RWF a month. Cancel anytime.</p>
          <Link href="/signup" className="mt-7 inline-flex h-[53px] items-center rounded-lg bg-yellow px-[38px] text-[16px] font-semibold text-navy transition-colors hover:bg-[#ffd257]">
            {t("start")}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line-strong">
        <div className="mx-auto flex max-w-[1304px] flex-col items-center gap-6 p-8 md:flex-row md:justify-between">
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
