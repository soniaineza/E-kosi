"use client";

import Link from "next/link";
import { Soon } from "./soon";
import { CATEGORIES } from "@/lib/data";
import { useT } from "@/lib/i18n";

const LINK = "text-left text-[15px] text-navy-soft hover:text-navy";

/** Multi-column footer for the public and browsing pages. */
export function SiteFooter() {
  const t = useT();
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-7 py-9 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="text-[22px] font-bold tracking-[-0.02em] text-green">
            e-kosi
          </Link>
          <p className="max-w-[220px] pt-1 text-[14px] leading-[1.5] text-ink-muted">{t("footer.motto")} {t("footer.project")}</p>
        </div>
        <FooterColumn title={t("footer.categories")}>
          {CATEGORIES.map((c) => (
            <Link key={c} href="/explore" className={LINK}>
              {t("footer.categoryCourses", { name: t(`category.${c}`) })}
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title="e-kosi">
          <Link href="/explore" className={LINK}>{t("footer.allCourses")}</Link>
          <Link href="/projects" className={LINK}>{t("footer.projects")}</Link>
          <Link href="/#pricing" className={LINK}>{t("nav.pricing")}</Link>
          <Link href="/teach" className={LINK}>{t("nav.teach")}</Link>
        </FooterColumn>
        <FooterColumn title={t("footer.follow")}>
          {["Instagram", "YouTube", "WhatsApp"].map((n) => (
            <Soon key={n} what={t("footer.social", { name: n })} className={LINK}>{n}</Soon>
          ))}
          <Soon what={t("footer.terms")} className={LINK}>{t("footer.terms")}</Soon>
          <Soon what={t("auth.privacy")} className={LINK}>{t("footer.privacy")}</Soon>
        </FooterColumn>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <h2 className="pb-1 text-[16px] font-semibold text-navy">{title}</h2>
      {children}
    </div>
  );
}
