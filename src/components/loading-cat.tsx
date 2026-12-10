"use client";

import { useT } from "@/lib/i18n";
import { Cat } from "./brand";

/** The hopping-cat loading screen from the Branding page. */
export function LoadingCat({ what = "lesson", overlay = false }: { what?: "lesson" | "project"; overlay?: boolean }) {
  const t = useT();
  return (
    <div className={`${overlay ? "fixed inset-0 z-[70]" : "min-h-screen"} fade-in flex flex-col items-center justify-center bg-mist`}>
      <div className="relative h-[150px] w-[340px] overflow-hidden">
        <div className="cat-hop absolute bottom-[14px] left-1/2 -ml-[50px]">
          <Cat mood="focused" size={100} />
        </div>
        <div className="absolute bottom-[10px] left-1/2 h-[26px] w-[26px] -translate-x-1/2 rounded-[5px] bg-line-strong" />
        <div className="absolute bottom-[8px] left-0 right-0 h-[3px] rounded bg-line" />
        <div className="ground absolute bottom-0 left-0 right-0 h-[3px]" />
      </div>
      <h2 className="mt-8 text-[22px] font-semibold text-navy">
        {t(`loading.${what}`)}
        <span className="dot1">.</span>
        <span className="dot2">.</span>
        <span className="dot3">.</span>
      </h2>
      <p className="mt-3 text-[15px] text-ink-muted">{t("loading.tip")}</p>
    </div>
  );
}
