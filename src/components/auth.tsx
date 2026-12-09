"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { Logo } from "./brand";
import { Soon } from "./soon";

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

/** Rwandan mobile numbers: 9 digits starting with 7, spaces allowed (the +250 prefix is shown separately). */
export const PHONE = "\\s*0?7[2389]( ?[0-9]){7}\\s*";

const FIELD = "h-12 w-full rounded-[10px] border border-line-strong bg-white px-3.5 text-[15px] text-navy outline-none placeholder:text-[#757575] focus:border-green focus:ring-2 focus:ring-green/15";
const SIDEBAR_SUN =
  "radial-gradient(circle 818px at 420px 702px, #ffe07a 0%, #ffd356 7%, #ffc531 14%, #fcd260 21%, #f9de8f 28%, #f6ebbd 35%, #f3f7ec 42%, #eef4e8 100%)";

/** Sign up and Log in, as designed in the Figma file. */
export function AuthScreen({ mode }: { mode: "signup" | "login" }) {
  const router = useRouter();
  const [via, setVia] = useState<"phone" | "email">("phone");
  const [learnIn, setLearnIn] = useState<"rw" | "en">("rw");
  const [agree, setAgree] = useState(false);
  const signup = mode === "signup";

  return (
    <div className="grid min-h-screen bg-mist lg:grid-cols-[600px_1fr]">
      <div className="relative hidden overflow-hidden px-14 py-12 lg:block" style={{ background: SIDEBAR_SUN }}>
        <Logo />
        <h1 className="pt-16 font-display text-[40px] leading-[1.12] text-navy">
          Learn it.
          <br />
          <span className="text-green">Earn</span> from it.
        </h1>
        <p className="max-w-[420px] pt-4 text-[16px] leading-[1.6] text-navy-soft">Iga. Kora. Tera imbere. Video lessons from Rwanda&apos;s best teachers, with real feedback on everything you make.</p>
        <ul className="flex flex-col gap-3 pt-7">
          {["Every course for one monthly price", "Download lessons to watch offline", "A portfolio you can send to clients"].map((x) => (
            <li key={x} className="flex items-center gap-2.5 text-[15px] text-navy">
              <span className="flex size-[26px] items-center justify-center rounded-full bg-green text-white">
                <Check size={13} strokeWidth={3} />
              </span>
              {x}
            </li>
          ))}
        </ul>
        <svg className="absolute bottom-0 left-0" width="600" height="140" viewBox="0 0 600 140" aria-hidden>
          <path d="M0 52 C90 16 180 10 262 42 C330 14 430 6 600 40 V140 H0Z" fill="var(--color-green)" />
          <path d="M0 96 C110 72 220 72 320 92 C410 74 510 72 600 84 V140 H0Z" fill="var(--color-green-dark)" />
        </svg>
      </div>

      <div className="flex flex-col items-center justify-center px-5 py-10 lg:p-10">
        <div className="flex w-full max-w-[440px] lg:hidden">
          <Logo />
        </div>
        <form
          className="mt-6 flex w-full max-w-[440px] flex-col gap-5 lg:mt-0"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/my-courses");
          }}
        >
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-sage p-1 text-[15px]" role="tablist" aria-label="Sign up or log in">
            <Link href="/signup" role="tab" aria-selected={signup} className={`flex h-11 items-center justify-center rounded-[9px] ${signup ? "bg-white font-semibold text-navy" : "font-medium text-navy-soft hover:text-navy"}`}>
              Sign up
            </Link>
            <Link href="/login" role="tab" aria-selected={!signup} className={`flex h-11 items-center justify-center rounded-[9px] ${!signup ? "bg-white font-semibold text-navy" : "font-medium text-navy-soft hover:text-navy"}`}>
              Log in
            </Link>
          </div>

          <div>
            <h2 className="text-[26px] font-semibold text-navy">{signup ? "Create your account" : "Welcome back"}</h2>
            <p className="pt-1 text-[16px] text-ink-muted">{signup ? "Start learning today. It takes under a minute." : "Log in to pick up where you left off."}</p>
          </div>

          <button type="button" onClick={() => router.push("/my-courses")} className="flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] border border-line-strong bg-white text-[15px] font-medium text-navy transition-colors hover:bg-mist">
            <GoogleG /> Continue with Google
          </button>
          <div className="flex items-center gap-3 text-[14px] text-ink-muted">
            <span className="h-px flex-1 bg-line-strong" /> or <span className="h-px flex-1 bg-line-strong" />
          </div>

          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Use phone or email">
            {(["phone", "email"] as const).map((v) => (
              <button
                type="button"
                key={v}
                role="radio"
                aria-checked={via === v}
                onClick={() => setVia(v)}
                className={`h-10 rounded-full text-[16px] ${via === v ? "border-2 border-green bg-green-wash font-semibold text-navy" : "border border-line-strong bg-white font-medium text-navy-soft"}`}
              >
                {v === "phone" ? "Phone number" : "Email"}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3.5 pb-4 lg:min-h-[482px]">
            {signup && (
              <label className="flex flex-col gap-1.5">
                <span className="text-[15px] font-semibold text-navy">Full name</span>
                <input className={FIELD} name="name" required minLength={2} placeholder="Uwase Mutoni" autoComplete="name" />
              </label>
            )}

            {via === "phone" ? (
              <label className="flex flex-col gap-1.5">
                <span className="text-[15px] font-semibold text-navy">Phone number</span>
                <div className="flex gap-2">
                  <span className="flex h-[50px] items-center rounded-[10px] border border-line-strong bg-white px-3 text-[15px] text-navy">+250</span>
                  <input className={FIELD} name="phone" required inputMode="tel" pattern={PHONE} title="A Rwandan mobile number, for example 788 123 456" placeholder="78X XXX XXX" autoComplete="tel-national" />
                </div>
                <span className="text-[14px] text-ink-muted">We&apos;ll text you a 6-digit code to confirm it&apos;s you.</span>
              </label>
            ) : (
              <label className="flex flex-col gap-1.5">
                <span className="text-[15px] font-semibold text-navy">Email</span>
                <input className={FIELD} name="email" required type="email" placeholder="you@example.com" autoComplete="email" />
              </label>
            )}

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[15px] font-semibold text-navy">
                <label htmlFor={`${mode}-password`}>Password</label>
                {!signup && (
                  <Soon what="Password reset" className="font-medium text-green hover:underline">
                    Forgot password?
                  </Soon>
                )}
              </div>
              <input id={`${mode}-password`} className={FIELD} name="password" required minLength={signup ? 8 : undefined} type="password" placeholder={signup ? "At least 8 characters" : "Your password"} autoComplete={signup ? "new-password" : "current-password"} />
            </div>

            {signup && (
              <>
                <div className="flex flex-col gap-1.5">
                  <span id="learn-in" className="text-[15px] font-semibold text-navy">Learn in</span>
                  <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="learn-in">
                    {(
                      [
                        ["rw", "Kinyarwanda"],
                        ["en", "English"],
                      ] as const
                    ).map(([l, label]) => (
                      <button
                        type="button"
                        key={l}
                        role="radio"
                        aria-checked={learnIn === l}
                        onClick={() => setLearnIn(l)}
                        className={`flex h-11 items-center gap-2 rounded-[10px] px-3 text-[16px] text-navy ${learnIn === l ? "border-2 border-green bg-green-wash" : "border border-line-strong bg-white"}`}
                      >
                        <span className={`ml-1 flex size-[13px] items-center justify-center rounded-full border bg-white ${learnIn === l ? "border-green" : "border-[#767676]"}`}>
                          {learnIn === l && <span className="size-[7px] rounded-full bg-green" />}
                        </span>
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="flex items-center gap-2.5 text-[15px] leading-[1.5] text-navy-soft">
                  <input type="checkbox" name="agree" required checked={agree} onChange={(e) => setAgree(e.target.checked)} className="ml-1 size-[18px] accent-green" />
                  <span>
                    I agree to the <Soon what="Terms &amp; Conditions" className="font-medium text-green underline-offset-2 hover:underline">Terms</Soon> and{" "}
                    <Soon what="The privacy policy" className="font-medium text-green underline-offset-2 hover:underline">Privacy Policy</Soon>
                  </span>
                </label>
              </>
            )}

            <button className="mt-1 h-[52px] w-full rounded-[10px] bg-yellow text-[16px] font-semibold text-navy transition-colors hover:bg-yellow-hover">{signup ? "Create account" : "Log in"}</button>
          </div>

          <p className="text-center text-[16px] text-ink-muted">
            {signup ? "Already have an account? " : "New to e-kosi? "}
            <Link href={signup ? "/login" : "/signup"} className="font-semibold text-green underline">
              {signup ? "Log in" : "Create an account"}
            </Link>
          </p>
          <p className="text-center text-[14px] text-ink-muted">
            Want to teach on e-kosi?{" "}
            <Link href="/teach" className="text-green hover:underline">
              Apply here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
