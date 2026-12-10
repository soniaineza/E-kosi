"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronUp, ChevronDown, X, ArrowUp, Plus } from "lucide-react";
import { BlockView } from "@/components/blocks";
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

const KIND_TONE: Record<string, string> = { video: "bg-navy text-white", text: "bg-sage text-green-dark", image: "bg-yellow text-navy", pair: "bg-yellow text-navy", pdf: "bg-green text-white" };
const SELECT = "mt-1.5 h-[42px] w-full rounded-full border border-line-strong bg-white px-3 text-[16px] text-navy outline-none focus:border-green";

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
  const [madeIn, setMadeIn] = useState("Edit your first video, task 2");
  const [tags, setTags] = useState(["Cutting to music", "Colour"]);
  const [tagDraft, setTagDraft] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<"everyone" | "link">("everyone");
  const [comments, setComments] = useState(true);
  const [pdfDl, setPdfDl] = useState(false);
  const [drag, setDrag] = useState(false);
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
      madeIn: madeIn === "None" ? undefined : madeIn,
      views: "0",
      appreciations: "0",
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
    router.push(`/projects/${NEW_SLUG}`);
  };

  return (
    <div className="min-h-screen bg-mist-deep">
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="flex items-center gap-2 px-3 py-3 sm:gap-4 sm:px-4 md:px-6">
          <button onClick={() => router.back()} className="flex size-[42px] items-center justify-center rounded-lg border border-line-strong transition-colors hover:bg-mist" aria-label="Back to portfolio">
            <ChevronLeft size={18} />
          </button>
          <div className="min-w-0">
            <div className="text-[15px] font-semibold text-navy">Create project</div>
            <div className="truncate text-[14px] text-ink-muted">Draft, {blocks.length} blocks, saved just now</div>
          </div>
          <div className="ml-auto flex gap-2.5">
            <button onClick={() => go("Draft")} className="h-[46px] rounded-full border border-line-strong bg-white px-3 text-[16px] font-medium sm:px-[18px] text-navy transition-colors hover:bg-mist">
              Preview
            </button>
            <button onClick={() => go("Published")} className="h-11 rounded-full bg-yellow px-4 text-[16px] sm:px-[22px] font-semibold text-navy transition-colors hover:bg-yellow-hover">
              Publish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1304px] grid-cols-[minmax(0,1fr)] items-start gap-2 px-4 pb-14 pt-6 lg:grid-cols-[912px_392px] lg:justify-center lg:px-0">
        <div className="flex flex-col gap-3.5 lg:px-4">
          <div className="rounded-2xl bg-white px-6 py-5">
            <label className="text-[14px] font-semibold text-ink-muted" htmlFor="ptitle">
              Project title
            </label>
            <input id="ptitle" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 h-[46px] w-full border-b-2 border-line-strong bg-transparent font-display text-[22px] text-navy outline-none focus:border-green md:text-[26px]" />
          </div>

          {blocks.map((b, i) => (
            <div key={b.id} className="pop-in flex flex-col gap-2 rounded-2xl bg-white p-3">
              <div className="flex items-center gap-2 px-1">
                <span className={`rounded-[5px] px-[7px] py-[3px] text-[10px] font-bold capitalize ${KIND_TONE[b.kind] ?? "bg-navy text-white"}`}>{b.kind === "pair" ? "image" : b.kind}</span>
                <span className="truncate text-[14px] text-ink-muted">{b.kind === "text" ? "Text" : b.kind === "pair" ? b.names.join(", ") : b.name}</span>
                <div className="ml-auto flex gap-1">
                  {[
                    [ChevronUp, () => move(i, -1), "Move up"],
                    [ChevronDown, () => move(i, 1), "Move down"],
                  ].map(([I, fn, l]) => {
                    const Icon = I as typeof X;
                    return (
                      <button key={l as string} onClick={fn as () => void} className="flex size-8 items-center justify-center rounded-lg border border-line-strong bg-white hover:bg-mist" aria-label={l as string}>
                        <Icon size={14} />
                      </button>
                    );
                  })}
                  <button onClick={() => setBlocks((bs) => bs.filter((x) => x.id !== b.id))} className="flex size-8 items-center justify-center rounded-lg border border-[#f2c6d3] bg-white text-[#d40046] hover:bg-[#fdecf1]" aria-label="Remove block">
                    <X size={14} />
                  </button>
                </div>
              </div>
              {b.kind === "text" ? (
                <textarea
                  value={b.text}
                  onChange={(e) => setBlocks((bs) => bs.map((x) => (x.id === b.id ? { ...x, text: e.target.value } : x)))}
                  rows={3}
                  placeholder="Text"
                  className="w-full resize-none rounded-lg px-1.5 pb-2.5 pt-2 text-[16px] leading-[1.7] text-navy-soft outline-none focus:bg-mist"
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
            className={`flex cursor-pointer flex-col items-center gap-2.5 rounded-[18px] border-2 border-dashed px-5 py-8 text-center transition-colors ${drag ? "border-green bg-green-tint" : "border-green-soft bg-[#f3f8ef] hover:bg-green-tint"}`}
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-green text-white">
              <ArrowUp size={20} />
            </span>
            <div className="text-[17px] font-semibold text-navy">Drop files here, or click to choose</div>
            <div className="text-[15px] text-ink-muted">MP4, MOV, PDF, PNG or JPEG. Add several at once and they stack in the order you pick.</div>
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
              <button key={l} onClick={() => setBlocks((b) => [...b, make()])} className="h-10 rounded-full border border-line-strong bg-white px-4 text-[15px] font-medium text-navy hover:border-green">
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Settings */}
        <aside className="flex h-fit flex-col gap-3.5 rounded-2xl bg-white p-[18px] lg:sticky lg:top-24 lg:mr-6 lg:ml-2">
          <h2 className="text-[15px] font-semibold text-navy">Project settings</h2>
          <div>
            <div className="text-[14px] font-semibold text-ink-muted">Cover image</div>
            <label className="mt-1.5 flex h-[244px] cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border-2 border-dashed border-[#c9d3c2] bg-mist text-center transition-colors hover:border-green-soft">
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover} alt="Cover" className="h-full w-full object-cover" />
              ) : (
                <>
                  <span className="text-[15px] font-semibold text-green">Upload cover</span>
                  <span className="text-[14px] text-ink-muted">or use the first image or video frame</span>
                </>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && setCover(URL.createObjectURL(e.target.files[0]))} />
            </label>
          </div>
          <label className="block">
            <span className="text-[14px] font-semibold text-ink-muted">Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={SELECT}>
              {["Video editing"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[14px] font-semibold text-ink-muted">Made in a course? (optional)</span>
            <select value={madeIn} onChange={(e) => setMadeIn(e.target.value)} className={SELECT}>
              {["Edit your first video, task 2", "None"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div>
            <span className="text-[14px] font-semibold text-ink-muted">Tags</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <button key={t} onClick={() => setTags(tags.filter((x) => x !== t))} className="chip hover:bg-[#fdecf1] hover:text-[#b0003a]" title="Remove tag">
                  {t}
                </button>
              ))}
              {tagDraft === null ? (
                <button onClick={() => setTagDraft("")} className="flex items-center gap-1 rounded-full border border-dashed border-[#c9d3c2] px-2.5 py-1 text-[14px] text-ink-muted hover:text-navy">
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
                  <input autoFocus value={tagDraft} onChange={(e) => setTagDraft(e.target.value)} onBlur={() => setTagDraft(null)} className="w-28 rounded-full border border-green px-3 py-1 text-[14px] outline-none" />
                </form>
              )}
            </div>
          </div>
          <div>
            <span className="text-[14px] font-semibold text-ink-muted">Who can see it</span>
            {(
              [
                ["everyone", "Everyone"],
                ["link", "Only people with the link"],
              ] as const
            ).map(([v, l]) => (
              <label key={v} className="mt-1.5 flex cursor-pointer items-center gap-2.5 text-[16px] text-navy">
                <input type="radio" checked={visibility === v} onChange={() => setVisibility(v)} className="accent-green" /> {l}
              </label>
            ))}
          </div>
          <div className="flex flex-col gap-3.5">
            {(
              [
                ["Allow comments", comments, setComments],
                ["Let viewers download PDFs", pdfDl, setPdfDl],
              ] as [string, boolean, (v: boolean) => void][]
            ).map(([l, v, set]) => (
              <label key={l} className="flex cursor-pointer items-center gap-2.5 text-[16px] text-navy">
                <input type="checkbox" checked={v} onChange={() => set(!v)} className="ml-1 size-[18px] accent-green" />
                {l}
              </label>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
