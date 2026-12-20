import { BADGES } from "@/lib/badges";
import { RECENT_CHALLENGE_WINDOW } from "@/lib/constants";
import { getPreviousDayId } from "@/lib/ist";
import type {
  Challenge,
  ChallengeSource,
  Completion,
  DailyChallenge,
  Group,
  HistoryEntry,
  Member,
} from "@/lib/types";

export function createMember(name: string, avatar: string): Member {
  return {
    id: `m_${Math.random().toString(36).slice(2, 10)}`,
    name: name.trim(),
    avatar,
    points: 0,
    streak: 0,
    lastCompletedDayId: null,
    badges: [],
    cheersSent: 0,
    challengesSet: 0,
  };
}

export function createGroup(name: string, code: string, founder: Member): Group {
  return {
    code,
    name: name.trim(),
    createdAt: new Date().toISOString(),
    members: [founder],
    recentChallengeIds: [],
    daily: {},
    completions: [],
    cheers: [],
    history: [],
  };
}

export function findMember(group: Group, memberId: string): Member | undefined {
  return group.members.find((member) => member.id === memberId);
}

export function todaysChallenge(group: Group, dayId: string): DailyChallenge | undefined {
  return group.daily[dayId];
}

export function hasCompleted(group: Group, memberId: string, dayId: string): boolean {
  return group.completions.some(
    (item) => item.memberId === memberId && item.dayId === dayId,
  );
}

export function completionsForDay(group: Group, dayId: string): Completion[] {
  return group.completions.filter((item) => item.dayId === dayId);
}

export function cheersForDay(group: Group, dayId: string) {
  return group.cheers.filter((item) => item.dayId === dayId);
}

export function alreadyCheered(
  group: Group,
  fromMemberId: string,
  toMemberId: string,
  dayId: string,
): boolean {
  return group.cheers.some(
    (item) =>
      item.fromMemberId === fromMemberId &&
      item.toMemberId === toMemberId &&
      item.dayId === dayId,
  );
}

function unlockBadges(member: Member): string[] {
  const earned = new Set(member.badges);
  if (member.points > 0 || member.lastCompletedDayId) earned.add("first-win");
  if (member.challengesSet > 0) earned.add("early-bird");
  if (member.streak >= 3) earned.add("spark-3");
  if (member.streak >= 7) earned.add("streak-7");
  if (member.points >= 250) earned.add("club-250");
  if (member.cheersSent >= 5) earned.add("cheerleader");
  return BADGES.map((badge) => badge.id).filter((id) => earned.has(id));
}

export function applyClaim(
  group: Group,
  dayId: string,
  member: Member,
  challenge: Challenge,
  source: ChallengeSource,
  setAt = new Date().toISOString(),
): { group: Group; claimed: boolean; daily: DailyChallenge } {
  const existing = group.daily[dayId];
  if (existing) {
    return { group, claimed: false, daily: existing };
  }

  const daily: DailyChallenge = {
    dayId,
    challenge,
    setByMemberId: member.id,
    setByName: member.name,
    setAt,
    source,
  };

  const nextMembers = group.members.map((item) => {
    if (item.id !== member.id) return item;
    const updated = { ...item, challengesSet: item.challengesSet + 1 };
    return { ...updated, badges: unlockBadges(updated) };
  });

  const recentChallengeIds = [challenge.id, ...group.recentChallengeIds]
    .filter((id, index, list) => list.indexOf(id) === index)
    .slice(0, RECENT_CHALLENGE_WINDOW);

  return {
    claimed: true,
    daily,
    group: {
      ...group,
      members: nextMembers,
      daily: { ...group.daily, [dayId]: daily },
      recentChallengeIds,
    },
  };
}

export function applyCompletion(
  group: Group,
  memberId: string,
  dayId: string,
  completedAt = new Date().toISOString(),
): { group: Group; alreadyDone: boolean; pointsEarned: number; member: Member | null } {
  const daily = group.daily[dayId];
  const member = findMember(group, memberId);
  if (!daily || !member) {
    return { group, alreadyDone: false, pointsEarned: 0, member: member ?? null };
  }
  if (hasCompleted(group, memberId, dayId)) {
    return { group, alreadyDone: true, pointsEarned: 0, member };
  }

  const previousDay = getPreviousDayId(dayId);
  const nextStreak =
    member.lastCompletedDayId === previousDay ? member.streak + 1 : 1;
  const pointsEarned = daily.challenge.points;

  const nextMembers = group.members.map((item) => {
    if (item.id !== memberId) return item;
    const updated: Member = {
      ...item,
      points: item.points + pointsEarned,
      streak: nextStreak,
      lastCompletedDayId: dayId,
    };
    return { ...updated, badges: unlockBadges(updated) };
  });

  const completion: Completion = {
    memberId,
    dayId,
    completedAt,
    points: pointsEarned,
  };

  const history = upsertHistory(group.history, daily, [
    ...completionsForDay(group, dayId).map((item) => item.memberId),
    memberId,
  ]);

  const nextGroup: Group = {
    ...group,
    members: nextMembers,
    completions: [...group.completions, completion],
    history,
  };

  return {
    group: nextGroup,
    alreadyDone: false,
    pointsEarned,
    member: findMember(nextGroup, memberId) ?? null,
  };
}

export function applyCheer(
  group: Group,
  fromMemberId: string,
  toMemberId: string,
  dayId: string,
): { group: Group; cheered: boolean } {
  if (fromMemberId === toMemberId) return { group, cheered: false };
  if (alreadyCheered(group, fromMemberId, toMemberId, dayId)) {
    return { group, cheered: false };
  }

  const nextMembers = group.members.map((item) => {
    if (item.id !== fromMemberId) return item;
    const updated = { ...item, cheersSent: item.cheersSent + 1 };
    return { ...updated, badges: unlockBadges(updated) };
  });

  return {
    cheered: true,
    group: {
      ...group,
      members: nextMembers,
      cheers: [
        ...group.cheers,
        {
          id: `c_${Math.random().toString(36).slice(2, 10)}`,
          fromMemberId,
          toMemberId,
          dayId,
          createdAt: new Date().toISOString(),
        },
      ],
    },
  };
}

export function upsertHistory(
  history: HistoryEntry[],
  daily: DailyChallenge,
  completedMemberIds: string[],
): HistoryEntry[] {
  const entry: HistoryEntry = {
    dayId: daily.dayId,
    challenge: daily.challenge,
    setByName: daily.setByName,
    completedMemberIds: Array.from(new Set(completedMemberIds)),
  };
  const without = history.filter((item) => item.dayId !== daily.dayId);
  return [entry, ...without].sort((a, b) => b.dayId.localeCompare(a.dayId));
}

export function revertDayProgress(group: Group, dayId: string): Group {
  const removed = group.completions.filter((item) => item.dayId === dayId);
  const remaining = group.completions.filter((item) => item.dayId !== dayId);
  const members = group.members.map((member) => {
    const lost = removed
      .filter((item) => item.memberId === member.id)
      .reduce((sum, item) => sum + item.points, 0);
    if (lost === 0 && member.lastCompletedDayId !== dayId) {
      return member;
    }
    const previousCompletion = remaining
      .filter((item) => item.memberId === member.id)
      .sort((a, b) => b.dayId.localeCompare(a.dayId))[0];
    const updated: Member = {
      ...member,
      points: Math.max(0, member.points - lost),
      streak: Math.max(0, member.streak - (lost > 0 ? 1 : 0)),
      lastCompletedDayId:
        member.lastCompletedDayId === dayId
          ? previousCompletion?.dayId ?? null
          : member.lastCompletedDayId,
    };
    return { ...updated, badges: unlockBadges(updated) };
  });

  return {
    ...group,
    members,
    daily: Object.fromEntries(Object.entries(group.daily).filter(([id]) => id !== dayId)),
    completions: remaining,
    cheers: group.cheers.filter((item) => item.dayId !== dayId),
  };
}

export function rankedMembers(group: Group): Member[] {
  return [...group.members].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.streak !== a.streak) return b.streak - a.streak;
    return a.name.localeCompare(b.name);
  });
}

export function mergeGroups(local: Group | undefined, remote: Group | undefined): Group | undefined {
  if (!local) return remote;
  if (!remote) return local;

  const membersById = new Map<string, Member>();
  for (const member of [...local.members, ...remote.members]) {
    const current = membersById.get(member.id);
    if (!current || member.points > current.points) {
      membersById.set(member.id, member);
    }
  }

  const daily = { ...local.daily };
  for (const [dayId, remoteDaily] of Object.entries(remote.daily)) {
    const localDaily = daily[dayId];
    if (!localDaily || remoteDaily.setAt < localDaily.setAt) {
      daily[dayId] = remoteDaily;
    }
  }

  const completionKey = (item: Completion) => `${item.memberId}:${item.dayId}`;
  const completions = new Map<string, Completion>();
  for (const item of [...local.completions, ...remote.completions]) {
    completions.set(completionKey(item), item);
  }

  const cheerKey = (item: { fromMemberId: string; toMemberId: string; dayId: string }) =>
    `${item.fromMemberId}:${item.toMemberId}:${item.dayId}`;
  const cheers = new Map<string, Group["cheers"][number]>();
  for (const item of [...local.cheers, ...remote.cheers]) {
    cheers.set(cheerKey(item), item);
  }

  const historyMap = new Map<string, HistoryEntry>();
  for (const item of [...local.history, ...remote.history]) {
    const current = historyMap.get(item.dayId);
    if (!current || item.completedMemberIds.length >= current.completedMemberIds.length) {
      historyMap.set(item.dayId, item);
    }
  }

  return {
    ...remote,
    name: remote.name || local.name,
    members: Array.from(membersById.values()),
    recentChallengeIds: Array.from(
      new Set([...remote.recentChallengeIds, ...local.recentChallengeIds]),
    ).slice(0, RECENT_CHALLENGE_WINDOW),
    daily,
    completions: Array.from(completions.values()),
    cheers: Array.from(cheers.values()),
    history: Array.from(historyMap.values()).sort((a, b) => b.dayId.localeCompare(a.dayId)),
  };
}

export function customChallenge(input: {
  title: string;
  description: string;
  pillar: Challenge["pillar"];
  points: number;
}): Challenge {
  const points = Math.min(60, Math.max(20, Math.round(input.points)));
  const effort: Challenge["effort"] =
    points <= 30 ? "easy" : points <= 45 ? "medium" : "stretch";
  const title = input.title.trim();
  const description = input.description.trim();
  return {
    id: `custom_${Date.now().toString(36)}`,
    title,
    description,
    titleHi: title,
    detailHi: description,
    pillar: input.pillar,
    effort,
    points,
  };
}
