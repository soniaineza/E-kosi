"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { QUIZ } from "@/lib/data";

/**
 * Pop-up quiz over the paused lesson, as in the Figma "Surprise quiz" frame.
 * Per the brief: a wrong answer shows the correct one and a timestamp to rewatch, and learners can skip.
 */
export function SurpriseQuiz({ lessonTitle, onSkip, onFinish }: { lessonTitle: string; onSkip: () => void; onFinish: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const q = QUIZ[i];
  const right = picked === q.correct;
  const dialog = useRef<HTMLDivElement>(null);

  // Keyboard: focus moves into the quiz when it opens, Tab stays inside it, Escape is "Skip for now".
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const before = document.activeElement as HTMLElement | null;
    el.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onSkip();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(el.querySelectorAll<HTMLElement>("button:not([disabled])"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [onSkip]);

  const next = () => {
    if (i === QUIZ.length - 1) return onFinish();
    setI(i + 1);
    setPicked(null);
    setChecked(false);
  };

  return (
    <div className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-navy/55 p-3" onClick={(e) => e.stopPropagation()}>
      <div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Surprise quiz" className="pop-in outline-none max-h-full w-full max-w-[640px] overflow-auto rounded-3xl bg-white shadow-[0_24px_60px_rgba(19,35,58,0.25)]">
        <div className="px-6 pb-6 pt-7 md:px-8">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[15px] text-green">
              Surprise quiz!
            </span>
            <div className="flex gap-1.5" aria-label={`Question ${i + 1} of ${QUIZ.length}`}>
              {QUIZ.map((_, k) => (
                <span key={k} className={`h-1.5 w-7 rounded-[3px] ${k <= i ? "bg-yellow" : "bg-sage"}`} />
              ))}
            </div>
          </div>
          <div className="pt-[22px] text-[14px] font-semibold text-ink-muted">
            Question {i + 1} of {QUIZ.length}: {lessonTitle}
          </div>
          <h3 className="pt-1.5 text-[19px] font-semibold leading-[1.35] text-navy md:text-[22px]">{q.q}</h3>
          <div className="flex flex-col gap-2.5 pt-5">
            {q.options.map((o, k) => {
              const isPick = picked === k;
              const isRight = checked && k === q.correct;
              const isWrong = checked && isPick && !right;
              return (
                <button
                  key={k}
                  aria-pressed={isPick}
                  disabled={checked}
                  onClick={() => setPicked(k)}
                  className={`flex min-h-14 w-full items-center gap-3.5 rounded-[14px] border-2 px-3.5 py-2.5 text-left text-[15px] text-navy transition-colors ${
                    isRight ? "border-green bg-[#e8f3e4]" : isWrong ? "border-[#d40046] bg-[#fdecf1]" : isPick ? "border-green bg-green-wash" : "border-line-strong bg-white hover:border-green-soft"
                  }`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-[9px] text-[16px] font-semibold ${
                      isRight ? "bg-green text-white" : isWrong ? "bg-[#d40046] text-white" : isPick ? "bg-green text-white" : "bg-green-wash text-green"
                    }`}
                  >
                    {isRight ? <Check size={14} strokeWidth={3} /> : isWrong ? <X size={14} strokeWidth={3} /> : String.fromCharCode(65 + k)}
                  </span>
                  {o}
                </button>
              );
            })}
          </div>
          {checked && (
            <div role="status" className={`pop-in mt-4 rounded-xl p-4 text-[15px] ${right ? "bg-[#e8f3e4]" : "bg-[#fdecf1]"}`}>
              <div className={`font-semibold ${right ? "text-green" : "text-[#b0003a]"}`}>{right ? "Correct" : `Correct answer: ${String.fromCharCode(65 + q.correct)}`}</div>
              <p className="mt-1 text-navy-soft">{q.explain}</p>
              {!right && <p className="mt-1 text-[14px] font-semibold text-green">Rewatch at {q.rewatch}</p>}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-sage px-6 py-[18px] md:px-8">
          <button onClick={onSkip} className="text-[16px] font-medium text-ink-muted hover:text-navy">
            Skip for now
          </button>
          {checked ? (
            <button onClick={next} className="h-12 rounded-full bg-yellow px-8 text-[15px] font-semibold text-navy transition-colors hover:bg-yellow-hover">
              Continue
            </button>
          ) : (
            <button onClick={() => picked !== null && setChecked(true)} disabled={picked === null} className="h-12 rounded-full bg-yellow px-8 text-[15px] font-semibold text-navy transition-colors hover:bg-yellow-hover disabled:cursor-not-allowed disabled:opacity-50">
              Check
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
