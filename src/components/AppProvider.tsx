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
  resetDemoRequest,
  syncGroupRequest,
} from "@/lib/api";
import { EMPTY_STATE, loadLocalState, saveLocalState } from "@/lib/client-store";
import { DEMO_GROUP_CODE } from "@/lib/constants";
import { createDemoGroup } from "@/lib/demo";
import {
  applyCheer,
  applyClaim,
  applyCompletion,
  createGroup,
  createMember,
  customChallenge,
  findMember,
  mergeGroups,
  revertDayProgress,
} from "@/lib/game";
import { generateInviteCode, normalizeInviteCode } from "@/lib/invite";
import {
  getChallengeDayId,
  getJustAfterNextDrop,
  getMsUntilNextDrop,
} from "@/lib/ist";
import type {
  AppState,
  Challenge,
  ChallengeSource,
  Group,
  Member,
  Pillar,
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
  error: string | null;
  clearError: () => void;
  dismissCelebration: () => void;
  startDemo: () => Promise<void>;
  createFamily: (input: {
    groupName: string;
    memberName: string;
    avatar: string;
  }) => Promise<void>;
  joinFamily: (input: {
    code: string;
    memberName: string;
    avatar: string;
  }) => Promise<void>;
  switchMember: (memberId: string) => void;
  simulateReset: () => Promise<void>;
  toggleDemoControls: () => void;
  leaveGroup: () => void;
  drawAutoChallenge: () => Challenge;
  lockChallenge: (challenge: Challenge, source: ChallengeSource) => Promise<boolean>;
  completeToday: () => Promise<void>;
  cheer: (toMemberId: string) => Promise<void>;
  makeCustomChallenge: (input: {
    title: string;
    description: string;
    pillar: Pillar;
    points: number;
  }) => Challenge;
}

const AppContext = createContext<AppContextValue | null>(null);

function effectiveNow(offsetMs: number): Date {
  return new Date(Date.now() + offsetMs);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<AppState>(EMPTY_STATE);
  const [clock, setClock] = useState(0);
  const ready = hydrated && clock > 0;
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const local = loadLocalState();
    const now = effectiveNow(local.demoOffsetMs);
    const dayId = getChallengeDayId(now);
    if (!local.groups[DEMO_GROUP_CODE]) {
      local.groups[DEMO_GROUP_CODE] = createDemoGroup(dayId);
    }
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

  const now = useMemo(
    () => new Date(clock + state.demoOffsetMs),
    [clock, state.demoOffsetMs],
  );
  const dayId = getChallengeDayId(now);
  const countdownMs = getMsUntilNextDrop(now);

  const group = state.session ? state.groups[state.session.groupCode] ?? null : null;
  const member = group && state.session ? findMember(group, state.session.memberId) ?? null : null;

  const persistGroup = useCallback((nextGroup: Group, session?: Session | null) => {
    setState((current) => ({
      ...current,
      session: session === undefined ? current.session : session,
      groups: { ...current.groups, [nextGroup.code]: nextGroup },
    }));
  }, []);

  const refreshGroup = useCallback(
    async (code: string, offsetMs = state.demoOffsetMs) => {
      try {
        const remote = await fetchGroup(code, effectiveNow(offsetMs).toISOString());
        if (!remote) return;
        setState((current) => {
          const merged = mergeGroups(current.groups[code], remote);
          if (!merged) return current;
          return { ...current, groups: { ...current.groups, [code]: merged } };
        });
      } catch {
        // Local persistence keeps the demo usable offline or on a cold serverless instance.
      }
    },
    [state.demoOffsetMs],
  );

  useEffect(() => {
    if (!ready || !state.session) return;
    const code = state.session.groupCode;
    const timer = window.setTimeout(() => {
      void refreshGroup(code);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [ready, refreshGroup, state.session]);

  const startDemo = useCallback(async () => {
    const demoNow = effectiveNow(state.demoOffsetMs);
    let demo = state.groups[DEMO_GROUP_CODE] ?? createDemoGroup(getChallengeDayId(demoNow));
    try {
      const remote = await fetchGroup(DEMO_GROUP_CODE, demoNow.toISOString());
      demo = mergeGroups(demo, remote ?? undefined) ?? demo;
    } catch {
      // Keep the seeded local demo family.
    }
    persistGroup(demo, { groupCode: DEMO_GROUP_CODE, memberId: "demo-priya" });
  }, [persistGroup, state.demoOffsetMs, state.groups]);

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
      } catch {
        const founder = createMember(input.memberName, input.avatar);
        const code = generateInviteCode(Object.keys(state.groups));
        const localGroup = createGroup(input.groupName, code, founder);
        persistGroup(localGroup, { groupCode: code, memberId: founder.id });
      }
    },
    [persistGroup, state.groups],
  );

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
      } catch (caught) {
        const local = state.groups[code] ?? (code === DEMO_GROUP_CODE
          ? createDemoGroup(dayId)
          : undefined);
        if (!local) {
          setError(caught instanceof Error ? caught.message : "Could not join that group");
          return;
        }
        const newMember = createMember(input.memberName, input.avatar);
        const next = { ...local, members: [...local.members, newMember] };
        persistGroup(next, { groupCode: code, memberId: newMember.id });
        try {
          await syncGroupRequest(next);
        } catch {
          // Local join still works for this device.
        }
      }
    },
    [dayId, persistGroup, state.groups],
  );

  const switchMember = useCallback((memberId: string) => {
    setState((current) =>
      current.session
        ? { ...current, session: { ...current.session, memberId } }
        : current,
    );
  }, []);

  const simulateReset = useCallback(async () => {
    const nextNow = getJustAfterNextDrop(effectiveNow(state.demoOffsetMs));
    const offset = nextNow.getTime() - Date.now();
    setState((current) => ({ ...current, demoOffsetMs: offset, demoControlsOpen: false }));
    try {
      const remote = await resetDemoRequest(nextNow.toISOString());
      persistGroup(remote);
    } catch {
      const current = state.groups[DEMO_GROUP_CODE];
      if (!current) return;
      persistGroup(revertDayProgress(current, getChallengeDayId(nextNow)));
    }
  }, [persistGroup, state.demoOffsetMs, state.groups]);

  const toggleDemoControls = useCallback(() => {
    setState((current) => ({
      ...current,
      demoControlsOpen: !current.demoControlsOpen,
    }));
  }, []);

  const leaveGroup = useCallback(() => {
    setState((current) => ({ ...current, session: null }));
  }, []);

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
      });
      persistGroup(mergeGroups(localResult.group, remote.group) ?? remote.group);
    } catch {
      try {
        await syncGroupRequest(localResult.group);
      } catch {
        // Local completion is enough for this device.
      }
    }
  }, [dayId, group, member, persistGroup]);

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
    error,
    clearError: () => setError(null),
    dismissCelebration: () => setCelebration(null),
    startDemo,
    createFamily,
    joinFamily,
    switchMember,
    simulateReset,
    toggleDemoControls,
    leaveGroup,
    drawAutoChallenge,
    lockChallenge,
    completeToday,
    cheer,
    makeCustomChallenge,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used within AppProvider");
  return value;
}
