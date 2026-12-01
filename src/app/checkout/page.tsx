"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, CreditCard, Smartphone, ShieldCheck, ArrowLeft } from "lucide-react";
import { Logo, Cat } from "@/components/brand";
import { DEMO_CONFIG, formatRwf } from "@/lib/data";

type Method = "mtn" | "airtel" | "card";

export default function Checkout() {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("mtn");
  const [stage, setStage] = useState<"choose" | "waiting" | "done">("choose");
  const price = formatRwf(DEMO_CONFIG.priceRwf);

  useEffect(() => {
    if (stage !== "waiting") return;
    const t = setTimeout(() => setStage("done"), 2600);
    return () => clearTimeout(t);
  }, [stage]);

  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-5">
          <Logo />
          <span className="flex items-center gap-1.5 text-[12px] text-ink-muted">
            <ShieldCheck size={15} className="text-green" /> Secure checkout
          </span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-8 px-5 py-10 lg:grid-cols-[1fr_380px]">
        <div className="card p-6 md:p-8">
          {stage === "choose" && (
            <div className="fade-in">
              <Link href="/signup" className="flex items-center gap-1 text-[13px] text-ink-muted">
                <ArrowLeft size={15} /> Back
              </Link>
              <h1 className="mt-4 font-display text-[26px] text-navy">Choose how to pay</h1>
              <p className="mt-1.5 text-[13px] text-ink-muted">Your plan renews each month. Cancel anytime from your account.</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["mtn", "MTN MoMo", "#FFCC00", <Smartphone key="m" size={18} />],
                    ["airtel", "Airtel Money", "#E40000", <Smartphone key="a" size={18} />],
                    ["card", "Visa / Mastercard", "#13233A", <CreditCard key="c" size={18} />],
                  ] as [Method, string, string, React.ReactNode][]
                ).map(([id, label, colour, icon]) => (
                  <button
                    key={id}
                    onClick={() => setMethod(id)}
                    className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition ${method === id ? "border-green bg-[#eef4e8]" : "border-line hover:border-line-strong"}`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white" style={{ background: colour, color: id === "mtn" ? "#13233A" : "#fff" }}>
                      {icon}
                    </span>
                    <span className="text-[13px] font-semibold">{label}</span>
                  </button>
                ))}
              </div>

              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setStage("waiting");
                }}
              >
                {method === "card" ? (
                  <>
                    <label className="block">
                      <span className="text-[12px] font-semibold">Name on card</span>
                      <input className="input mt-1.5" placeholder="Uwase Mutoni" />
                    </label>
                    <label className="block">
                      <span className="text-[12px] font-semibold">Card number</span>
                      <input className="input mt-1.5" placeholder="Demo only: no card details are taken" disabled />
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input className="input" placeholder="MM / YY" disabled />
                      <input className="input" placeholder="CVC" disabled />
                    </div>
                  </>
                ) : (
                  <label className="block">
                    <span className="text-[12px] font-semibold">{method === "mtn" ? "MTN" : "Airtel"} number</span>
                    <div className="mt-1.5 flex gap-2">
                      <span className="flex items-center rounded-[10px] border border-line-strong px-3 text-[14px]">+250</span>
                      <input className="input" inputMode="tel" placeholder={method === "mtn" ? "78X XXX XXX" : "73X XXX XXX"} />
                    </div>
                    <span className="mt-1.5 block text-[11px] text-ink-muted">You&apos;ll get a prompt on your phone to approve the payment with your PIN.</span>
                  </label>
                )}
                <button className="btn btn-yellow w-full py-3.5">Pay {price}</button>
                <p className="text-center text-[11px] text-ink-muted">Investor demo: no money is taken and no details are stored.</p>
              </form>
            </div>
          )}

          {stage === "waiting" && (
            <div className="fade-in flex flex-col items-center py-10 text-center">
              <Cat mood="thinking" size={140} />
              <h2 className="mt-6 font-display text-[22px] text-navy">{method === "card" ? "Confirming your card" : "Check your phone"}</h2>
              <p className="mt-2 max-w-[340px] text-[14px] text-ink-muted">
                {method === "card" ? "This only takes a moment." : `Approve the ${price} payment with your ${method === "mtn" ? "MoMo" : "Airtel Money"} PIN.`}
              </p>
              <div className="mt-6 flex gap-1.5 text-[26px] font-bold text-green">
                <span className="dot1">.</span>
                <span className="dot2">.</span>
                <span className="dot3">.</span>
              </div>
            </div>
          )}

          {stage === "done" && (
            <div className="pop-in flex flex-col items-center py-10 text-center">
              <Cat mood="happy" size={150} />
              <h2 className="mt-6 font-display text-[24px] text-navy">You&apos;re in!</h2>
              <p className="mt-2 max-w-[360px] text-[14px] text-ink-muted">Every course is now open to you. Your plan renews next month.</p>
              <button onClick={() => router.push("/my-courses")} className="btn btn-yellow mt-7 px-8 py-3.5">
                Go to my courses
              </button>
            </div>
          )}
        </div>

        <aside className="card h-fit p-6">
          <div className="eyebrow">Monthly plan</div>
          <div className="mt-2 flex items-end gap-1">
            <span className="font-display text-[34px] text-navy">{DEMO_CONFIG.priceRwf.toLocaleString("en-GB")}</span>
            <span className="mb-1.5 text-[13px] text-ink-muted">RWF / month</span>
          </div>
          <ul className="mt-5 space-y-3 text-[13px]">
            {["Every course and learning path", "Lessons in Kinyarwanda and English", "Download lessons to watch offline", "Feedback on every task you upload", "A public portfolio you keep, even if you cancel"].map((x) => (
              <li key={x} className="flex gap-2.5">
                <Check size={16} className="mt-0.5 shrink-0 text-green" strokeWidth={3} />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-line pt-4 text-[13px]">
            <div className="flex justify-between">
              <span className="text-ink-muted">Due today</span>
              <span className="font-semibold">{price}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
