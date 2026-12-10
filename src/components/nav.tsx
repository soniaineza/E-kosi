"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, Compass, FolderOpen, Search, Menu, X } from "lucide-react";
import { Logo } from "./brand";
import { Avatar } from "./media";
import { LanguageSwitcher, useT } from "@/lib/i18n";
import { DEMO_CONFIG } from "@/lib/data";

/** Top bar for signed-in learners, as in the Figma screens. */
export function AppNav({ crumbs, right, search = false, wide = false }: { crumbs?: { label: string; href?: string }[]; right?: React.ReactNode; search?: boolean; wide?: boolean }) {
  const path = usePathname();
  const t = useT();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/my-courses", label: t("nav.myCourses"), icon: BookOpen },
    { href: "/explore", label: t("nav.explore"), icon: Compass },
    { href: "/profile", label: t("nav.portfolio"), icon: FolderOpen },
  ];
  const active = (href: string) => (href === "/profile" ? path.startsWith("/profile") || path.startsWith("/projects") : path.startsWith(href));
  return (
    <header className="sticky top-0 z-40 border-b border-line-strong bg-white">
      <div className={`mx-auto flex items-center px-4 py-3.5 md:px-7 ${wide ? "max-w-[calc(var(--page)+7.5rem)] gap-[18px]" : "max-w-[var(--page)] gap-7"}`}>
        <Logo href="/my-courses" size="sm" />
        {crumbs ? (
          <nav className="hidden min-w-0 items-center gap-1 truncate text-[15px] text-ink-muted md:flex" aria-label={t("nav.breadcrumb")}>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1 truncate">
                {i > 0 && <span>/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-navy">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-medium text-navy">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={`flex items-center gap-2 rounded-full px-3.5 py-2.5 text-[16px] transition-colors ${active(l.href) ? "bg-green-wash font-semibold text-navy" : "font-medium text-ink-muted hover:text-navy"}`}>
                <l.icon size={19} aria-hidden />
                {l.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-3">
          {right}
          <LanguageSwitcher />
          {search && (
            <Link href="/explore" className="hidden w-72 h-10 items-center gap-2.5 rounded-full border border-line-strong bg-mist px-4 text-[16px] text-ink-muted transition-colors hover:border-green lg:flex">
              <Search size={14} /> {t("nav.search")}
            </Link>
          )}
          <Link href="/profile" aria-label={t("nav.profile")}>
            <Avatar initials={DEMO_CONFIG.learner.initials} size={40} />
          </Link>
          {!crumbs && (
            <button className="text-navy md:hidden" onClick={() => setOpen(!open)} aria-label={t("nav.menu")} aria-expanded={open}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="flex items-center gap-3 rounded-lg px-3 py-3.5 text-[17px] font-medium" onClick={() => setOpen(false)}>
              <l.icon size={22} aria-hidden />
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
  const t = useT();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/explore", label: t("nav.courses") },
    { href: "/#paths", label: t("nav.paths") },
    { href: "/teach", label: t("nav.teach") },
    { href: "/#pricing", label: t("nav.pricing") },
  ];
  return (
    <header className="relative z-40 border-b border-line-strong bg-white">
      <div className="container-page flex items-center py-3.5">
        <Logo size="sm" />
        <nav className="ml-8 hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[16px] font-medium text-ink-muted transition hover:text-navy">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <Link href="/explore" className="hidden w-64 h-10 items-center gap-2.5 rounded-full border border-line-strong bg-mist px-4 text-[16px] text-ink-muted transition-colors hover:border-green lg:flex">
            <Search size={15} /> {t("nav.search")}
          </Link>
          <Link href="/login" className="hidden px-1 text-[16px] font-semibold text-navy hover:text-green sm:block">
            {t("nav.login")}
          </Link>
          <Link href="/signup" className="rounded-full bg-yellow px-[18px] py-2 max-[360px]:hidden text-[16px] font-semibold text-navy transition-colors hover:bg-yellow-hover">
            {t("cta.start")}
          </Link>
          <button className="text-navy md:hidden" onClick={() => setOpen(!open)} aria-label={t("nav.menu")} aria-expanded={open}>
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
