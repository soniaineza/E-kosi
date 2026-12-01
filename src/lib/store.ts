"use client";

import { useSyncExternalStore } from "react";

/** Small localStorage-backed value that stays in sync across components. */
const listeners = new Set<() => void>();

export function writeStored(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
  listeners.forEach((l) => l());
}

export function useStored(key: string): string | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      window.addEventListener("storage", cb);
      return () => {
        listeners.delete(cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
}

/** Reads a query-string flag in the browser (keeps pages static). */
export function useQueryFlag(name: string, value = "1"): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("popstate", cb);
      return () => window.removeEventListener("popstate", cb);
    },
    () => new URLSearchParams(window.location.search).get(name) === value,
    () => false,
  );
}
