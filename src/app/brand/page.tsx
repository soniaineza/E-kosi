import { Cat, LogoIcon, type CatMood } from "@/components/brand";

/** The two brand sheets from the Figma file: "Logo concept C · Play the Hills" and "10 Bitz · Cat expressions". */
const MOODS: [CatMood, string, string][] = [
  ["focused", "Focused", "Quiz: a new question appears. Also the logo."],
  ["happy", "Happy", "Quiz: correct answer, quiz passed. Also badges earned."],
  ["thinking", "Thinking", "Quiz: checking your answer. Also uploading a project."],
  ["sleepy", "Sleepy", "Quiz: no answer for a while, gentle nudge. Also loading."],
  ["surprised", "Surprised", "Quiz: answer streak or a tricky question. Also 404 and errors."],
  ["sad", "Sad", "Quiz: wrong answer, try again. Also empty states."],
];

const COLOURS = [
  ["Hill Green", "#1E7A4C", "primary"],
  ["Sun Yellow", "#FFC531", "highlight"],
  ["Deep Navy", "#13233A", "text"],
  ["Mist", "#F6F8F2", "background"],
];

export default function Brand() {
  return (
    <div className="min-h-screen bg-mist pb-24">
      <main className="mx-auto max-w-[1200px] px-4 py-12 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="eyebrow">Concept C</div>
            <h1 className="mt-1 text-[30px] font-semibold text-navy">Play the Hills</h1>
          </div>
          <p className="max-w-[470px] text-[14px] text-navy-soft">A play button rising over the thousand hills: video learning, made in Rwanda. Fresh, techy and optimistic, with a clear app-store presence.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="card flex flex-col items-center justify-center gap-4 p-12">
            <div className="flex items-center gap-5">
              <LogoIcon size={110} />
              <span className="text-[64px] font-bold leading-none text-navy">
                e<span className="text-yellow">-</span>kosi
              </span>
            </div>
            <p className="text-[18px] text-navy-soft">Learn it. Earn from it.</p>
          </div>
          <div className="grid gap-4">
            <div className="flex items-center justify-center gap-4 rounded-2xl bg-navy p-10">
              <LogoIcon size={52} />
              <span className="text-[34px] font-bold text-white">
                e<span className="text-yellow">-</span>kosi
              </span>
            </div>
            <div className="flex items-center justify-center gap-5 rounded-2xl bg-yellow p-8">
              <LogoIcon size={96} />
              <span className="text-[14px] font-semibold text-navy">
                App icon
                <br />& favicon
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-[repeat(4,1fr)_1.5fr]">
          {COLOURS.map(([n, hex, role]) => (
            <div key={hex}>
              <div className="h-16 rounded-xl border border-line" style={{ background: hex }} />
              <div className="mt-2 text-[13px] font-semibold">{n}</div>
              <div className="text-[11px] text-ink-muted">
                {hex}, {role}
              </div>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <div className="text-[11px] text-ink-muted">Plus Jakarta Sans (headings 700 to 800, body 400 to 600)</div>
            <div className="btn btn-green mt-2 w-full">Tangira kwiga →</div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[12px] font-semibold text-cat">10 Bitz</div>
            <h2 className="mt-1 text-[30px] font-semibold text-navy">The cat&apos;s expressions</h2>
          </div>
          <p className="max-w-[470px] text-[14px] text-navy-soft">
            Hidden while a lesson plays, so nothing distracts from the teacher. The cat shows up in quizzes, Duolingo-style, reacting to every answer. The small square is the tail: up when happy, flicked when startled, low when sad.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOODS.map(([m, label, use], i) => (
            <div key={m} className={`card p-6 ${i === 0 ? "border-2 border-cat" : ""}`}>
              <div className="flex justify-center py-2">
                <Cat mood={m} size={150} />
              </div>
              <div className="mt-4 text-[15px] font-semibold">{label}</div>
              <div className="mt-1 text-[12px] text-ink-muted">{use}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
