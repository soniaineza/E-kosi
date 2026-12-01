import { AppNav } from "@/components/nav";
import { Cat, LogoIcon, type CatMood } from "@/components/brand";

const MOODS: [CatMood, string, string][] = [
  ["focused", "Focused", "A new question appears. Also the logo."],
  ["happy", "Happy", "Quiz passed, payment done, project published. Also badges."],
  ["thinking", "Thinking", "Checking a payment. Also uploading a project."],
  ["sleepy", "Sleepy", "No activity for a while, gentle nudge. Also loading."],
  ["surprised", "Surprised", "Answer streak or a tricky question. Also 404 and errors."],
  ["sad", "Sad", "Nothing found. Also empty states."],
];

const COLOURS = [
  ["Hill Green", "#1E7A4C", "primary"],
  ["Sun Yellow", "#FFC531", "highlight"],
  ["Deep Navy", "#13233A", "text"],
  ["Mist", "#F6F8F2", "background"],
  ["10 Bitz Crimson", "#D40046", "mascot only"],
];

export default function Brand() {
  return (
    <div className="min-h-screen bg-mist pb-24">
      <AppNav />
      <main className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
        <div className="text-[11px] font-bold uppercase tracking-wider text-cat">10 Bitz</div>
        <h1 className="mt-1 font-display text-[30px] text-navy">The cat&apos;s expressions</h1>
        <p className="mt-2 max-w-[640px] text-[14px] text-navy-soft">Hidden while a lesson or quiz is on screen, so nothing distracts from the teacher. The small square is the tail: up when happy, flicked when startled, low when sad.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOODS.map(([m, label, use]) => (
            <div key={m} className="card p-6">
              <div className="flex justify-center py-2">
                <Cat mood={m} size={150} />
              </div>
              <div className="mt-4 text-[15px] font-semibold">{label}</div>
              <div className="mt-1 text-[12px] text-ink-muted">{use}</div>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-display text-[22px] text-navy">Logo and colours</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="card flex items-center justify-center gap-5 p-10">
            <LogoIcon size={96} />
            <span className="font-display text-[48px] text-navy">
              e<span className="text-yellow">-</span>kosi
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 rounded-2xl bg-navy p-10">
            <LogoIcon size={64} />
            <span className="font-display text-[32px] text-white">e-kosi</span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
          {COLOURS.map(([n, hex, role]) => (
            <div key={hex}>
              <div className="h-20 rounded-xl border border-line" style={{ background: hex }} />
              <div className="mt-2 text-[13px] font-semibold">{n}</div>
              <div className="text-[11px] text-ink-muted">
                {hex} · {role}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-ink-muted">Headings in Orbitron, body in Poppins, hero lines in Oswald.</p>
      </main>
    </div>
  );
}
