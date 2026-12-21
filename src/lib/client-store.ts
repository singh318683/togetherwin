import { LEGACY_DEMO_GROUP_CODE, STORAGE_KEY } from "@/lib/constants";
import { normalizeGroup } from "@/lib/group";
import { loadLocale } from "@/lib/i18n";
import type { AppState, Group } from "@/lib/types";

export const EMPTY_STATE: AppState = {
  session: null,
  groups: {},
  memberships: {},
  locale: "en",
};

function isLegacyDemoGroup(code: string, group?: Group): boolean {
  if (code !== LEGACY_DEMO_GROUP_CODE) return false;
  if (!group) return true;
  return (
    group.name === "Demo Family" ||
    group.members.some((member) => member.id.startsWith("demo-"))
  );
}

export function loadLocalState(): AppState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const locale = loadLocale();
    if (!raw) return { ...EMPTY_STATE, locale };
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const groups = { ...(parsed.groups ?? {}) };
    const memberships = { ...(parsed.memberships ?? {}) };
    let session = parsed.session ?? null;

    for (const [code, group] of Object.entries(groups)) {
      if (isLegacyDemoGroup(code, group)) {
        delete groups[code];
        delete memberships[code];
        if (session?.groupCode === code) session = null;
      } else {
        groups[code] = normalizeGroup(group);
      }
    }

    if (session) {
      memberships[session.groupCode] = session.memberId;
      if (!groups[session.groupCode]) session = null;
    }

    return {
      session,
      groups,
      memberships,
      locale,
    };
  } catch {
    return { ...EMPTY_STATE, locale: loadLocale() };
  }
}

export function saveLocalState(state: AppState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
