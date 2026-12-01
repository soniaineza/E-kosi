"use client";

import Link from "next/link";
import { ChevronLeft, Plus } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Media } from "@/components/media";
import { Cat } from "@/components/brand";
import { PROJECTS } from "@/lib/data";
import { useNewProject } from "@/lib/new-project";
import { useQueryFlag } from "@/lib/store";

export function ProjectsGrid() {
  const empty = useQueryFlag("empty");
  const extra = useNewProject();
  const list = empty ? [] : extra ? [extra, ...PROJECTS] : PROJECTS;
  const published = list.filter((p) => p.status === "Published").length;

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav />
      <main className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 lg:px-20">
        <Link href="/profile" className="flex items-center gap-1 text-[13px] font-medium text-green">
          <ChevronLeft size={15} /> Back to profile
        </Link>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-[30px] text-navy">My Projects</h1>
            <p className="text-[13px] text-ink-muted">{list.length ? `${list.length} projects · ${published} published, ${list.length - published} draft` : "0 projects"}</p>
          </div>
          {list.length > 0 && (
            <Link href="/projects/new" className="btn btn-yellow">
              <Plus size={16} /> Add project
            </Link>
          )}
        </div>

        {list.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-line bg-white px-6 py-16 text-center">
            <Cat mood="sad" size={130} />
            <h2 className="mt-6 font-display text-[22px] text-navy">No projects yet</h2>
            <p className="mt-2 max-w-[440px] text-[14px] text-ink-muted">Show what you&apos;ve made. Upload videos, images or PDFs and they&apos;ll stack into one page you can share.</p>
            <Link href="/projects/new" className="btn btn-yellow mt-6 px-7">
              <Plus size={16} /> Add project
            </Link>
            <p className="mt-3 text-[11px] text-ink-muted">MP4 · MOV · PDF · PNG · JPEG</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/projects/new" className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-green-soft bg-white/60 text-center transition hover:bg-white">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green text-white">
                <Plus size={24} />
              </span>
              <span className="mt-4 text-[16px] font-semibold">Add project</span>
              <span className="mt-1 text-[11px] text-ink-muted">MP4 · MOV · PDF · PNG · JPEG</span>
            </Link>
            {list.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="pop-in overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
                <Media tone={p.tone} icon={p.type === "Video" ? "play" : p.type === "PDF" ? "pdf" : "image"} className="h-[200px]" />
                <div className="p-4">
                  <div className="text-[15px] font-semibold">{p.title}</div>
                  <div className="text-[12px] text-ink-muted">
                    {p.type} · {p.blocks.length} blocks
                  </div>
                  <span className={`mt-3 inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${p.status === "Published" ? "bg-green-tint text-green-dark" : "bg-sage text-navy-soft"}`}>{p.status}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
