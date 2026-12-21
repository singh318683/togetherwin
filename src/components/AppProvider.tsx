"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { pickAutoChallenge } from "@/data/challenges";
import {
  cheerRequest,
  claimChallengeRequest,
  completeChallengeRequest,
  createGroupRequest,
  fetchGroup,
  joinGroupRequest,
  leaveGroupRequest,
  reactRequest,
  removeMemberRequest,
  syncGroupRequest,
  updateGroupRequest,
} from "@/lib/api";
import { EMPTY_STATE, loadLocalState, saveLocalState } from "@/lib/client-store";
import {
  applyCheer,
  applyClaim,
  applyCompletion,
  applyGroupSettings,
  applyLeaveGroup,
  applyReaction,
  applyRemoveMember,
  createGroup,
  createMember,
  customChallenge,
  findMember,
  mergeGroups,
} from "@/lib/game";
import { groupCountdownMs, groupDayId, normalizeGroup } from "@/lib/group";
import { saveLocale, t, type UiKey } from "@/lib/i18n";
import { generateInviteCode, normalizeInviteCode } from "@/lib/invite";
import type {
  AppState,
  Challenge,
  ChallengeSource,
  Group,
  Locale,
  Member,
  Pillar,
  ReactionEmoji,
  Session,
} from "@/lib/types";

interface Celebration {
  points: number;
  streak: number;
  badges: string[];
}

interface AppContextValue {
  ready: boolean;
  state: AppState;
  now: Date;
  dayId: string;
  countdownMs: number;
  group: Group | null;
  member: Member | null;
  celebration: Celebration | null;
  createdGroup: Group | null;
  error: string | null;
  clearError: () => void;
  dismissCelebration: () => void;
  dismissCreatedGroup: () => void;
  locale: Locale;
  t: (key: UiKey, vars?: Record<string, string | number>) => string;
  setLocale: (locale: Locale) => void;
  createFamily: (input: {
    groupName: string;
    memberName: string;
    avatar: string;
  }) => Promise<Group | null>;
  joinFamily: (input: {
    code: string;
    memberName: string;
    avatar: string;
  }) => Promise<boolean>;
  rejoinFamily: (code: string, memberId: string) => Promise<boolean>;
  lookupGroup: (code: string) => Promise<Group | null>;
  switchGroup: (code: string) => void;
  leaveGroup: () => Promise<void>;
  updateGroupSettings: (input: {
    name?: string;
    timeZone?: string;
    resetHour?: number;
  }) => Promise<boolean>;
  removeMember: (memberId: string) => Promise<boolean>;
  drawAutoChallenge: () => Challenge;
  lockChallenge: (challenge: Challenge, source: ChallengeSource) => Promise<boolean>;
  completeToday: () => Promise<void>;
  cheer: (toMemberId: string) => Promise<void>;
  react: (toMemberId: string, emoji: ReactionEmoji) => Promise<void>;
  makeCustomChallenge: (input: {
    title: string;
    description: string;
    pillar: Pillar;
    points: number;
  }) => Challenge;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<AppState>(EMPTY_STATE);
  const [clock, setClock] = useState(0);
  const ready = hydrated && clock > 0;
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const [createdGroup, setCreatedGroup] = useState<Group | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const local = loadLocalState();
    const frame = window.requestAnimationFrame(() => {
      setState(local);
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveLocalState(state);
  }, [ready, state]);

  useEffect(() => {
    const update = () => setClock(Date.now());
    const frame = window.requestAnimationFrame(update);
    const id = window.setInterval(update, 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(id);
    };
  }, []);

  const now = useMemo(() => new Date(clock), [clock]);
  const group = state.session ? state.groups[state.session.groupCode] ?? null : null;
  const member = group && state.session ? findMember(group, state.session.memberId) ?? null : null;
  const dayId = groupDayId(group, now);
  const countdownMs = groupCountdownMs(group, now);

  const persistGroup = useCallback((nextGroup: Group, session?: Session | null) => {
    const normalized = normalizeGroup(nextGroup);
    setState((current) => {
      const nextSession = session === undefined ? current.session : session;
      const memberships = { ...current.memberships };
      if (nextSession) {
        memberships[nextSession.groupCode] = nextSession.memberId;
      }
      return {
        ...current,
        session: nextSession,
        memberships,
        groups: { ...current.groups, [normalized.code]: normalized },
      };
    });
  }, []);

  const refreshGroup = useCallback(async (code: string) => {
    try {
      const remote = await fetchGroup(code, new Date().toISOString());
      if (!remote) return;
      setState((current) => {
        const merged = mergeGroups(current.groups[code], remote);
        if (!merged) return current;
        const session = current.session;
        const memberships = { ...current.memberships };
        let nextSession = session;
        if (session?.groupCode === code && !merged.members.some((item) => item.id === session.memberId)) {
          const fallback = Object.keys(memberships).find(
            (item) => item !== code && current.groups[item]?.members.some((person) => person.id === memberships[item]),
          );
          delete memberships[code];
          nextSession = fallback
            ? { groupCode: fallback, memberId: memberships[fallback] }
            : null;
        }
        return {
          ...current,
          session: nextSession,
          memberships,
          groups: { ...current.groups, [code]: merged },
        };
      });
    } catch {
      // Local persistence keeps the app usable offline or on a cold serverless instance.
    }
  }, []);

  useEffect(() => {
    if (!ready || !state.session) return;
    const code = state.session.groupCode;
    const timer = window.setTimeout(() => {
      void refreshGroup(code);
    }, 0);
    const poll = window.setInterval(() => {
      void refreshGroup(code);
    }, 15000);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(poll);
    };
  }, [ready, refreshGroup, state.session]);

  const createFamily = useCallback(
    async (input: { groupName: string; memberName: string; avatar: string }) => {
      setError(null);
      try {
        const created = await createGroupRequest({
          name: input.groupName,
          memberName: input.memberName,
          avatar: input.avatar,
        });
        persistGroup(created.group, {
          groupCode: created.group.code,
          memberId: created.memberId,
        });
        setCreatedGroup(created.group);
        return created.group;
      } catch {
        const founder = createMember(input.memberName, input.avatar);
        const code = generateInviteCode(Object.keys(state.groups));
        const localGroup = createGroup(input.groupName, code, founder);
        persistGroup(localGroup, { groupCode: code, memberId: founder.id });
        try {
          await syncGroupRequest(localGroup);
        } catch {
          // Local create still works for this device.
        }
        setCreatedGroup(localGroup);
        return localGroup;
      }
    },
    [persistGroup, state.groups],
  );

  const lookupGroup = useCallback(async (code: string) => {
    const normalized = normalizeInviteCode(code);
    try {
      const remote = await fetchGroup(normalized);
      if (remote) return normalizeGroup(remote);
    } catch {
      // Fall through to any local copy.
    }
    const local = state.groups[normalized];
    return local ? normalizeGroup(local) : null;
  }, [state.groups]);

  const joinFamily = useCallback(
    async (input: { code: string; memberName: string; avatar: string }) => {
      setError(null);
      const code = normalizeInviteCode(input.code);
      try {
        const joined = await joinGroupRequest({
          code,
          memberName: input.memberName,
          avatar: input.avatar,
        });
        persistGroup(joined.group, {
          groupCode: joined.group.code,
          memberId: joined.memberId,
        });
        setCreatedGroup(null);
        return true;
      } catch (caught) {
        const local = state.groups[code];
        if (!local) {
          setError(caught instanceof Error ? caught.message : "Could not join that group");
          return false;
        }
        const existingId = state.memberships[code];
        if (existingId && local.members.some((item) => item.id === existingId)) {
          persistGroup(local, { groupCode: code, memberId: existingId });
          setCreatedGroup(null);
          return true;
        }
        const newMember = createMember(input.memberName, input.avatar);
        const next = { ...local, members: [...local.members, newMember] };
        persistGroup(next, { groupCode: code, memberId: newMember.id });
        try {
          await syncGroupRequest(next);
        } catch {
          // Local join still works for this device.
        }
        setCreatedGroup(null);
        return true;
      }
    },
    [persistGroup, state.groups, state.memberships],
  );

  const rejoinFamily = useCallback(
    async (codeInput: string, memberId: string) => {
      setError(null);
      const code = normalizeInviteCode(codeInput);
      try {
        const joined = await joinGroupRequest({ code, memberId });
        persistGroup(joined.group, { groupCode: joined.group.code, memberId });
        setCreatedGroup(null);
        return true;
      } catch (caught) {
        const local = state.groups[code];
        if (local?.members.some((item) => item.id === memberId)) {
          persistGroup(local, { groupCode: code, memberId });
          setCreatedGroup(null);
          return true;
        }
        setError(caught instanceof Error ? caught.message : "Could not reconnect");
        return false;
      }
    },
    [persistGroup, state.groups],
  );

  const switchGroup = useCallback(
    (code: string) => {
      const nextGroup = state.groups[code];
      const memberId = state.memberships[code];
      if (!nextGroup || !memberId) return;
      persistGroup(nextGroup, { groupCode: code, memberId });
      setCreatedGroup(null);
    },
    [persistGroup, state.groups, state.memberships],
  );

  const setLocale = useCallback((locale: Locale) => {
    saveLocale(locale);
    setState((current) => ({ ...current, locale }));
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "hi" ? "hi" : "en";
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = state.locale === "hi" ? "hi" : "en";
  }, [ready, state.locale]);

  const leaveGroup = useCallback(async () => {
    if (!group || !member) {
      setState((current) => ({ ...current, session: null }));
      return;
    }
    const leavingCode = group.code;
    try {
      await leaveGroupRequest({ code: leavingCode, memberId: member.id });
    } catch {
      // Still leave on this device.
    }
    setState((current) => {
      const groups = { ...current.groups };
      const memberships = { ...current.memberships };
      const local = groups[leavingCode];
      if (local) {
        groups[leavingCode] = applyLeaveGroup(local, member.id);
      }
      delete memberships[leavingCode];
      const fallback = Object.keys(memberships).find((code) => groups[code]);
      return {
        ...current,
        groups,
        memberships,
        session: fallback
          ? { groupCode: fallback, memberId: memberships[fallback] }
          : null,
      };
    });
    setCreatedGroup(null);
  }, [group, member]);

  const updateGroupSettings = useCallback(
    async (input: { name?: string; timeZone?: string; resetHour?: number }) => {
      if (!group || !member) return false;
      setError(null);
      const local = applyGroupSettings(group, member.id, input);
      persistGroup(local);
      try {
        const remote = await updateGroupRequest({
          code: group.code,
          actorId: member.id,
          ...input,
        });
        persistGroup(mergeGroups(local, remote) ?? remote);
        return true;
      } catch (caught) {
        try {
          await syncGroupRequest(local);
          return true;
        } catch {
          setError(caught instanceof Error ? caught.message : "Could not save settings");
          return false;
        }
      }
    },
    [group, member, persistGroup],
  );

  const removeMember = useCallback(
    async (memberId: string) => {
      if (!group || !member) return false;
      setError(null);
      try {
        const local = applyRemoveMember(group, member.id, memberId);
        persistGroup(local);
        try {
          const remote = await removeMemberRequest({
            code: group.code,
            actorId: member.id,
            memberId,
          });
          persistGroup(remote);
        } catch {
          await syncGroupRequest(local);
        }
        return true;
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Could not remove member");
        return false;
      }
    },
    [group, member, persistGroup],
  );

  const drawAutoChallenge = useCallback(() => {
    return pickAutoChallenge(group?.recentChallengeIds ?? []);
  }, [group?.recentChallengeIds]);

  const lockChallenge = useCallback(
    async (challenge: Challenge, source: ChallengeSource) => {
      if (!group || !member) return false;
      const localResult = applyClaim(group, dayId, member, challenge, source);
      persistGroup(localResult.group);
      try {
        const remote = await claimChallengeRequest({
          code: group.code,
          memberId: member.id,
          dayId,
          challenge,
          source,
          nowIso: now.toISOString(),
        });
        persistGroup(mergeGroups(localResult.group, remote.group) ?? remote.group);
        return remote.claimed;
      } catch {
        return localResult.claimed;
      }
    },
    [dayId, group, member, now, persistGroup],
  );

  const completeToday = useCallback(async () => {
    if (!group || !member) return;
    const previousBadges = member.badges;
    const localResult = applyCompletion(group, member.id, dayId);
    persistGroup(localResult.group);
    if (!localResult.alreadyDone && localResult.member) {
      setCelebration({
        points: localResult.pointsEarned,
        streak: localResult.member.streak,
        badges: localResult.member.badges.filter((id) => !previousBadges.includes(id)),
      });
    }
    try {
      const remote = await completeChallengeRequest({
        code: group.code,
        memberId: member.id,
        dayId,
        nowIso: now.toISOString(),
      });
      persistGroup(mergeGroups(localResult.group, remote.group) ?? remote.group);
    } catch {
      try {
        await syncGroupRequest(localResult.group);
      } catch {
        // Local completion is enough for this device.
      }
    }
  }, [dayId, group, member, now, persistGroup]);

  const cheer = useCallback(
    async (toMemberId: string) => {
      if (!group || !member) return;
      const localResult = applyCheer(group, member.id, toMemberId, dayId);
      persistGroup(localResult.group);
      try {
        const remote = await cheerRequest({
          code: group.code,
          fromMemberId: member.id,
          toMemberId,
          dayId,
        });
        persistGroup(mergeGroups(localResult.group, remote.group) ?? remote.group);
      } catch {
        // Keep the local cheer.
      }
    },
    [dayId, group, member, persistGroup],
  );

  const react = useCallback(
    async (toMemberId: string, emoji: ReactionEmoji) => {
      if (!group || !member) return;
      const localResult = applyReaction(group, member.id, toMemberId, dayId, emoji);
      persistGroup(localResult.group);
      try {
        const remote = await reactRequest({
          code: group.code,
          fromMemberId: member.id,
          toMemberId,
          dayId,
          emoji,
        });
        persistGroup(mergeGroups(localResult.group, remote.group) ?? remote.group);
      } catch {
        try {
          await syncGroupRequest(localResult.group);
        } catch {
          // Keep the local reaction.
        }
      }
    },
    [dayId, group, member, persistGroup],
  );

  const makeCustomChallenge = useCallback(
    (input: {
      title: string;
      description: string;
      pillar: Pillar;
      points: number;
    }) => customChallenge(input),
    [],
  );

  const value: AppContextValue = {
    ready,
    state,
    now,
    dayId,
    countdownMs,
    group,
    member,
    celebration,
    createdGroup,
    error,
    clearError: () => setError(null),
    dismissCelebration: () => setCelebration(null),
    dismissCreatedGroup: () => setCreatedGroup(null),
    locale: state.locale,
    t: (key, vars) => t(state.locale, key, vars),
    setLocale,
    createFamily,
    joinFamily,
    rejoinFamily,
    lookupGroup,
    switchGroup,
    leaveGroup,
    updateGroupSettings,
    removeMember,
    drawAutoChallenge,
    lockChallenge,
    completeToday,
    cheer,
    react,
    makeCustomChallenge,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used within AppProvider");
  return value;
}
