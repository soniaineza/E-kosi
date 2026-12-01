"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Eye, Heart, Check, ExternalLink } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Avatar, Media } from "@/components/media";
import { BlockView } from "@/components/blocks";
import { Cat } from "@/components/brand";
import { DEMO_CONFIG, PROJECTS, projectBySlug } from "@/lib/data";
import { useNewProject, NEW_SLUG } from "@/lib/new-project";
import { useQueryFlag } from "@/lib/store";

export function ProjectView({ slug }: { slug: string }) {
  const justPublished = useQueryFlag("published");
  const created = useNewProject();
  const project = slug === NEW_SLUG ? created : projectBySlug(slug);
  const [liked, setLiked] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const banner = justPublished && !dismissed;
  const me = DEMO_CONFIG.learner;

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => setDismissed(true), 4500);
    return () => clearTimeout(t);
  }, [banner]);

  if (!project)
    return (
      <div className="min-h-screen bg-mist">
        <AppNav />
        <div className="flex flex-col items-center py-24 text-center">
          <Cat mood="surprised" size={130} />
          <h1 className="mt-6 font-display text-[22px]">Project not found</h1>
          <Link href="/projects" className="btn btn-yellow mt-5">
            Back to My Projects
          </Link>
        </div>
      </div>
    );

  const more = PROJECTS.filter((p) => p.slug !== project.slug && p.status === "Published").slice(0, 3);
  const approved = !!project.madeIn;

  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav right={<Link href="/projects/new" className="btn btn-ghost hidden py-2 text-[13px] sm:inline-flex">Edit project</Link>} />

      {banner && (
        <div className="pop-in fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-2xl">
          <Cat mood="happy" size={44} />
          <div>
            <div className="text-[14px] font-semibold">Your project is live</div>
            <div className="text-[12px] text-ink-muted">It now shows on your public portfolio.</div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-[860px] px-4 py-10 md:px-6">
        <div className="flex flex-wrap gap-2">
          <span className="chip">{project.category}</span>
          {approved && (
            <span className="chip">
              <Check size={12} /> Teacher approved
            </span>
          )}
          {project.status === "Draft" && <span className="chip bg-yellow-soft text-yellow-ink">Draft · only you can see this</span>}
        </div>
        <h1 className="mt-3 font-display text-[28px] leading-tight text-navy md:text-[36px]">{project.title}</h1>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Link href="/profile" className="flex items-center gap-2.5">
            <Avatar initials={me.initials} size={36} />
            <div>
              <div className="text-[13px] font-semibold">{me.name}</div>
              <div className="text-[11px] text-ink-muted">{me.role} · Kigali</div>
            </div>
          </Link>
          <div className="flex gap-4 text-[12px] text-ink-muted">
            <span className="flex items-center gap-1">
              <Eye size={14} /> {project.views} views
            </span>
            <span className="flex items-center gap-1">
              <Heart size={14} /> {project.appreciations + (liked ? 1 : 0)} appreciations
            </span>
          </div>
        </div>

        {/* One continuous scroll: no fixed sections */}
        <div className="mt-7 space-y-6">
          {project.cover && project.blocks[0]?.kind === "text" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.cover} alt="" className="w-full rounded-2xl" />
          )}
          {project.blocks.map((b) => (
            <BlockView key={b.id} b={b} allowPdfDownload={project.allowPdfDownload ?? true} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-line-strong bg-white px-3 py-1 text-[12px]">
                {t}
              </span>
            ))}
          </div>
          {project.madeIn && (
            <Link href="/learn/edit-your-first-video" className="text-[12px] text-ink-muted">
              Made in <span className="font-semibold text-green">{project.madeIn}</span>
            </Link>
          )}
        </div>

        <div className="mt-10 flex flex-col items-center text-center">
          <button onClick={() => setLiked(!liked)} className={`flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition hover:scale-105 ${liked ? "bg-yellow text-navy" : "bg-green text-white"}`} aria-pressed={liked}>
            <Heart size={26} fill="currentColor" />
          </button>
          <div className="mt-3 text-[14px] font-semibold">{liked ? "You appreciated this" : "Appreciate this project"}</div>
          <div className="mt-1 text-[12px] text-ink-muted">Published this week · Comments are {project.allowComments === false ? "off" : "open"}</div>
        </div>

        <div className="mt-14 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold">More by {me.name}</h2>
          <Link href="/profile" className="flex items-center gap-1 text-[13px] font-semibold text-green">
            View portfolio <ExternalLink size={13} />
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {more.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-2xl">
              <Media tone={p.tone} icon={p.type === "Video" ? "play" : p.type === "PDF" ? "pdf" : "image"} label={p.title} className="aspect-[4/3] rounded-2xl transition group-hover:scale-[1.02]" />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
