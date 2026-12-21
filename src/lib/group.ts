import {
  DEFAULT_RESET_HOUR,
  DEFAULT_TIME_ZONE,
  getChallengeDayId,
  getMsUntilNextDrop,
  isValidTimeZone,
  normalizeResetHour,
} from "@/lib/ist";
import type { Group, GroupCycle, Member, Reaction } from "@/lib/types";

export function groupCycle(group?: Pick<Group, "timeZone" | "resetHour"> | null): GroupCycle {
  return {
    timeZone: isValidTimeZone(group?.timeZone) ? group.timeZone : DEFAULT_TIME_ZONE,
    resetHour: normalizeResetHour(group?.resetHour ?? DEFAULT_RESET_HOUR),
  };
}

export function groupDayId(group: Group | null | undefined, date: Date = new Date()): string {
  const cycle = groupCycle(group);
  return getChallengeDayId(date, cycle.timeZone, cycle.resetHour);
}

export function groupCountdownMs(group: Group | null | undefined, date: Date = new Date()): number {
  const cycle = groupCycle(group);
  return getMsUntilNextDrop(date, cycle.timeZone, cycle.resetHour);
}

function normalizeMember(member: Member): Member {
  return {
    ...member,
    graceUsedDayIds: Array.isArray(member.graceUsedDayIds) ? member.graceUsedDayIds : [],
  };
}

function normalizeReaction(reaction: Reaction): Reaction | null {
  if (!reaction?.fromMemberId || !reaction.toMemberId || !reaction.dayId || !reaction.emoji) {
    return null;
  }
  return {
    ...reaction,
    active: reaction.active !== false,
    createdAt: reaction.createdAt || reaction.updatedAt || new Date().toISOString(),
    updatedAt: reaction.updatedAt || reaction.createdAt || new Date().toISOString(),
  };
}

export function normalizeGroup(group: Group): Group {
  const cycle = groupCycle(group);
  const removed = Array.from(new Set(group.removedMemberIds ?? []));
  const members = (group.members ?? [])
    .filter((member) => member?.id && !removed.includes(member.id))
    .map(normalizeMember);

  return {
    ...group,
    name: group.name?.trim() || "Family",
    members,
    recentChallengeIds: group.recentChallengeIds ?? [],
    daily: group.daily ?? {},
    completions: group.completions ?? [],
    cheers: group.cheers ?? [],
    history: group.history ?? [],
    timeZone: cycle.timeZone,
    resetHour: cycle.resetHour,
    reactions: (group.reactions ?? [])
      .map(normalizeReaction)
      .filter((item): item is Reaction => Boolean(item)),
    removedMemberIds: removed,
    updatedAt: group.updatedAt || group.createdAt || new Date().toISOString(),
  };
}

export function touchGroup(group: Group): Group {
  return {
    ...normalizeGroup(group),
    updatedAt: new Date().toISOString(),
  };
}
