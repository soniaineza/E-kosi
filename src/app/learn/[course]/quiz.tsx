"use client";

import { useState } from "react";
import { Check, X, RotateCcw } from "lucide-react";
import { QUIZ } from "@/lib/data";

/** Pop-up quiz over the paused lesson. No cat here: the brief keeps the mascot out of lessons and quizzes. */
export function SurpriseQuiz({ lessonTitle, onSkip, onFinish, onRewatch }: { lessonTitle: string; onSkip: () => void; onFinish: (score: number) => void; onRewatch: (ts: string) => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = QUIZ[i];
  const right = picked === q.correct;

  const check = () => {
    if (picked === null) return;
    setChecked(true);
    if (right) setScore((s) => s + 1);
  };
  const next = () => {
    if (i === QUIZ.length - 1) {
      setFinished(true);
      return;
    }
    setI(i + 1);
    setPicked(null);
    setChecked(false);
  };

  return (
    <div className="fade-in absolute inset-0 z-20 flex items-center justify-center bg-navy/55 p-3 backdrop-blur-[2px]" onClick={(e) => e.stopPropagation()}>
      <div className="pop-in max-h-full w-full max-w-[560px] overflow-auto rounded-3xl bg-white shadow-2xl">
        {finished ? (
          <div className="p-8 text-center">
            <div className="font-display text-[14px] text-green">Quiz complete</div>
            <div className="mt-3 font-display text-[48px] text-navy">
              {score}/{QUIZ.length}
            </div>
            <p className="mt-2 text-[14px] text-navy-soft">{score === QUIZ.length ? "Perfect. You've got the beat." : "Nice work. Rewatch the parts you missed any time."}</p>
            <button onClick={() => onFinish(score)} className="btn btn-yellow mt-6 px-8">
              Back to the lesson
            </button>
          </div>
        ) : (
          <>
            <div className="p-6 pb-4 md:p-7 md:pb-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-[13px] text-green">Surprise quiz!</span>
                <div className="flex gap-1.5">
                  {QUIZ.map((_, k) => (
                    <span key={k} className={`h-1.5 w-6 rounded-full ${k < i ? "bg-green" : k === i ? "bg-yellow" : "bg-line"}`} />
                  ))}
                </div>
              </div>
              <div className="mt-4 text-[11px] text-ink-muted">
                Question {i + 1} of {QUIZ.length} · {lessonTitle}
              </div>
              <h3 className="mt-1 text-[18px] font-semibold leading-snug md:text-[20px]">{q.q}</h3>
              <div className="mt-4 space-y-2.5">
                {q.options.map((o, k) => {
                  const isPick = picked === k;
                  const isRight = checked && k === q.correct;
                  const isWrong = checked && isPick && !right;
                  return (
                    <button
                      key={o}
                      disabled={checked}
                      onClick={() => setPicked(k)}
                      className={`flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left text-[14px] transition ${
                        isRight ? "border-green bg-[#e8f3e4]" : isWrong ? "border-[#d40046] bg-[#fdecf1]" : isPick ? "border-green bg-[#eef4e8]" : "border-line hover:border-line-strong"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[12px] font-semibold ${
                          isRight ? "bg-green text-white" : isWrong ? "bg-[#d40046] text-white" : isPick ? "bg-green text-white" : "bg-green-tint text-green-dark"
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
                <div className={`pop-in mt-4 rounded-xl p-4 text-[13px] ${right ? "bg-[#e8f3e4]" : "bg-[#fdecf1]"}`}>
                  <div className={`font-semibold ${right ? "text-green" : "text-[#b0003a]"}`}>{right ? "Correct!" : `Not quite. The answer is ${String.fromCharCode(65 + q.correct)}.`}</div>
                  <p className="mt-1 text-navy-soft">{q.explain}</p>
                  {!right && (
                    <button onClick={() => onRewatch(q.rewatch)} className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-green">
                      <RotateCcw size={13} /> Rewatch from {q.rewatch}
                    </button>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-line px-6 py-4 md:px-7">
              <button onClick={onSkip} className="text-[13px] text-ink-muted hover:text-navy">
                Skip for now
              </button>
              {checked ? (
                <button onClick={next} className="btn btn-yellow px-7">
                  {i === QUIZ.length - 1 ? "Finish" : "Next question"}
                </button>
              ) : (
                <button onClick={check} disabled={picked === null} className={`btn btn-yellow px-7 ${picked === null ? "opacity-50" : ""}`}>
                  Check
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
