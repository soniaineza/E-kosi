import { Clapperboard, LayoutGrid, ShoppingBag, Scissors, Palette, Calculator } from "lucide-react";
import type { Category } from "@/lib/data";
import { PEOPLE, SCENES, px } from "@/lib/photos";
import { SafeImg } from "./safe-img";

/** "relative" unless the caller already positions the box absolutely. */
const pos = (className: string) => (/\b(absolute|fixed)\b/.test(className) ? "" : "relative");

/** A cropped photo filling its box. Plain img: Pexels already serves the size we ask for. */
export function Photo({ id, alt = "", className = "", position = "center" }: { id: string; w: number; h?: number; alt?: string; className?: string; position?: string }) {
  return (
    <SafeImg src={px(id)} alt={alt} loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover ${className}`} style={{ objectPosition: position }} />
  );
}

/**
 * Illustrations that stand in for real photos and footage until 10 Bitz supplies them.
 * Everything is drawn in the brand palette so the demo reads as finished, not as a wireframe.
 */

const COVER_TONES = {
  yellow: { bg: "var(--color-yellow)", hill1: "#F2B21C", hill2: "#E2A10F", ink: "var(--color-navy)", sun: "#FFE07A" },
  green: { bg: "var(--color-green)", hill1: "#196A41", hill2: "var(--color-green-dark)", ink: "#FFE07A", sun: "#3E9B5F" },
  navy: { bg: "var(--color-navy)", hill1: "#1B3150", hill2: "#22406A", ink: "var(--color-yellow)", sun: "#2A4B78" },
  sage: { bg: "#E3EBDD", hill1: "#D3E0CA", hill2: "#C6E3B8", ink: "var(--color-green)", sun: "#F3F7EC" },
  pale: { bg: "#C6E3B8", hill1: "#B2D7A1", hill2: "#8CC67A", ink: "var(--color-green-dark)", sun: "#E8F3E4" },
} as const;
export type ArtTone = keyof typeof COVER_TONES;

const ICONS: Record<string, typeof Clapperboard> = {
  Creative: Clapperboard,
  Digital: LayoutGrid,
  Business: ShoppingBag,
  Trades: Scissors,
  Colour: Palette,
  Pricing: Calculator,
};

/** A course or project cover: brand colour, rolling hills and the category's icon. */
export function CourseArt({ category, tone = "sage", icon, compact = false, photo, className = "" }: { category?: Category | string; tone?: ArtTone; icon?: keyof typeof ICONS; compact?: boolean; photo?: string; className?: string }) {
  const t = COVER_TONES[tone];
  const Icon = ICONS[icon ?? (category as string)] ?? Clapperboard;
  if (photo)
    return (
      <div className={`${pos(className)} overflow-hidden ${className}`} style={{ background: t.bg }}>
        <Photo id={photo} w={compact ? 80 : 400} h={compact ? 80 : 300} />
      </div>
    );
  if (compact)
    return (
      <div className={`flex items-center justify-center ${className}`} style={{ background: t.bg, color: t.ink }} aria-hidden>
        <Icon size={26} strokeWidth={1.5} />
      </div>
    );
  return (
    <div className={`${pos(className)} overflow-hidden ${className}`} style={{ background: t.bg }} aria-hidden>
      <span className="absolute -right-6 -top-10 size-40 rounded-full opacity-70" style={{ background: t.sun }} />
      <svg className="absolute inset-x-0 bottom-0 h-[45%] w-full" viewBox="0 0 300 70" preserveAspectRatio="none">
        <path d="M0 30 C50 8 100 6 150 24 C200 4 250 6 300 22 V70 H0Z" fill={t.hill1} />
        <path d="M0 50 C70 36 140 36 200 46 C240 40 270 40 300 44 V70 H0Z" fill={t.hill2} />
      </svg>
      <span className="absolute left-4 top-4 flex size-11 items-center justify-center rounded-xl bg-white/90" style={{ color: tone === "yellow" ? "var(--color-navy)" : "var(--color-green)" }}>
        <Icon size={22} strokeWidth={1.75} />
      </span>
      <span className="absolute bottom-3 right-4" style={{ color: t.ink }}>
        <Icon size={46} strokeWidth={1.25} className="opacity-90" />
      </span>
    </div>
  );
}

const SKIN = ["#8D5524", "#6B3E1F", "#A0673A", "#7A4A2A", "#5C3317", "#9A5E34"];
const SHIRTS = ["var(--color-green)", "var(--color-yellow)", "var(--color-navy)", "#D40046", "#3E9B5F", "#C9901A"];

/** A simple illustrated portrait for a teacher or learner. Picks colours from the initials so each person differs. */
export function Portrait({ initials, className = "", bg = "#E3EBDD" }: { initials: string; className?: string; bg?: string }) {
  if (PEOPLE[initials])
    return (
      <div className={`${pos(className)} overflow-hidden ${className}`} style={{ background: bg }}>
        <Photo id={PEOPLE[initials]} w={240} h={240} position="center 25%" alt={`Portrait of ${initials}`} />
      </div>
    );
  const n = [...initials].reduce((a, c) => a + c.charCodeAt(0), 0);
  const skin = SKIN[n % SKIN.length];
  const shirt = SHIRTS[(n >> 1) % SHIRTS.length];
  return (
    <div className={`${pos(className)} overflow-hidden ${className}`} style={{ background: bg }} role="img" aria-label={`Portrait of ${initials}`}>
      <svg className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet">
        <path d="M14 100 C16 76 32 66 50 66 C68 66 84 76 86 100Z" fill={shirt} />
        <rect x="43" y="52" width="14" height="16" rx="5" fill={skin} />
        <ellipse cx="50" cy="40" rx="17" ry="19" fill={skin} />
        <path d="M33 36 C33 22 42 17 50 17 C60 17 68 23 67 36 C63 29 56 27 50 27 C43 27 37 29 33 36Z" fill="#1B1B1B" opacity="0.85" />
      </svg>
    </div>
  );
}

/** A video frame: Kigali hills at dusk, or a café interior for the student's edit. */
export function Scene({ variant = "dusk", className = "", children }: { variant?: "dusk" | "cafe" | "studio" | "barista"; className?: string; children?: React.ReactNode }) {
  const photo = { dusk: SCENES.kigali, cafe: SCENES.cafe, studio: SCENES.studio, barista: SCENES.barista }[variant];
  return (
    <div className={`${pos(className)} overflow-hidden bg-navy ${className}`}>
      <Photo id={photo} w={1280} h={720} />
      {children}
    </div>
  );
}

/** The illustrated versions, kept as a fallback if a photo cannot be used. */
export function IllustratedScene({ variant = "dusk", className = "", children }: { variant?: "dusk" | "cafe" | "studio"; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`${pos(className)} overflow-hidden ${className}`}>
      {variant === "dusk" && (
        <svg className="absolute inset-0 size-full" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs>
            <linearGradient id="sky-dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--color-navy)" />
              <stop offset="0.55" stopColor="#3B4A6B" />
              <stop offset="1" stopColor="#E8935A" />
            </linearGradient>
          </defs>
          <rect width="160" height="90" fill="url(#sky-dusk)" />
          <circle cx="112" cy="58" r="11" fill="var(--color-yellow)" opacity="0.9" />
          <path d="M0 62 C25 50 50 49 75 58 C100 47 130 48 160 56 V90 H0Z" fill="#1E3A2C" />
          <path d="M0 72 C35 64 70 64 100 70 C120 66 140 66 160 69 V90 H0Z" fill="#14281F" />
          {[...Array(14)].map((_, i) => (
            <rect key={i} x={8 + i * 11} y={63 - (i % 3)} width="1.4" height="1.4" fill="#FFE07A" opacity="0.8" />
          ))}
        </svg>
      )}
      {variant === "cafe" && (
        <svg className="absolute inset-0 size-full" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs>
            <radialGradient id="cafe-light" cx="0.55" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#7A4E2D" />
              <stop offset="1" stopColor="#2B1B12" />
            </radialGradient>
          </defs>
          <rect width="160" height="90" fill="url(#cafe-light)" />
          {[40, 80, 120].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="22" stroke="#1A100A" strokeWidth="0.6" />
              <path d={`M${x - 7} 28 L${x + 7} 28 L${x + 4} 22 L${x - 4} 22Z`} fill="#C9901A" />
              <circle cx={x} cy="31" r="9" fill="var(--color-yellow)" opacity="0.16" />
            </g>
          ))}
          <rect x="0" y="62" width="160" height="28" fill="#3A2416" />
          <rect x="18" y="56" width="16" height="10" rx="2" fill="#EDE3D3" />
          <path d="M34 58 C38 58 38 64 34 64" stroke="#EDE3D3" strokeWidth="1.4" fill="none" />
          <rect x="96" y="52" width="34" height="14" rx="2" fill="#5A3A24" />
          <circle cx="108" cy="52" r="5" fill="#EDE3D3" />
        </svg>
      )}
      {variant === "studio" && (
        <svg className="absolute inset-0 size-full" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect width="160" height="90" fill="var(--color-navy)" />
          <rect x="18" y="16" width="70" height="44" rx="3" fill="#1B3150" />
          <rect x="22" y="20" width="62" height="30" rx="2" fill="#2A4B78" />
          {[...Array(12)].map((_, i) => (
            <rect key={i} x={24 + i * 5} y={53 - ((i * 7) % 5)} width="3" height={2 + ((i * 7) % 5)} fill="var(--color-yellow)" opacity="0.85" />
          ))}
          <rect x="22" y="56" width="62" height="2" rx="1" fill="#3E9B5F" />
          <rect x="100" y="26" width="42" height="6" rx="3" fill="#2A4B78" />
          <rect x="100" y="38" width="32" height="6" rx="3" fill="#2A4B78" />
          <rect x="100" y="50" width="38" height="6" rx="3" fill="var(--color-green)" />
        </svg>
      )}
      {children}
    </div>
  );
}

/** Cover for a portfolio project, chosen from what the project is made of. */
export function ProjectCover({ type, tone, className = "" }: { type: "Video" | "Image" | "PDF" | "Images"; tone: ArtTone; className?: string }) {
  if (type === "Video") return <Scene variant="cafe" className={className} />;
  if (type === "PDF") return <DocArt className={className} />;
  return <CourseArt tone={tone} photo={type === "Images" ? SCENES.baskets[0] : SCENES.posterCafe} className={className} />;
}

/** A page of a document: a heading, a small table and a bar chart. */
export function DocArt({ className = "", page = 1 }: { className?: string; page?: number }) {
  return (
    <div className={`${pos(className)} overflow-hidden bg-[#E3EBDD] ${className}`} aria-hidden>
      <div className="absolute inset-x-[14%] bottom-0 top-[12%] rounded-t-md bg-white p-[6%] shadow-sm">
        <div className="h-[6%] w-1/2 rounded-sm bg-navy" />
        <div className="mt-[4%] h-[3%] w-3/4 rounded-sm bg-line-strong" />
        {page % 2 ? (
          <div className="mt-[8%] grid grid-cols-3 gap-[3%]">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`h-2 rounded-sm ${i < 3 ? "bg-green" : "bg-sage"}`} />
            ))}
          </div>
        ) : null}
        <div className="absolute inset-x-[8%] bottom-[8%] flex h-[35%] items-end gap-[6%]">
          {[40, 65, 50, 85, 70, 95].map((h, i) => (
            <div key={i} className={`flex-1 rounded-t-sm ${i === 5 ? "bg-yellow" : "bg-green"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
