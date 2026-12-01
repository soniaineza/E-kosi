import { Play, Download } from "lucide-react";
import type { Block } from "@/lib/data";

const BG = { navy: "#13233A", yellow: "#FFC531", sage: "#E3EBDD", green: "#1E7A4C", pale: "#C6E3B8" } as const;

function Box({ tone, label, ratio, center = false, children }: { tone: keyof typeof BG; label: string; ratio: string; center?: boolean; children?: React.ReactNode }) {
  const dark = tone === "navy" || tone === "green";
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl ${ratio}`} style={{ background: BG[tone], color: dark ? "rgba(255,255,255,0.7)" : "#46546A" }}>
      <span className={`absolute text-[12px] ${center ? "inset-0 flex items-center justify-center" : "left-4 top-3"}`}>{label}</span>
      {children}
    </div>
  );
}

/** One block in the continuous project scroll, as in the Figma project page. */
export function BlockView({ b, allowPdfDownload = true }: { b: Block; allowPdfDownload?: boolean }) {
  if (b.kind === "text") return <p className="mx-auto max-w-[620px] whitespace-pre-line py-4 text-center text-[16px] leading-relaxed text-navy-soft">{b.text}</p>;

  if (b.kind === "video")
    return b.src ? (
      <video src={b.src} controls className="w-full rounded-2xl bg-black" />
    ) : (
      <Box tone={b.tone} label={b.name} ratio="aspect-video">
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow text-navy shadow-xl">
            <Play size={24} fill="currentColor" />
          </span>
        </span>
      </Box>
    );

  if (b.kind === "image")
    return b.src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={b.src} alt={b.name} className="w-full rounded-2xl" />
    ) : (
      <Box tone={b.tone} label={b.name} ratio="aspect-[4/3]" center />
    );

  if (b.kind === "pair")
    return (
      <div className="grid grid-cols-2 gap-4">
        {b.names.map((n) => (
          <Box key={n} tone="sage" label={n} ratio="aspect-[4/3]" center />
        ))}
      </div>
    );

  return (
    <div>
      <div className={`grid gap-4 ${b.pages > 1 ? "sm:grid-cols-2" : ""}`}>
        {Array.from({ length: b.pages }).map((_, i) => (
          <div key={i} className="relative aspect-[1/1.3] rounded-2xl border border-line bg-white shadow-sm">
            <span className="absolute inset-0 flex items-center justify-center text-[12px] text-ink-muted">
              {b.name} · page {i + 1}
            </span>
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
