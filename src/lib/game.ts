import { BADGES } from "@/lib/badges";
import { RECENT_CHALLENGE_WINDOW } from "@/lib/constants";
import { normalizeGroup, touchGroup } from "@/lib/group";
import { getPreviousDayId, recentDayIds } from "@/lib/ist";
import { lighterVersionFor } from "@/lib/challenge-text";
import type {
  Challenge,
  ChallengeSource,
  Completion,
  DailyChallenge,
  Group,
  HistoryEntry,
  Member,
  Reaction,
  ReactionEmoji,
} from "@/lib/types";
import { REACTION_EMOJIS } from "@/lib/types";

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
    graceUsedDayIds: [],
  };
}

export function createGroup(name: string, code: string, founder: Member): Group {
  return touchGroup({
    code,
    name: name.trim() || "Family",
    createdAt: new Date().toISOString(),
    members: [founder],
    recentChallengeIds: [],
    daily: {},
    completions: [],
    cheers: [],
    history: [],
    timeZone: "Asia/Kolkata",
    resetHour: 9,
    reactions: [],
    removedMemberIds: [],
  });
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

export function isReactionEmoji(value: string): value is ReactionEmoji {
  return (REACTION_EMOJIS as readonly string[]).includes(value);
}

export function reactionsForDay(group: Group, dayId: string): Reaction[] {
  return (group.reactions ?? []).filter((item) => item.dayId === dayId && item.active);
}

export function reactionCounts(
  group: Group,
  toMemberId: string,
  dayId: string,
): Record<ReactionEmoji, number> {
  const counts = { "👏": 0, "🔥": 0, "💪": 0, "❤️": 0 } as Record<ReactionEmoji, number>;
  for (const reaction of reactionsForDay(group, dayId)) {
    if (reaction.toMemberId === toMemberId) {
      counts[reaction.emoji] += 1;
    }
  }
  return counts;
}

export function hasReacted(
  group: Group,
  fromMemberId: string,
  toMemberId: string,
  dayId: string,
  emoji: ReactionEmoji,
): boolean {
  return (group.reactions ?? []).some(
    (item) =>
      item.active &&
      item.fromMemberId === fromMemberId &&
      item.toMemberId === toMemberId &&
      item.dayId === dayId &&
      item.emoji === emoji,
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

export function graceUsedInWindow(member: Member, dayId: string): boolean {
  const window = new Set(recentDayIds(dayId, 7));
  return (member.graceUsedDayIds ?? []).some((id) => window.has(id));
}

export function graceStatus(
  member: Member,
  dayId: string,
): "protected" | "available" | "used" {
  const used = member.graceUsedDayIds ?? [];
  if (member.lastCompletedDayId === dayId) {
    const missed = getPreviousDayId(dayId);
    if (used.includes(missed) || used.includes(dayId)) return "protected";
  }
  return graceUsedInWindow(member, dayId) ? "used" : "available";
}

function nextStreakState(member: Member, dayId: string): {
  streak: number;
  graceUsedDayIds: string[];
} {
  const previousDay = getPreviousDayId(dayId);
  const graceUsedDayIds = [...(member.graceUsedDayIds ?? [])];
  if (member.lastCompletedDayId === previousDay) {
    return { streak: member.streak + 1, graceUsedDayIds };
  }

  const missedOneDay =
    member.lastCompletedDayId === getPreviousDayId(previousDay) && member.streak > 0;
  if (missedOneDay && !graceUsedInWindow(member, dayId)) {
    graceUsedDayIds.push(previousDay);
    return { streak: member.streak + 1, graceUsedDayIds };
  }

  return { streak: 1, graceUsedDayIds };
}

export function applyClaim(
  group: Group,
  dayId: string,
  member: Member,
  challenge: Challenge,
  source: ChallengeSource,
  setAt = new Date().toISOString(),
): { group: Group; claimed: boolean; daily: DailyChallenge } {
  const current = normalizeGroup(group);
  const existing = current.daily[dayId];
  if (existing) {
    return { group: current, claimed: false, daily: existing };
  }

  const daily: DailyChallenge = {
    dayId,
    challenge,
    setByMemberId: member.id,
    setByName: member.name,
    setAt,
    source,
  };

  const nextMembers = current.members.map((item) => {
    if (item.id !== member.id) return item;
    const updated = { ...item, challengesSet: item.challengesSet + 1 };
    return { ...updated, badges: unlockBadges(updated) };
  });

  const recentChallengeIds = [challenge.id, ...current.recentChallengeIds]
    .filter((id, index, list) => list.indexOf(id) === index)
    .slice(0, RECENT_CHALLENGE_WINDOW);

  return {
    claimed: true,
    daily,
    group: touchGroup({
      ...current,
      members: nextMembers,
      daily: { ...current.daily, [dayId]: daily },
      recentChallengeIds,
    }),
  };
}

export function applyCompletion(
  group: Group,
  memberId: string,
  dayId: string,
  completedAt = new Date().toISOString(),
): { group: Group; alreadyDone: boolean; pointsEarned: number; member: Member | null } {
  const current = normalizeGroup(group);
  const daily = current.daily[dayId];
  const member = findMember(current, memberId);
  if (!daily || !member) {
    return { group: current, alreadyDone: false, pointsEarned: 0, member: member ?? null };
  }
  if (hasCompleted(current, memberId, dayId)) {
    return { group: current, alreadyDone: true, pointsEarned: 0, member };
  }

  const streakState = nextStreakState(member, dayId);
  const pointsEarned = daily.challenge.points;

  const nextMembers = current.members.map((item) => {
    if (item.id !== memberId) return item;
    const updated: Member = {
      ...item,
      points: item.points + pointsEarned,
      streak: streakState.streak,
      lastCompletedDayId: dayId,
      graceUsedDayIds: streakState.graceUsedDayIds,
    };
    return { ...updated, badges: unlockBadges(updated) };
  });

  const completion: Completion = {
    memberId,
    dayId,
    completedAt,
    points: pointsEarned,
  };

  const history = upsertHistory(current.history, daily, [
    ...completionsForDay(current, dayId).map((item) => item.memberId),
    memberId,
  ]);

  const nextGroup = touchGroup({
    ...current,
    members: nextMembers,
    completions: [...current.completions, completion],
    history,
  });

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
  const current = normalizeGroup(group);
  if (fromMemberId === toMemberId) return { group: current, cheered: false };
  if (alreadyCheered(current, fromMemberId, toMemberId, dayId)) {
    return { group: current, cheered: false };
  }

  const nextMembers = current.members.map((item) => {
    if (item.id !== fromMemberId) return item;
    const updated = { ...item, cheersSent: item.cheersSent + 1 };
    return { ...updated, badges: unlockBadges(updated) };
  });

  return {
    cheered: true,
    group: touchGroup({
      ...current,
      members: nextMembers,
      cheers: [
        ...current.cheers,
        {
          id: `c_${Math.random().toString(36).slice(2, 10)}`,
          fromMemberId,
          toMemberId,
          dayId,
          createdAt: new Date().toISOString(),
        },
      ],
    }),
  };
}

export function applyReaction(
  group: Group,
  fromMemberId: string,
  toMemberId: string,
  dayId: string,
  emoji: ReactionEmoji,
): { group: Group; active: boolean } {
  const current = normalizeGroup(group);
  if (!findMember(current, fromMemberId) || !findMember(current, toMemberId)) {
    return { group: current, active: false };
  }
  if (!hasCompleted(current, toMemberId, dayId)) {
    return { group: current, active: false };
  }

  const now = new Date().toISOString();
  const existing = (current.reactions ?? []).find(
    (item) =>
      item.fromMemberId === fromMemberId &&
      item.toMemberId === toMemberId &&
      item.dayId === dayId &&
      item.emoji === emoji,
  );

  const nextActive = existing ? !existing.active : true;
  const nextReactions = existing
    ? (current.reactions ?? []).map((item) =>
        item.id === existing.id ? { ...item, active: nextActive, updatedAt: now } : item,
      )
    : [
        ...(current.reactions ?? []),
        {
          id: `r_${Math.random().toString(36).slice(2, 10)}`,
          fromMemberId,
          toMemberId,
          dayId,
          emoji,
          active: true,
          createdAt: now,
          updatedAt: now,
        },
      ];

  const nextMembers = current.members.map((item) => {
    if (item.id !== fromMemberId || !nextActive) return item;
    const updated = { ...item, cheersSent: item.cheersSent + 1 };
    return { ...updated, badges: unlockBadges(updated) };
  });

  return {
    active: nextActive,
    group: touchGroup({
      ...current,
      members: nextMembers,
      reactions: nextReactions,
    }),
  };
}

export function applyGroupSettings(
  group: Group,
  actorId: string,
  patch: { name?: string; timeZone?: string; resetHour?: number },
): Group {
  const current = normalizeGroup(group);
  if (!findMember(current, actorId)) {
    throw new Error("Member not found");
  }
  return touchGroup({
    ...current,
    name: patch.name?.trim() || current.name,
    timeZone: patch.timeZone ?? current.timeZone,
    resetHour: patch.resetHour ?? current.resetHour,
  });
}

export function applyRemoveMember(group: Group, actorId: string, memberId: string): Group {
  const current = normalizeGroup(group);
  if (!findMember(current, actorId)) throw new Error("Member not found");
  if (!findMember(current, memberId)) throw new Error("That member is not in this group");
  if (current.members.length <= 1) throw new Error("The last member should leave the group instead");
  return touchGroup({
    ...current,
    members: current.members.filter((item) => item.id !== memberId),
    removedMemberIds: Array.from(new Set([...(current.removedMemberIds ?? []), memberId])),
  });
}

export function applyLeaveGroup(group: Group, memberId: string): Group {
  const current = normalizeGroup(group);
  if (!findMember(current, memberId)) return current;
  return touchGroup({
    ...current,
    members: current.members.filter((item) => item.id !== memberId),
    removedMemberIds: Array.from(new Set([...(current.removedMemberIds ?? []), memberId])),
  });
}

export function weeklySummary(group: Group, dayId: string) {
  const current = normalizeGroup(group);
  const days = recentDayIds(dayId, 7);
  const daySet = new Set(days);
  const memberIds = new Set(current.members.map((member) => member.id));
  const completions = current.completions.filter(
    (item) => daySet.has(item.dayId) && memberIds.has(item.memberId),
  );
  const possible = Math.max(1, current.members.length * days.length);
  const rate = Math.round((completions.length / possible) * 100);

  const daysByMember = new Map<string, number>();
  for (const member of current.members) daysByMember.set(member.id, 0);
  for (const item of completions) {
    daysByMember.set(item.memberId, (daysByMember.get(item.memberId) ?? 0) + 1);
  }

  let top: Member | null = null;
  let topDays = 0;
  for (const member of current.members) {
    const count = daysByMember.get(member.id) ?? 0;
    if (count > topDays) {
      top = member;
      topDays = count;
    }
  }

  return {
    rate,
    completions: completions.length,
    possible: current.members.length * days.length,
    top,
    topDays,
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
  const current = normalizeGroup(group);
  const removed = current.completions.filter((item) => item.dayId === dayId);
  const remaining = current.completions.filter((item) => item.dayId !== dayId);
  const members = current.members.map((member) => {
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

  return touchGroup({
    ...current,
    members,
    daily: Object.fromEntries(Object.entries(current.daily).filter(([id]) => id !== dayId)),
    completions: remaining,
    cheers: current.cheers.filter((item) => item.dayId !== dayId),
    reactions: (current.reactions ?? []).filter((item) => item.dayId !== dayId),
  });
}

export function rankedMembers(group: Group): Member[] {
  return [...group.members].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.streak !== a.streak) return b.streak - a.streak;
    return a.name.localeCompare(b.name);
  });
}

function newerStamp(left?: string, right?: string): boolean {
  return (left || "") >= (right || "");
}

export function mergeGroups(local: Group | undefined, remote: Group | undefined): Group | undefined {
  if (!local) return remote ? normalizeGroup(remote) : remote;
  if (!remote) return normalizeGroup(local);

  const left = normalizeGroup(local);
  const right = normalizeGroup(remote);
  const remoteNewer = newerStamp(right.updatedAt, left.updatedAt);
  const primary = remoteNewer ? right : left;
  const secondary = remoteNewer ? left : right;

  const removedMemberIds = Array.from(
    new Set([...(left.removedMemberIds ?? []), ...(right.removedMemberIds ?? [])]),
  );

  const membersById = new Map<string, Member>();
  for (const member of [...left.members, ...right.members]) {
    if (removedMemberIds.includes(member.id)) continue;
    const current = membersById.get(member.id);
    if (!current || member.points > current.points) {
      membersById.set(member.id, member);
    } else if (member.points === current.points) {
      membersById.set(member.id, {
        ...current,
        graceUsedDayIds: Array.from(
          new Set([...(current.graceUsedDayIds ?? []), ...(member.graceUsedDayIds ?? [])]),
        ),
        streak: Math.max(current.streak, member.streak),
      });
    }
  }

  const daily = { ...left.daily };
  for (const [dayId, remoteDaily] of Object.entries(right.daily)) {
    const localDaily = daily[dayId];
    if (!localDaily || remoteDaily.setAt < localDaily.setAt) {
      daily[dayId] = remoteDaily;
    }
  }

  const completionKey = (item: Completion) => `${item.memberId}:${item.dayId}`;
  const completions = new Map<string, Completion>();
  for (const item of [...left.completions, ...right.completions]) {
    completions.set(completionKey(item), item);
  }

  const cheerKey = (item: { fromMemberId: string; toMemberId: string; dayId: string }) =>
    `${item.fromMemberId}:${item.toMemberId}:${item.dayId}`;
  const cheers = new Map<string, Group["cheers"][number]>();
  for (const item of [...left.cheers, ...right.cheers]) {
    cheers.set(cheerKey(item), item);
  }

  const reactionKey = (item: Reaction) =>
    `${item.fromMemberId}:${item.toMemberId}:${item.dayId}:${item.emoji}`;
  const reactions = new Map<string, Reaction>();
  for (const item of [...(left.reactions ?? []), ...(right.reactions ?? [])]) {
    const current = reactions.get(reactionKey(item));
    if (!current || item.updatedAt >= current.updatedAt) {
      reactions.set(reactionKey(item), item);
    }
  }

  const historyMap = new Map<string, HistoryEntry>();
  for (const item of [...left.history, ...right.history]) {
    const current = historyMap.get(item.dayId);
    if (!current || item.completedMemberIds.length >= current.completedMemberIds.length) {
      historyMap.set(item.dayId, item);
    }
  }

  return normalizeGroup({
    ...primary,
    name: primary.name || secondary.name,
    timeZone: primary.timeZone || secondary.timeZone,
    resetHour: primary.resetHour ?? secondary.resetHour,
    members: Array.from(membersById.values()),
    recentChallengeIds: Array.from(
      new Set([...right.recentChallengeIds, ...left.recentChallengeIds]),
    ).slice(0, RECENT_CHALLENGE_WINDOW),
    daily,
    completions: Array.from(completions.values()),
    cheers: Array.from(cheers.values()),
    reactions: Array.from(reactions.values()),
    history: Array.from(historyMap.values()).sort((a, b) => b.dayId.localeCompare(a.dayId)),
    removedMemberIds,
    updatedAt: remoteNewer ? right.updatedAt : left.updatedAt,
  });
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
  const lighter = lighterVersionFor({ pillar: input.pillar, effort });
  return {
    id: `custom_${Date.now().toString(36)}`,
    title,
    description,
    titleHi: title,
    detailHi: description,
    pillar: input.pillar,
    effort,
    points,
    lighterVersion: lighter.en,
    lighterVersionHi: lighter.hi,
  };
}
