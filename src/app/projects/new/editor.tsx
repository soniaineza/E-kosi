"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronUp, ChevronDown, X, ArrowUp, Plus } from "lucide-react";
import { BlockView } from "@/components/blocks";
import { Cat } from "@/components/brand";
import type { Block, Project } from "@/lib/data";
import { NEW_SLUG, saveNewProject } from "@/lib/new-project";
import { useQueryFlag } from "@/lib/store";

let uid = 100;
const nid = () => `n${++uid}`;

const START: Block[] = [
  { id: "s1", kind: "video", name: "final-cut-v2.mp4", tone: "navy" },
  { id: "s2", kind: "text", text: "A 20-second intro for a small café in Kigali, cut to the beat of the music. Version two fixed the timing on the drop and warmed up the skin tones." },
  { id: "s3", kind: "image", name: "poster-still.png", tone: "yellow" },
];

export function Editor() {
  const fromTask = useQueryFlag("from", "task");
  return <EditorInner key={String(fromTask)} fromTask={fromTask} />;
}

function EditorInner({ fromTask }: { fromTask: boolean }) {
  const router = useRouter();
  const [title, setTitle] = useState(fromTask ? "Assemble a 20-second intro" : "Intro sequence for a Kigali café");
  const [blocks, setBlocks] = useState<Block[]>(fromTask ? [{ id: "s1", kind: "video", name: "intro-edit-v2.mp4", tone: "navy" }, START[1]] : START);
  const [cover, setCover] = useState<string | null>(null);
  const [category, setCategory] = useState("Video editing");
  const [madeIn, setMadeIn] = useState("Edit your first video · Task 2");
  const [tags, setTags] = useState(["Cutting to music", "Colour"]);
  const [tagDraft, setTagDraft] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<"everyone" | "link">("everyone");
  const [comments, setComments] = useState(true);
  const [pdfDl, setPdfDl] = useState(false);
  const [drag, setDrag] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const next: Block[] = [];
    Array.from(files).forEach((f) => {
      const src = URL.createObjectURL(f);
      if (f.type.startsWith("video/")) next.push({ id: nid(), kind: "video", name: f.name, tone: "navy", src });
      else if (f.type.startsWith("image/")) next.push({ id: nid(), kind: "image", name: f.name, tone: "sage", src });
      else if (f.type === "application/pdf") next.push({ id: nid(), kind: "pdf", name: f.name, pages: 2, src });
    });
    setBlocks((b) => [...b, ...next]);
  };

  const move = (i: number, d: -1 | 1) =>
    setBlocks((b) => {
      const j = i + d;
      if (j < 0 || j >= b.length) return b;
      const c = [...b];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });

  const build = (status: "Published" | "Draft"): Project => {
    const first = blocks.find((b) => b.kind !== "text");
    return {
      slug: NEW_SLUG,
      title: title || "Untitled project",
      type: first?.kind === "pdf" ? "PDF" : first?.kind === "image" ? "Image" : "Video",
      status,
      tone: "navy",
      category,
      tags,
      madeIn: madeIn === "Not from a course" ? undefined : madeIn,
      views: 0,
      appreciations: 0,
      blocks,
      cover: cover ?? undefined,
      allowComments: comments,
      allowPdfDownload: pdfDl,
    };
  };

  const go = (status: "Published" | "Draft") => {
    saveNewProject(build(status));
    if (status === "Draft") {
      router.push(`/projects/${NEW_SLUG}`);
      return;
    }
    setPublishing(true);
    setTimeout(() => router.push(`/projects/${NEW_SLUG}?published=1`), 1400);
  };

  if (publishing)
    return (
      <div className="fade-in flex min-h-screen flex-col items-center justify-center bg-mist">
        <Cat mood="thinking" size={130} />
        <h2 className="mt-6 text-[20px] font-semibold">Publishing your project...</h2>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#eef2ea] pb-24">
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-3 px-4 md:px-6">
          <button onClick={() => router.back()} className="flex h-10 w-10 items-center justify-center rounded-xl border border-line" aria-label="Back">
            <ChevronLeft size={18} />
          </button>
          <div>
            <div className="text-[15px] font-semibold">Create project</div>
            <div className="text-[11px] text-ink-muted">Draft · {blocks.length} blocks · saved just now</div>
          </div>
          <div className="ml-auto flex gap-2">
            <button onClick={() => go("Draft")} className="btn btn-ghost">
              Preview
            </button>
            <button onClick={() => go("Published")} className="btn btn-yellow">
              Publish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1300px] gap-6 px-4 py-6 md:px-6 lg:grid-cols-[1fr_330px]">
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5">
            <label className="text-[12px] text-ink-muted" htmlFor="ptitle">
              Project title
            </label>
            <input id="ptitle" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full border-b-2 border-line bg-transparent pb-2 font-display text-[22px] text-navy outline-none focus:border-green md:text-[26px]" />
          </div>

          {blocks.map((b, i) => (
            <div key={b.id} className="pop-in rounded-2xl bg-white p-3">
              <div className="mb-3 flex items-center gap-2 px-1">
                <span className="rounded-md bg-navy px-2 py-0.5 text-[10px] font-bold uppercase text-white">{b.kind === "pair" ? "image" : b.kind}</span>
                <span className="truncate text-[12px] text-ink-muted">{b.kind === "text" ? "Text" : b.kind === "pair" ? b.names.join(", ") : b.name}</span>
                <div className="ml-auto flex gap-1">
                  {[
                    [ChevronUp, () => move(i, -1), "Move up"],
                    [ChevronDown, () => move(i, 1), "Move down"],
                  ].map(([I, fn, l]) => {
                    const Icon = I as typeof X;
                    return (
                      <button key={l as string} onClick={fn as () => void} className="flex h-7 w-7 items-center justify-center rounded-lg border border-line hover:bg-mist" aria-label={l as string}>
                        <Icon size={14} />
                      </button>
                    );
                  })}
                  <button onClick={() => setBlocks((bs) => bs.filter((x) => x.id !== b.id))} className="flex h-7 w-7 items-center justify-center rounded-lg border border-line text-[#d40046] hover:bg-[#fdecf1]" aria-label="Remove">
                    <X size={14} />
                  </button>
                </div>
              </div>
              {b.kind === "text" ? (
                <textarea
                  value={b.text}
                  onChange={(e) => setBlocks((bs) => bs.map((x) => (x.id === b.id ? { ...x, text: e.target.value } : x)))}
                  rows={3}
                  placeholder="Write about your project"
                  className="w-full resize-none rounded-xl bg-mist p-4 text-[14px] leading-relaxed outline-none focus:ring-2 focus:ring-green/30"
                />
              ) : (
                <BlockView b={b} allowPdfDownload={pdfDl} />
              )}
            </div>
          ))}

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              addFiles(e.dataTransfer.files);
            }}
            onClick={() => fileRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${drag ? "border-green bg-green-tint" : "border-green-soft bg-[#f3f8ef] hover:bg-green-tint"}`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green text-white">
              <ArrowUp size={20} />
            </span>
            <div className="mt-4 text-[15px] font-semibold">Drop files here, or click to choose</div>
            <div className="mt-1 text-[12px] text-ink-muted">MP4 · MOV · PDF · PNG · JPEG · add several at once, they stack in the order you pick</div>
            <input ref={fileRef} type="file" multiple accept="video/mp4,video/quicktime,application/pdf,image/png,image/jpeg" className="hidden" onChange={(e) => addFiles(e.target.files)} />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {(
              [
                ["+ Text", () => ({ id: nid(), kind: "text", text: "" })],
                ["+ Sample video", () => ({ id: nid(), kind: "video", name: "sample-clip.mp4", tone: "navy" })],
                ["+ Sample image", () => ({ id: nid(), kind: "image", name: "sample-image.png", tone: "green" })],
                ["+ Sample PDF", () => ({ id: nid(), kind: "pdf", name: "sample.pdf", pages: 2 })],
              ] as [string, () => Block][]
            ).map(([l, make]) => (
              <button key={l} onClick={() => setBlocks((b) => [...b, make()])} className="rounded-full border border-line-strong bg-white px-4 py-2 text-[12px] font-medium hover:border-green">
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Settings */}
        <aside className="h-fit space-y-4 rounded-2xl bg-white p-5 lg:sticky lg:top-24">
          <h2 className="text-[15px] font-semibold">Project settings</h2>
          <div>
            <div className="text-[12px] font-semibold text-ink-muted">Cover image</div>
            <label className="mt-1.5 flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-green-soft bg-[#f3f8ef] text-center">
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover} alt="Cover" className="h-full w-full object-cover" />
              ) : (
                <>
                  <span className="text-[13px] font-semibold text-green">Upload cover</span>
                  <span className="mt-1 text-[11px] text-ink-muted">or use the first image or video frame</span>
                </>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && setCover(URL.createObjectURL(e.target.files[0]))} />
            </label>
          </div>
          <label className="block">
            <span className="text-[12px] font-semibold text-ink-muted">Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="input mt-1.5">
              {["Video editing", "Graphic design", "Spreadsheets", "Social media", "Tailoring", "Photography"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[12px] font-semibold text-ink-muted">Made in a course? (optional)</span>
            <select value={madeIn} onChange={(e) => setMadeIn(e.target.value)} className="input mt-1.5">
              {["Edit your first video · Task 2", "Excel and Canva for the office · Task 5", "Not from a course"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div>
            <span className="text-[12px] font-semibold text-ink-muted">Tags</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <button key={t} onClick={() => setTags(tags.filter((x) => x !== t))} className="chip hover:bg-[#fdecf1] hover:text-[#b0003a]" title="Remove tag">
                  {t}
                </button>
              ))}
              {tagDraft === null ? (
                <button onClick={() => setTagDraft("")} className="flex items-center gap-1 rounded-full border border-line-strong px-3 py-1 text-[12px]">
                  <Plus size={11} /> Add tag
                </button>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (tagDraft.trim()) setTags([...tags, tagDraft.trim()]);
                    setTagDraft(null);
                  }}
                >
                  <input autoFocus value={tagDraft} onChange={(e) => setTagDraft(e.target.value)} onBlur={() => setTagDraft(null)} className="w-28 rounded-full border border-green px-3 py-1 text-[12px] outline-none" />
                </form>
              )}
            </div>
          </div>
          <div>
            <span className="text-[12px] font-semibold text-ink-muted">Who can see it</span>
            {(
              [
                ["everyone", "Everyone"],
                ["link", "Only people with the link"],
              ] as const
            ).map(([v, l]) => (
              <label key={v} className="mt-2 flex cursor-pointer items-center gap-2 text-[13px]">
                <input type="radio" checked={visibility === v} onChange={() => setVisibility(v)} className="accent-green" /> {l}
              </label>
            ))}
          </div>
          <div className="space-y-2 border-t border-line pt-4">
            {(
              [
                ["Allow comments", comments, setComments],
                ["Let viewers download PDFs", pdfDl, setPdfDl],
              ] as [string, boolean, (v: boolean) => void][]
            ).map(([l, v, set]) => (
              <label key={l} className="flex cursor-pointer items-center justify-between text-[13px]">
                {l}
                <button type="button" onClick={() => set(!v)} className={`relative h-5 w-9 rounded-full transition ${v ? "bg-green" : "bg-line-strong"}`} aria-pressed={v}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${v ? "left-[18px]" : "left-0.5"}`} />
                </button>
              </label>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
