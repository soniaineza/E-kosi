"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, Heart, Check, ExternalLink } from "lucide-react";
import { AppNav } from "@/components/nav";
import { Avatar, Media } from "@/components/media";
import { BlockView } from "@/components/blocks";
import { Cat } from "@/components/brand";
import { DEMO_CONFIG, PROJECTS, projectBySlug } from "@/lib/data";
import { useNewProject, NEW_SLUG } from "@/lib/new-project";

export function ProjectView({ slug }: { slug: string }) {
  const created = useNewProject();
  const project = slug === NEW_SLUG ? created : projectBySlug(slug);
  const [liked, setLiked] = useState(false);
  const me = DEMO_CONFIG.learner;


  if (!project)
    return (
      <div className="min-h-screen bg-mist">
        <AppNav />
        <div className="flex flex-col items-center py-24 text-center">
          <Cat mood="surprised" size={130} />
          <Link href="/projects" className="btn btn-yellow mt-5">
            Back to My Projects
          </Link>
        </div>
      </div>
    );

  const more = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const approved = !!project.madeIn;

  return (
    <div className="min-h-screen bg-mist">
      <AppNav right={<Link href="/projects/new" className="hidden h-[42px] items-center rounded-lg border border-line-strong px-4 text-[13px] font-medium text-navy transition-colors hover:bg-mist sm:inline-flex">Edit project</Link>} />


      <main className="mx-auto flex max-w-[1136px] flex-col gap-9 px-4 pb-16 pt-9 md:px-7">
        <div className="flex flex-col gap-3.5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-[#eef4e8] px-2.5 py-1 text-[12px] font-semibold text-green-dark">{project.category}</span>
          {approved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-tint px-2.5 py-1 text-[12px] font-semibold text-green-dark">
              <Check size={11} strokeWidth={3} /> Teacher approved
            </span>
          )}
          {project.status === "Draft" && <span className="rounded-full bg-yellow-soft px-2.5 py-1 text-[12px] font-semibold text-yellow-ink">Draft</span>}
        </div>
        <h1 className="font-display text-[30px] leading-[1.1] text-navy md:text-[44px]" style={{ fontWeight: 900 }}>
          {project.title}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/profile" className="flex items-center gap-2.5">
            <Avatar initials={me.initials} size={40} />
            <div>
              <div className="text-[14px] font-semibold text-navy">{me.name}</div>
              <div className="text-[12px] text-ink-muted">{me.role}, Kigali</div>
            </div>
          </Link>
          <div className="flex gap-[18px] text-[13px] text-ink-muted">
            <span className="flex items-center gap-1.5">
              <Eye size={16} /> {project.views} views
            </span>
            <span className="flex items-center gap-1.5">
              <Heart size={16} /> {project.appreciations} appreciations
            </span>
          </div>
        </div>
        </div>

        {/* One continuous scroll: no fixed sections */}
        <div className="flex flex-col gap-2.5">
          {project.cover && project.blocks[0]?.kind === "text" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.cover} alt="" className="w-full rounded-[14px]" />
          )}
          {project.blocks.map((b) => (
            <BlockView key={b.id} b={b} allowPdfDownload={project.allowPdfDownload ?? true} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-strong pt-[18px]">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-line-strong px-3 py-[5px] text-[12px] font-medium text-navy">
                {t}
              </span>
            ))}
          </div>
          {project.madeIn && (
            <Link href="/learn/edit-your-first-video" className="text-[13px] text-ink-muted hover:underline">
              Made in <span className="font-semibold text-green">{project.madeIn}</span>
            </Link>
          )}
        </div>

        <div className="flex flex-col items-center gap-3 py-3 text-center">
          <button onClick={() => setLiked(!liked)} className={`flex size-[84px] items-center justify-center rounded-full transition-transform hover:scale-105 ${liked ? "bg-yellow text-navy" : "bg-green text-white"}`} aria-pressed={liked} aria-label="Appreciate this project">
            <Heart size={34} fill="currentColor" />
          </button>
          <div className="text-[15px] font-semibold text-navy">{liked ? "You appreciated this project" : "Appreciate this project"}</div>
          <div className="text-[13px] text-ink-muted">Published [date]. Comments are {project.allowComments === false ? "off" : "open"}</div>
        </div>

        <div>
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-semibold text-navy">More by {me.name}</h2>
          <Link href="/profile" className="flex items-center gap-1 text-[14px] font-medium text-green hover:underline">
            View portfolio <ExternalLink size={13} />
          </Link>
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
          {more.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-xl">
              <Media tone={p.tone === "yellow" ? "yellow" : "sage"} className="aspect-[16/10] rounded-xl transition-transform group-hover:scale-[1.02]">
                <span className="absolute inset-0 flex items-center justify-center text-[12px]">{p.title}</span>
              </Media>
            </Link>
          ))}
        </div>
        </div>
      </main>
    </div>
  );
}
