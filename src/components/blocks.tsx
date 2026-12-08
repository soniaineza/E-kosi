import { Play, Download } from "lucide-react";
import type { Block } from "@/lib/data";

const BG = { navy: "#13233A", yellow: "#FFC531", sage: "#E3EBDD", green: "#1E7A4C", pale: "#C6E3B8" } as const;
const FG = { navy: "#9FB5A8", yellow: "#5A3E00", sage: "#5B6B62", green: "rgba(255,255,255,0.75)", pale: "#155C39" } as const;
// The before/after stills in the Figma project page use these two tones.
const PAIR = [
  { bg: "#2E4A3A", fg: "#C6E3B8" },
  { bg: "#5A4632", fg: "#FFE9A8" },
];

function Box({ tone, label, ratio, center = false, children }: { tone: keyof typeof BG; label: string; ratio: string; center?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-[14px] ${ratio}`} style={{ background: BG[tone], color: FG[tone] }}>
      <span className={`absolute text-[12px] ${center ? "inset-0 flex items-center justify-center" : "left-4 top-3.5"}`}>{label}</span>
      {children}
    </div>
  );
}

/** One block in the continuous project scroll, as in the Figma project page. */
export function BlockView({ b, allowPdfDownload = true }: { b: Block; allowPdfDownload?: boolean }) {
  if (b.kind === "text") return <p className="mx-auto max-w-[680px] whitespace-pre-line py-[26px] text-center text-[17px] leading-[1.75] text-navy-soft md:text-[18px]">{b.text}</p>;

  if (b.kind === "video")
    return b.src ? (
      <video src={b.src} controls className="w-full rounded-[14px] bg-black" />
    ) : (
      <Box tone={b.tone} label={b.name} ratio="aspect-video">
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-yellow text-navy md:size-20">
            <Play size={28} fill="currentColor" />
          </span>
        </span>
      </Box>
    );

  if (b.kind === "image")
    return b.src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={b.src} alt={b.name} className="w-full rounded-[14px]" />
    ) : (
      <Box tone={b.tone} label={b.name} ratio="aspect-[4/3]" center />
    );

  if (b.kind === "pair")
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {b.names.map((n, i) => (
          <div key={n} className="flex aspect-[16/9] items-center justify-center rounded-[14px] text-[12px]" style={{ background: PAIR[i % 2].bg, color: PAIR[i % 2].fg }}>
            {n}
          </div>
        ))}
      </div>
    );

  return (
    <div className="flex flex-col items-center gap-3 rounded-[14px] border border-line-strong bg-white p-[18px]">
      <div className={`grid w-full gap-3 ${b.pages > 1 ? "sm:grid-cols-2" : ""}`}>
        {Array.from({ length: b.pages }).map((_, i) => (
          <div key={i} className="relative aspect-[1/1.3] rounded-md border border-line-strong bg-mist">
            <span className="absolute inset-0 flex items-center justify-center text-[12px] text-ink-muted">
              {b.name}, page {i + 1}
            </span>
          </div>
        ))}
      </div>
      {allowPdfDownload && (
        <a href="#" className="inline-flex items-center gap-2 text-[13px] font-semibold text-green hover:underline">
          <Download size={16} /> Download PDF
        </a>
      )}
    </div>
  );
}
