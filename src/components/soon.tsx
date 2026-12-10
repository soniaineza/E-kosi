"use client";

import { useEffect, useState } from "react";

/**
 * Controls for features the brief lists as "not designed yet" or that need real accounts
 * (legal pages, plan management, social links). Instead of a dead `href="#"`, they tell the
 * visitor plainly that the feature is not in the demo yet.
 */
const EVENT = "ekosi:soon";

/** Show a short message in the notice at the bottom of the screen. */
export function announce(message: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
}

export function announceSoon(what: string) {
  announce(`${what} is not part of this demo yet.`);
}

export function Soon({ what, className, children, ariaLabel }: { what: string; className?: string; children: React.ReactNode; ariaLabel?: string }) {
  return (
    <button type="button" className={className} aria-label={ariaLabel} onClick={() => announceSoon(what)}>
      {children}
    </button>
  );
}

/** One polite notice at the bottom of the screen, mounted once in the root layout. */
export function SoonNotice() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMsg(null), 3500);
    };
    window.addEventListener(EVENT, on);
    return () => {
      window.removeEventListener(EVENT, on);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      {msg && <div className="pop-in rounded-xl bg-navy px-4 py-3 text-[16px] text-white shadow-[0_12px_30px_rgba(19,35,58,0.3)]">{msg}</div>}
    </div>
  );
}
