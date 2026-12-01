import { Play, FileText, Download } from "lucide-react";
import { Media } from "./media";
import type { Block } from "@/lib/data";

/** Renders one project block in the continuous Behance-style scroll. */
export function BlockView({ b, allowPdfDownload = true }: { b: Block; allowPdfDownload?: boolean }) {
  if (b.kind === "text") return <p className="mx-auto max-w-[620px] whitespace-pre-line py-4 text-center text-[16px] leading-relaxed text-navy-soft">{b.text}</p>;

  if (b.kind === "video")
    return b.src ? (
      <video src={b.src} controls className="w-full rounded-2xl bg-black" />
    ) : (
      <Media tone={b.tone} icon={null} className="aspect-video w-full rounded-2xl">
        <span className="absolute left-4 top-3 text-[12px] opacity-60">{b.name}</span>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow text-navy shadow-xl">
            <Play size={24} fill="currentColor" />
          </span>
        </span>
      </Media>
    );

  if (b.kind === "image")
    return b.src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={b.src} alt={b.name} className="w-full rounded-2xl" />
    ) : (
      <Media tone={b.tone} icon="image" label={b.name} className="aspect-[4/3] w-full rounded-2xl" />
    );

  if (b.kind === "pair")
    return (
      <div className="grid grid-cols-2 gap-4">
        {b.names.map((n, i) => (
          <Media key={n} tone={i === 0 ? "sage" : "yellow"} icon="image" label={n} className="aspect-[4/3] rounded-2xl" />
        ))}
      </div>
    );

  // PDF: pages shown inline, with optional download
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: b.pages }).map((_, i) => (
          <div key={i} className="aspect-[1/1.3] rounded-2xl border border-line bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-[11px] text-ink-muted">
              <FileText size={13} /> {b.name} · page {i + 1}
            </div>
            <div className="mt-5 h-3 w-2/3 rounded bg-navy/80" />
            <div className="mt-4 space-y-2">
              {Array.from({ length: 9 }).map((__, k) => (
                <div key={k} className="h-2 rounded bg-sage" style={{ width: `${60 + ((k * 37 + i * 11) % 40)}%` }} />
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {Array.from({ length: 6 }).map((__, k) => (
                <div key={k} className={`h-6 rounded ${k % 3 === 0 ? "bg-green-pale" : "bg-mist"}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
      {allowPdfDownload && (
        <div className="mt-4 flex justify-center">
          <span className="btn btn-ghost">
            <Download size={15} /> Download PDF
          </span>
        </div>
      )}
    </div>
  );
}
