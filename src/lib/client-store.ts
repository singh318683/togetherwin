import { STORAGE_KEY } from "@/lib/constants";
import type { AppState } from "@/lib/types";

export const EMPTY_STATE: AppState = {
  session: null,
  groups: {},
  memberships: {},
  demoOffsetMs: 0,
  demoControlsOpen: false,
};

export function loadLocalState(): AppState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const session = parsed.session ?? null;
    const memberships = { ...(parsed.memberships ?? {}) };
    if (session) {
      memberships[session.groupCode] = session.memberId;
    }
    return {
      session,
      groups: parsed.groups ?? {},
      memberships,
      demoOffsetMs: parsed.demoOffsetMs ?? 0,
      demoControlsOpen: parsed.demoControlsOpen ?? false,
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function saveLocalState(state: AppState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
