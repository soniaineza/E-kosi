import { Play, Image as ImageIcon, FileText, Scissors, Sheet, ShoppingBag, Palette, Calculator, Film } from "lucide-react";

export type Tone = "navy" | "yellow" | "sage" | "green" | "white";

const TONES: Record<Tone, { bg: string; fg: string; hill1: string; hill2: string }> = {
  navy: { bg: "#13233A", fg: "#ffffff", hill1: "#1b3050", hill2: "#20395e" },
  yellow: { bg: "#FFC531", fg: "#13233A", hill1: "#ffd257", hill2: "#ffdc7a" },
  sage: { bg: "#E3EBDD", fg: "#46546A", hill1: "#d8e3d0", hill2: "#cddbc3" },
  green: { bg: "#1E7A4C", fg: "#ffffff", hill1: "#22875a", hill2: "#2a9666" },
  white: { bg: "#ffffff", fg: "#13233A", hill1: "#f2f5ee", hill2: "#e8eee2" },
};

const ICONS = {
  play: Play,
  image: ImageIcon,
  pdf: FileText,
  "edit-your-first-video": Scissors,
  "excel-and-canva": Sheet,
  "sell-on-whatsapp": ShoppingBag,
  "tailoring-side-business": Scissors,
  "colour-grading-basics": Palette,
  "pricing-your-work": Calculator,
  film: Film,
} as const;

/**
 * Placeholder artwork in brand colours, used where the real photo or video still will go.
 * Swap for real images by passing `src`.
 */
export function Media({
  tone = "sage",
  icon = "image",
  label,
  className = "",
  hills = true,
  children,
}: {
  tone?: Tone;
  icon?: keyof typeof ICONS | null;
  label?: string;
  className?: string;
  hills?: boolean;
  children?: React.ReactNode;
}) {
  const t = TONES[tone];
  const Icon = icon ? ICONS[icon] : null;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: t.bg, color: t.fg }}>
      {hills && (
        <svg className="absolute inset-x-0 bottom-0 w-full" viewBox="0 0 400 80" preserveAspectRatio="none" style={{ height: "38%" }} aria-hidden>
          <path d="M0 50 C70 20 140 20 200 48 C260 22 330 18 400 44 V80 H0Z" fill={t.hill1} />
          <path d="M0 64 C80 44 160 46 240 64 C300 52 350 50 400 58 V80 H0Z" fill={t.hill2} />
        </svg>
      )}
      {Icon && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-80">
          <Icon size={28} strokeWidth={1.6} />
          {label && <span className="text-[11px] font-medium opacity-80">{label}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

export function Avatar({ initials, size = 36, tone = "sage" }: { initials: string; size?: number; tone?: "sage" | "yellow" | "green" }) {
  const cls = tone === "yellow" ? "bg-yellow-soft text-yellow-ink" : tone === "green" ? "bg-green text-white" : "bg-green-tint text-green-dark";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${cls}`} style={{ width: size, height: size, fontSize: size * 0.33 }}>
      {initials}
    </span>
  );
}

export function Progress({ value, className = "", tone = "green" }: { value: number; className?: string; tone?: "green" | "yellow" }) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-sage ${className}`}>
      <div className={`h-full rounded-full ${tone === "yellow" ? "bg-yellow" : "bg-green"}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
