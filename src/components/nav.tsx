"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { Logo } from "./brand";
import { Avatar } from "./media";
import { t } from "@/lib/i18n";
import { DEMO_CONFIG } from "@/lib/data";

/** Top bar for signed-in learners, as in the Figma screens. */
export function AppNav({ crumbs, right, search = false }: { crumbs?: { label: string; href?: string }[]; right?: React.ReactNode; search?: boolean }) {
  const path = usePathname();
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
          {search && (
            <Link href="/explore" className="hidden w-56 items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-[12px] text-ink-muted lg:flex">
              <Search size={14} /> {t("search")}
            </Link>
          )}
          <Link href="/profile" aria-label="Your profile">
            <Avatar initials={DEMO_CONFIG.learner.initials} size={34} />
          </Link>
          {!crumbs && (
            <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

/** Top bar for the public landing page. */
export function PublicNav() {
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
        </div>
      )}
    </header>
  );
}
