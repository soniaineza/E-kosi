"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, IdCard, User, Video } from "lucide-react";
import { PublicNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import { PHONE } from "@/components/auth";
import { CATEGORIES } from "@/lib/data";

const LABEL = "flex flex-col gap-1.5 text-[16px] font-semibold text-navy";

/** Apply to teach: profile, sample lesson and ID check, as listed on the site map. Demo only. */
export default function Teach() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-mist">
      <PublicNav />
      <main className="mx-auto max-w-[720px] px-4 py-8">
        {sent ? (
          <div className="card flex flex-col items-center gap-4 p-8 text-center" role="status">
            <CheckCircle2 size={56} className="text-green" aria-hidden />
            <h1 className="type-h2 text-navy">Application sent</h1>
            <p className="type-body text-navy-soft">This is a demo, so nothing was uploaded. In the real app the e-kosi team watches your sample lesson and then answers you.</p>
            <Link href="/teach/studio" className="btn btn-green">
              See the teacher studio
            </Link>
          </div>
        ) : (
          <>
            <h1 className="type-h2 text-navy">
              Teach what you know. <span className="text-green">Earn every month.</span>
            </h1>
            <p className="type-lead mt-2 text-navy-soft">Three easy steps. You earn from how much your lessons are watched.</p>

            <form
              className="mt-6 flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                window.scrollTo(0, 0);
              }}
            >
              <Step n={1} icon={User} title="About you">
                <label className={LABEL}>
                  Full name
                  <input className="input" name="name" required minLength={2} autoComplete="name" />
                </label>
                <label className={LABEL}>
                  Phone number (+250)
                  <input className="input" name="phone" required inputMode="tel" pattern={PHONE} title="A Rwandan mobile number, for example 788 123 456" placeholder="78X XXX XXX" autoComplete="tel-national" />
                </label>
                <label className={LABEL}>
                  What do you teach?
                  <select className="input" name="category" required defaultValue="">
                    <option value="" disabled>
                      Choose one
                    </option>
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </Step>
              <Step n={2} icon={Video} title="A short sample lesson">
                <label className={LABEL}>
                  Your video (about 3 minutes)
                  <input className="input" name="sample" type="file" accept="video/*" required />
                </label>
              </Step>
              <Step n={3} icon={IdCard} title="Check your ID">
                <label className={LABEL}>
                  Photo or PDF of your national ID
                  <input className="input" name="id" type="file" accept="image/*,application/pdf" required />
                </label>
              </Step>
              <button className="btn btn-yellow">Send my application</button>
              <p className="text-center text-[15px] text-ink-muted">
                Already approved?{" "}
                <Link href="/teach/studio" className="font-semibold text-green underline">
                  Open the teacher studio
                </Link>
              </p>
            </form>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function Step({ n, icon: Icon, title, children }: { n: number; icon: typeof User; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="card flex min-w-0 flex-col gap-4 p-5">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-3" aria-hidden>
        <span className="flex size-12 items-center justify-center rounded-full bg-yellow text-navy">
          <Icon size={24} />
        </span>
        <span className="text-[19px] font-semibold text-navy">
          {n}. {title}
        </span>
      </div>
      {children}
    </fieldset>
  );
}
