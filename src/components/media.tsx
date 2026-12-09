import { PEOPLE, px } from "@/lib/photos";
import { SafeImg } from "./safe-img";

export type Tone = "navy" | "yellow" | "sage" | "green" | "pale" | "white";

const TONES: Record<Tone, { bg: string; fg: string }> = {
  navy: { bg: "var(--color-navy)", fg: "#9FB5A8" },
  yellow: { bg: "var(--color-yellow)", fg: "#5A3E00" },
  sage: { bg: "#E3EBDD", fg: "#5B6B62" },
  green: { bg: "var(--color-green)", fg: "rgba(255,255,255,0.8)" },
  pale: { bg: "#C6E3B8", fg: "var(--color-green-dark)" },
  white: { bg: "#FFFFFF", fg: "#5B6B62" },
};

/**
 * Placeholder box exactly as in the Figma file: a flat colour with a bracketed label,
 * e.g. "[Course image]". Real photos and video replace these later.
 */
export function Media({
  tone = "sage",
  label,
  corner = false,
  className = "",
  children,
}: {
  tone?: Tone;
  /** Shown in brackets, e.g. "Course image" renders as "[Course image]". */
  label?: string;
  /** Put the label in the top-left corner instead of the centre (used on video frames). */
  corner?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const t = TONES[tone];
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative "}overflow-hidden ${className}`} style={{ background: t.bg, color: t.fg }}>
      {label && (
        <span className={`absolute text-[14px] ${corner ? "left-3 top-3" : "inset-0 flex items-center justify-center px-3 text-center"}`}>[{label}]</span>
      )}
      {children}
    </div>
  );
}

export function Avatar({ initials, size = 36, tone = "sage" }: { initials: string; size?: number; tone?: "sage" | "yellow" | "green" }) {
  if (PEOPLE[initials])
    return (
      <SafeImg
        src={px(PEOPLE[initials])}
        alt={`Photo of ${initials}`}
        loading="lazy"
        decoding="async"
        width={size}
        height={size}
        className="inline-block shrink-0 rounded-full bg-sage object-cover"
        style={{ width: size, height: size, objectPosition: "center 25%" }}
        fallback={<Initials initials={initials} size={size} tone={tone} />}
      />
    );
  return <Initials initials={initials} size={size} tone={tone} />;
}

function Initials({ initials, size, tone }: { initials: string; size: number; tone: "sage" | "yellow" | "green" }) {
  const cls = tone === "yellow" ? "bg-yellow-soft text-yellow-ink" : tone === "green" ? "bg-green text-white" : "bg-sage text-green";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${cls}`} style={{ width: size, height: size, fontSize: size * 0.33 }}>
      {initials}
    </span>
  );
}

export function Progress({ value, className = "", tone = "green", height = 6 }: { value: number; className?: string; tone?: "green" | "yellow"; height?: number }) {
  return (
    <div className={`w-full overflow-hidden rounded-full bg-sage ${className}`} style={{ height }}>
      <div className={`h-full rounded-full ${tone === "yellow" ? "bg-yellow" : "bg-green"}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
