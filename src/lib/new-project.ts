import type { Project } from "./data";
import { useStored, writeStored } from "./store";
import { useMemo } from "react";

const KEY = "ekosi-new-project";
export const NEW_SLUG = "my-new-project";

/** The demo keeps a project made in "Create project" in this browser only. */
export function saveNewProject(p: Project) {
  writeStored(KEY, JSON.stringify(p));
}

export function useNewProject(): Project | null {
  const raw = useStored(KEY);
  return useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as Project) : null;
    } catch {
      return null;
    }
  }, [raw]);
}
