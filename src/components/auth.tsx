"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Check, ArrowLeft } from "lucide-react";
import { Logo } from "./brand";
import { LangSwitch, useLang, type Lang } from "@/lib/i18n";

function GoogleG() {
  return (
    <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function AuthScreen({ mode }: { mode: "signup" | "login" }) {
  const router = useRouter();
  const { lang, setLang } = useLang();
  const [via, setVia] = useState<"phone" | "email">("phone");
  const [step, setStep] = useState<"form" | "code">("form");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(true);
  const signup = mode === "signup";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (signup && via === "phone") setStep("code");
    else router.push(signup ? "/checkout" : "/my-courses");
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1fr_1fr]">
      {/* Left: brand panel */}
      <div className="relative hidden overflow-hidden bg-[#eef4e8] p-14 lg:block">
        <Logo />
        <h1 className="mt-20 font-display text-[44px] leading-[1.1] text-navy">
          Learn it.
          <br />
          <span className="text-green">Earn</span> from it.
        </h1>
        <p className="mt-6 max-w-[400px] text-[15px] leading-relaxed text-navy-soft">Iga. Kora. Tera imbere. Video lessons from Rwanda&apos;s best teachers, with real feedback on everything you make.</p>
        <ul className="mt-8 space-y-4">
          {["Every course for one monthly price", "Download lessons to watch offline", "A portfolio you can send to clients"].map((x) => (
            <li key={x} className="flex items-center gap-3 text-[14px] text-navy">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green text-white">
                <Check size={14} strokeWidth={3} />
              </span>
              {x}
            </li>
          ))}
        </ul>
        <div className="absolute -bottom-56 left-24 h-[520px] w-[520px] rounded-full bg-yellow/70 blur-3xl" />
      </div>

      {/* Right: form */}
      <div className="flex flex-col items-center px-5 py-8">
        <div className="flex w-full max-w-[420px] items-center justify-between lg:hidden">
          <Logo />
          <LangSwitch />
        </div>
        <div className="mt-6 w-full max-w-[420px]">
          <div className="grid grid-cols-2 rounded-xl bg-[#eef4e8] p-1 text-[14px]">
            <Link href="/signup" className={`rounded-lg py-2.5 text-center ${signup ? "bg-white font-semibold shadow-sm" : "text-navy-soft"}`}>
              Sign up
            </Link>
            <Link href="/login" className={`rounded-lg py-2.5 text-center ${!signup ? "bg-white font-semibold shadow-sm" : "text-navy-soft"}`}>
              Log in
            </Link>
          </div>

          {step === "code" ? (
            <CodeStep phone={phone} onBack={() => setStep("form")} onDone={() => router.push("/checkout")} />
          ) : (
            <form onSubmit={submit} className="fade-in">
              <h2 className="mt-8 font-display text-[26px] text-navy">{signup ? "Create your account" : "Welcome back"}</h2>
              <p className="mt-1.5 text-[13px] text-ink-muted">{signup ? "Start learning today. It takes under a minute." : "Log in to pick up where you left off."}</p>

              <button type="button" onClick={() => router.push(signup ? "/checkout" : "/my-courses")} className="btn btn-ghost mt-6 w-full py-3">
                <GoogleG /> Continue with Google
              </button>
              <div className="my-5 flex items-center gap-3 text-[11px] text-ink-muted">
                <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(["phone", "email"] as const).map((v) => (
                  <button
                    type="button"
                    key={v}
                    onClick={() => setVia(v)}
                    className={`rounded-full border py-2.5 text-[13px] font-medium ${via === v ? "border-green bg-[#eef4e8] text-navy" : "border-line-strong text-navy-soft"}`}
                  >
                    {v === "phone" ? "Phone number" : "Email"}
                  </button>
                ))}
              </div>

              {signup && (
                <label className="mt-5 block">
                  <span className="text-[12px] font-semibold">Full name</span>
                  <input className="input mt-1.5" placeholder="Uwase Mutoni" value={name} onChange={(e) => setName(e.target.value)} />
                </label>
              )}

              {via === "phone" ? (
                <label className="mt-4 block">
                  <span className="text-[12px] font-semibold">Phone number</span>
                  <div className="mt-1.5 flex gap-2">
                    <span className="flex items-center rounded-[10px] border border-line-strong px-3 text-[14px]">+250</span>
                    <input className="input" inputMode="tel" placeholder="78X XXX XXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  {signup && <span className="mt-1.5 block text-[11px] text-ink-muted">We&apos;ll text you a 6-digit code to confirm it&apos;s you.</span>}
                </label>
              ) : (
                <label className="mt-4 block">
                  <span className="text-[12px] font-semibold">Email</span>
                  <input className="input mt-1.5" type="email" placeholder="you@example.com" />
                </label>
              )}

              <label className="mt-4 block">
                <span className="flex justify-between text-[12px] font-semibold">
                  Password
                  {!signup && <span className="font-medium text-green">Forgot password?</span>}
                </span>
                <input className="input mt-1.5" type="password" placeholder={signup ? "At least 8 characters" : "Your password"} />
              </label>

              {signup && (
                <>
                  <div className="mt-4 text-[12px] font-semibold">Learn in</div>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(
                      [
                        ["rw", "Kinyarwanda"],
                        ["en", "English"],
                      ] as [Lang, string][]
                    ).map(([l, label]) => (
                      <button
                        type="button"
                        key={l}
                        onClick={() => setLang(l)}
                        className={`flex items-center gap-2 rounded-[10px] border px-3 py-2.5 text-[13px] ${lang === l ? "border-green bg-[#eef4e8]" : "border-line-strong"}`}
                      >
                        <span className={`h-3.5 w-3.5 rounded-full border-2 ${lang === l ? "border-green bg-green shadow-[inset_0_0_0_2px_white]" : "border-line-strong"}`} />
                        {label}
                      </button>
                    ))}
                  </div>
                  <label className="mt-4 flex items-center gap-2 text-[12px] text-navy-soft">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="accent-green" />
                    I agree to the <span className="font-semibold text-green">Terms</span> and <span className="font-semibold text-green">Privacy Policy</span>
                  </label>
                </>
              )}

              <button className="btn btn-yellow mt-6 w-full py-3.5" disabled={signup && !agree}>
                {signup ? "Create account" : "Log in"}
              </button>
              <p className="mt-6 text-center text-[13px] text-navy-soft">
                {signup ? "Already have an account? " : "New to e-kosi? "}
                <Link href={signup ? "/login" : "/signup"} className="font-semibold text-green">
                  {signup ? "Log in" : "Create an account"}
                </Link>
              </p>
              <p className="mt-3 text-center text-[13px] text-navy-soft">
                Want to teach on e-kosi?{" "}
                <Link href="/explore#teach" className="font-semibold text-green">
                  Apply here
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function CodeStep({ phone, onBack, onDone }: { phone: string; onBack: () => void; onDone: () => void }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const set = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[i] = d;
    setCode(next);
    if (d && i < 5) refs.current[i + 1]?.focus();
    if (next.every(Boolean)) setTimeout(onDone, 350);
  };
  return (
    <div className="fade-in">
      <button onClick={onBack} className="mt-8 flex items-center gap-1 text-[13px] text-ink-muted">
        <ArrowLeft size={15} /> Back
      </button>
      <h2 className="mt-4 font-display text-[26px] text-navy">Enter the code</h2>
      <p className="mt-1.5 text-[13px] text-ink-muted">We sent a 6-digit code to +250 {phone || "78X XXX XXX"}. For this demo, any 6 digits work.</p>
      <div className="mt-6 flex gap-2">
        {code.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={d}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => e.key === "Backspace" && !d && i > 0 && refs.current[i - 1]?.focus()}
            inputMode="numeric"
            className="input h-14 w-full text-center font-display text-[20px]"
            aria-label={`Digit ${i + 1}`}
            autoFocus={i === 0}
          />
        ))}
      </div>
      <button onClick={onDone} className="btn btn-yellow mt-6 w-full py-3.5">
        Confirm
      </button>
      <p className="mt-4 text-center text-[12px] text-ink-muted">Didn&apos;t get it? Resend in 0:45</p>
    </div>
  );
}
