"use client";

import Link from "next/link";
import { ChevronLeft, Plus } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Media } from "@/components/media";
import { PROJECTS } from "@/lib/data";
import { useNewProject } from "@/lib/new-project";
import { useQueryFlag } from "@/lib/store";

export function ProjectsGrid() {
  const empty = useQueryFlag("empty");
  const extra = useNewProject();
  const list = empty ? [] : extra ? [extra, ...PROJECTS] : PROJECTS;
  const published = list.filter((p) => p.status === "Published").length;

  const formats = "MP4, MOV, PDF, PNG, JPEG";

  return (
    <div className="min-h-screen bg-mist">
      <AppNav />
      <main className="mx-auto flex max-w-[1336px] flex-col gap-6 px-4 pb-16 pt-7 md:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/profile" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-green hover:underline">
              <ChevronLeft size={14} /> Back to profile
            </Link>
            <h1 className="pt-1.5 font-display text-[28px] leading-[1.2] text-navy md:text-[30px]" style={{ fontWeight: 900 }}>
              My Projects
            </h1>
            <p className="pt-1 text-[14px] text-ink-muted">{list.length ? `${list.length} projects: ${published} published, ${list.length - published} draft` : "0 projects"}</p>
          </div>
          {list.length > 0 && (
            <Link href="/projects/new" className="inline-flex h-[46px] items-center gap-2 rounded-lg bg-yellow px-5 text-[15px] font-semibold text-navy transition-colors hover:bg-[#ffd257]">
              <Plus size={16} /> Add project
            </Link>
          )}
        </div>

        {list.length === 0 ? (
          <div className="flex flex-col items-center gap-3.5 rounded-[20px] border border-line-strong bg-white px-6 py-16 text-center">
            <div className="grid grid-cols-[44px_44px] grid-rows-[48px_48px] gap-1.5" aria-hidden>
              <span className="rounded-[10px] border-2 border-dashed border-[#c9d3c2]" />
              <span className="rounded-[10px] border-2 border-dashed border-[#c9d3c2]" />
              <span className="rounded-[10px] border-2 border-dashed border-[#c9d3c2]" />
              <span className="h-11 rounded-[10px] bg-yellow" />
            </div>
            <h2 className="pt-2 text-[22px] font-semibold text-navy">No projects yet</h2>
            <p className="max-w-[420px] text-[15px] leading-[1.6] text-ink-muted">Show what you&apos;ve made. Upload videos, images or PDFs and they&apos;ll stack into one page you can share.</p>
            <Link href="/projects/new" className="mt-1.5 inline-flex h-[50px] items-center gap-2 rounded-[10px] bg-yellow px-[26px] text-[16px] font-semibold text-navy transition-colors hover:bg-[#ffd257]">
              <Plus size={18} /> Add project
            </Link>
            <p className="text-[12px] text-ink-muted">{formats}</p>
          </div>
        ) : (
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/projects/new" className="flex min-h-[284px] flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-green-soft bg-[#f3f8ef] text-center transition-colors hover:bg-green-tint">
              <span className="flex size-14 items-center justify-center rounded-full bg-green text-white">
                <Plus size={24} />
              </span>
              <span className="text-[16px] font-semibold text-navy">Add project</span>
              <span className="text-[12px] text-ink-muted">{formats}</span>
            </Link>
            {list.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="pop-in overflow-hidden rounded-2xl border border-line-strong bg-white transition-colors hover:border-green">
                <Media tone={p.tone} label="Cover" className="aspect-[4/3]" />
                <div className="flex flex-col items-start gap-1 px-3.5 pb-3.5 pt-3">
                  <div className="text-[15px] font-semibold text-navy">{p.title}</div>
                  <div className="text-[12px] text-ink-muted">
                    {p.type}, {p.blocks.length} blocks
                  </div>
                  <span className={`mt-1 rounded-full px-[9px] py-[3px] text-[11px] font-semibold ${p.status === "Published" ? "bg-green-tint text-green-dark" : "bg-[#eef2ea] text-navy-soft"}`}>{p.status}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
