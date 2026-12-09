import { Play, Download } from "lucide-react";
import type { Block } from "@/lib/data";
import { CourseArt, DocArt, Scene } from "./art";
import { SCENES } from "@/lib/photos";
import { Soon } from "./soon";

const IMAGE_PHOTOS: Record<string, string> = {
  "poster-still.png": SCENES.posterCafe,
  "poster-a3.png": SCENES.posterCafe,
  "poster-on-the-wall.jpg": SCENES.posterWall,
  ...Object.fromEntries(SCENES.baskets.map((id, i) => [`basket-${i + 1}.jpg`, id])),
};

// The before/after stills in the Figma project page use these two tones.
const PAIR = [
  { bg: "#2E4A3A", fg: "#C6E3B8" },
  { bg: "#5A4632", fg: "#FFE9A8" },
];

/** One block in the continuous project scroll, as in the Figma project page. */
export function BlockView({ b, allowPdfDownload = true }: { b: Block; allowPdfDownload?: boolean }) {
  if (b.kind === "text") return <p className="mx-auto max-w-[680px] whitespace-pre-line py-[26px] text-center text-[17px] leading-[1.75] text-navy-soft md:text-[18px]">{b.text}</p>;

  if (b.kind === "video")
    return b.src ? (
      <video src={b.src} controls className="w-full rounded-[14px] bg-black" />
    ) : (
      <Scene variant={b.name.includes("behind") ? "barista" : "cafe"} className="aspect-video w-full rounded-[14px]">
        <span className="absolute left-4 top-3.5 rounded-md bg-black/40 px-2 py-0.5 text-[12px] text-white">{b.name}</span>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-yellow text-navy md:size-20">
            <Play size={28} fill="currentColor" />
          </span>
        </span>
      </Scene>
    );

  if (b.kind === "image")
    return b.src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={b.src} alt={b.name} className="w-full rounded-[14px]" />
    ) : (
      <CourseArt icon={b.name.startsWith("basket") ? "Business" : "Colour"} tone={b.tone} photo={IMAGE_PHOTOS[b.name]} className="aspect-[4/3] w-full rounded-[14px]" />
    );

  if (b.kind === "pair")
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {b.names.map((n, i) => (
          <Scene key={n} variant="cafe" className="aspect-[16/9] w-full rounded-[14px]">
            {/* Before and after the colour fix: version 1 leans green, version 2 is warm. */}
            <span className="absolute inset-0" style={{ background: i === 0 ? "rgba(60,140,80,0.28)" : "rgba(255,170,60,0.08)", mixBlendMode: i === 0 ? "color" : "normal" }} />
            <span className="absolute bottom-2.5 left-3 rounded-md px-2 py-0.5 text-[11px] font-semibold" style={{ background: PAIR[i % 2].bg, color: PAIR[i % 2].fg }}>
              {i === 0 ? "Version 1" : "Version 2"}
            </span>
          </Scene>
        ))}
      </div>
    );

  return (
    <div className="flex flex-col items-center gap-3 rounded-[14px] border border-line-strong bg-white p-[18px]">
      <div className={`grid w-full gap-3 ${b.pages > 1 ? "sm:grid-cols-2" : ""}`}>
        {Array.from({ length: b.pages }).map((_, i) => (
          <DocArt key={i} page={i + 1} className="aspect-[1/1.3] rounded-md border border-line-strong" />
        ))}
      </div>
      {allowPdfDownload && (
        <Soon what="PDF download" className="inline-flex items-center gap-2 text-[13px] font-semibold text-green hover:underline">
          <Download size={16} /> Download PDF
        </Soon>
      )}
    </div>
  );
}
