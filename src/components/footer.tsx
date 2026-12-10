import Link from "next/link";
import { Soon } from "./soon";
import { CATEGORIES } from "@/lib/data";

const LINK = "text-left text-[15px] text-navy-soft hover:text-navy";

/** Multi-column footer for the public and browsing pages. */
export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-7 py-9 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="text-[22px] font-bold tracking-[-0.02em] text-green">
            e-kosi
          </Link>
          <p className="max-w-[220px] pt-1 text-[14px] leading-[1.5] text-ink-muted">Iga. Kora. Tera imbere. A 10 Bitz project, Kigali</p>
        </div>
        <FooterColumn title="Categories">
          {CATEGORIES.map((c) => (
            <Link key={c} href="/explore" className={LINK}>
              {c} courses
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title="e-kosi">
          <Link href="/explore" className={LINK}>All courses</Link>
          <Link href="/projects" className={LINK}>Projects</Link>
          <Link href="/#pricing" className={LINK}>Pricing</Link>
          <Link href="/teach" className={LINK}>Teach on e-kosi</Link>
        </FooterColumn>
        <FooterColumn title="Follow and support">
          {["Instagram", "YouTube", "WhatsApp"].map((n) => (
            <Soon key={n} what={`e-kosi on ${n}`} className={LINK}>{n}</Soon>
          ))}
          <Soon what="Terms &amp; Conditions" className={LINK}>Terms &amp; Conditions</Soon>
          <Soon what="The privacy policy" className={LINK}>Privacy</Soon>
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
