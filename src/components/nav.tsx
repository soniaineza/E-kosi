"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Search, Menu, X, LayoutGrid } from "lucide-react";
import { Logo } from "./brand";
import { Avatar } from "./media";
import { LangSwitch, useLang } from "@/lib/i18n";
import { DEMO_CONFIG } from "@/lib/data";

/** Top bar for signed-in learners. */
export function AppNav({ crumbs, right }: { crumbs?: { label: string; href?: string }[]; right?: React.ReactNode }) {
  const path = usePathname();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/my-courses", label: t("myCourses") },
    { href: "/explore", label: t("explore") },
    { href: "/profile", label: t("portfolio") },
  ];
  const active = (href: string) => (href === "/profile" ? path.startsWith("/profile") || path.startsWith("/projects") : path.startsWith(href));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 md:px-8 lg:px-20">
        <Logo href="/my-courses" />
        {crumbs ? (
          <nav className="hidden min-w-0 items-center gap-1.5 truncate text-[13px] text-ink-muted md:flex" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5 truncate">
                {i > 0 && <span>/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-navy">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-navy">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`rounded-lg px-3.5 py-2 text-[13px] transition ${active(l.href) ? "bg-green-tint font-semibold text-navy" : "text-ink-muted hover:text-navy"}`}>
                {l.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-3">
          {right}
          {!crumbs && (
            <Link href="/explore" className="hidden w-56 items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-[12px] text-ink-muted lg:flex">
              <Search size={14} /> {t("search")}
            </Link>
          )}
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <Link href="/profile" aria-label="Your profile">
            <Avatar initials={DEMO_CONFIG.learner.initials} size={34} />
          </Link>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="px-3 pt-2">
            <LangSwitch />
          </div>
        </div>
      )}
    </header>
  );
}

/** Top bar for the public site. */
export function PublicNav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/explore", label: t("courses") },
    { href: "/#paths", label: t("paths") },
    { href: "/explore#teach", label: t("teach") },
    { href: "/#pricing", label: t("pricing") },
  ];
  return (
    <header className="sticky top-0 z-40 bg-mist/90 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center px-5 md:px-[100px]">
        <Logo />
        <nav className="mx-auto hidden items-center gap-9 md:flex">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} className={`text-[14px] transition hover:text-navy ${i === 0 ? "font-semibold text-navy" : "text-ink-muted"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <Link href="/login" className="hidden text-[14px] font-medium text-navy lg:block">
            {t("login")}
          </Link>
          <Link href="/signup" className="btn btn-yellow">
            {t("start")}
          </Link>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-5 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block py-2.5 text-sm font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/login" className="block py-2.5 text-sm font-medium">
            {t("login")}
          </Link>
          <LangSwitch />
        </div>
      )}
    </header>
  );
}

const SCREENS = [
  ["Public", [["Landing page", "/"], ["Sign up", "/signup"], ["Log in", "/login"], ["Choose plan and pay", "/checkout"], ["Explore", "/explore"]]],
  ["Learner", [["My courses", "/my-courses"], ["Lesson + surprise quiz", "/learn/edit-your-first-video"], ["Project feedback", "/feedback"]]],
  ["Portfolio", [["Profile", "/profile"], ["My Projects", "/projects"], ["My Projects (empty)", "/projects?empty=1"], ["Create project", "/projects/new"], ["Project page", "/projects/kigali-cafe-intro"]]],
  ["Brand", [["Loading screen", "/loading-demo"], ["Cat expressions", "/brand"]]],
] as const;

/** Floating menu so the presenter can jump to any screen during the investor demo. */
export function DemoMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-4 left-4 z-[60]">
      {open && (
        <div className="pop-in mb-3 w-64 rounded-2xl border border-line bg-white p-3 shadow-2xl">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">Demo screens</span>
            <button onClick={() => setOpen(false)} aria-label="Close">
              <X size={16} />
            </button>
          </div>
          <div className="max-h-[60vh] overflow-auto">
            {SCREENS.map(([group, items]) => (
              <div key={group} className="mb-2">
                <div className="px-2 pb-1 pt-1.5 text-[10px] font-bold uppercase tracking-wider text-green">{group}</div>
                {items.map(([label, href]) => (
                  <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-1.5 text-[13px] hover:bg-mist">
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full bg-navy p-3 text-[12px] font-semibold text-white shadow-lg hover:bg-navy-soft sm:px-4 sm:py-2.5" aria-label="Demo menu">
        <LayoutGrid size={15} /> <span className="hidden sm:inline">Demo menu</span>
      </button>
    </div>
  );
}
