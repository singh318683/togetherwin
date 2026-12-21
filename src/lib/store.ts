import { Redis } from "@upstash/redis";
import { get as blobGet, list as blobList, put as blobPut } from "@vercel/blob";
import { applyCheer, applyClaim, applyCompletion, mergeGroups } from "@/lib/game";
import { getChallengeDayId, parseNowIso } from "@/lib/ist";
import type {
  Challenge,
  ChallengeSource,
  ClaimResult,
  Group,
} from "@/lib/types";

type MemoryState = {
  groups: Map<string, Group>;
};

const globalStore = globalThis as typeof globalThis & {
  __togetherWinMemory?: MemoryState;
};

function memory(): MemoryState {
  if (!globalStore.__togetherWinMemory) {
    globalStore.__togetherWinMemory = { groups: new Map() };
  }
  return globalStore.__togetherWinMemory;
}

function redisClient(): Redis | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function blobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

export function persistenceMode(): "upstash" | "blob" | "memory" {
  if (redisClient()) return "upstash";
  if (blobEnabled()) return "blob";
  return "memory";
}

function blobPath(code: string): string {
  return `groups/${code}.json`;
}

async function readBlobGroup(code: string): Promise<Group | null> {
  try {
    // useCache: false reads straight from origin so another phone never sees a stale copy.
    const result = await blobGet(blobPath(code), {
      access: "private",
      useCache: false,
    });
    if (!result || result.statusCode !== 200) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as Group;
  } catch (error) {
    if (error instanceof Error && /not.?found/i.test(`${error.name} ${error.message}`)) {
      return null;
    }
    throw error;
  }
}

async function writeBlobGroup(group: Group): Promise<void> {
  await blobPut(blobPath(group.code), JSON.stringify(group), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

function groupKey(code: string): string {
  return `tw:group:${code}`;
}

function claimKey(code: string, dayId: string): string {
  return `tw:claim:${code}:${dayId}`;
}

async function readGroup(code: string): Promise<Group | null> {
  const redis = redisClient();
  if (redis) {
    const stored = await redis.get<Group>(groupKey(code));
    return stored ?? null;
  }
  if (blobEnabled()) {
    return readBlobGroup(code);
  }
  return memory().groups.get(code) ?? null;
}

async function writeGroup(group: Group): Promise<void> {
  const redis = redisClient();
  if (redis) {
    await redis.set(groupKey(group.code), group);
    return;
  }
  if (blobEnabled()) {
    await writeBlobGroup(group);
    return;
  }
  memory().groups.set(group.code, group);
}

export async function getGroup(code: string): Promise<Group | null> {
  return readGroup(code.toUpperCase());
}

export async function saveGroup(group: Group): Promise<Group> {
  const current = await readGroup(group.code);
  const merged = mergeGroups(current ?? undefined, group) ?? group;
  await writeGroup(merged);
  return merged;
}

export async function createStoredGroup(group: Group): Promise<Group> {
  const existing = await readGroup(group.code);
  if (existing) {
    throw new Error("Invite code already exists");
  }
  await writeGroup(group);
  return group;
}

export async function joinStoredGroup(
  code: string,
  member: Group["members"][number],
): Promise<Group> {
  const group = await getGroup(code);
  if (!group) throw new Error("Group not found");
  if (group.members.some((item) => item.id === member.id)) return group;
  if (group.members.length >= 8) throw new Error("This group is full");
  const next = { ...group, members: [...group.members, member] };
  await writeGroup(next);
  return next;
}

export async function claimDailyChallenge(input: {
  code: string;
  memberId: string;
  dayId: string;
  challenge: Challenge;
  source: ChallengeSource;
  nowIso?: string;
}): Promise<ClaimResult> {
  const now = parseNowIso(input.nowIso);
  const expectedDay = getChallengeDayId(now);
  if (input.dayId !== expectedDay) {
    throw new Error("That challenge day is no longer open");
  }

  const group = await getGroup(input.code);
  if (!group) throw new Error("Group not found");
  const member = group.members.find((item) => item.id === input.memberId);
  if (!member) throw new Error("Member not found");

  const redis = redisClient();
  if (redis) {
    const existingClaim = await redis.get<ClaimResult["daily"]>(
      claimKey(group.code, input.dayId),
    );
    if (existingClaim) {
      const latest = (await readGroup(group.code)) ?? group;
      return { claimed: false, daily: existingClaim, group: latest };
    }
  }

  const result = applyClaim(group, input.dayId, member, input.challenge, input.source);
  if (!result.claimed) {
    return result;
  }

  if (redis) {
    const locked = await redis.set(claimKey(group.code, input.dayId), result.daily, {
      nx: true,
    });
    if (locked !== "OK") {
      const winner = await redis.get<ClaimResult["daily"]>(
        claimKey(group.code, input.dayId),
      );
      const latest = (await readGroup(group.code)) ?? group;
      if (winner) {
        const withWinner = {
          ...latest,
          daily: { ...latest.daily, [input.dayId]: winner },
        };
        await writeGroup(withWinner);
        return { claimed: false, daily: winner, group: withWinner };
      }
    }
  } else {
    const latest = memory().groups.get(group.code);
    if (latest?.daily[input.dayId]) {
      return {
        claimed: false,
        daily: latest.daily[input.dayId],
        group: latest,
      };
    }
  }

  await writeGroup(result.group);
  return result;
}

export async function completeChallenge(input: {
  code: string;
  memberId: string;
  dayId: string;
}): Promise<{ group: Group; alreadyDone: boolean; pointsEarned: number }> {
  const group = await getGroup(input.code);
  if (!group) throw new Error("Group not found");
  const result = applyCompletion(group, input.memberId, input.dayId);
  await writeGroup(result.group);
  return result;
}

export async function cheerMember(input: {
  code: string;
  fromMemberId: string;
  toMemberId: string;
  dayId: string;
}): Promise<{ group: Group; cheered: boolean }> {
  const group = await getGroup(input.code);
  if (!group) throw new Error("Group not found");
  const result = applyCheer(
    group,
    input.fromMemberId,
    input.toMemberId,
    input.dayId,
  );
  await writeGroup(result.group);
  return result;
}

export async function listKnownCodes(): Promise<string[]> {
  const redis = redisClient();
  if (redis) {
    return [];
  }
  if (blobEnabled()) {
    const codes: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await blobList({ prefix: "groups/", cursor, limit: 1000 });
      for (const blob of page.blobs) {
        const match = /^groups\/([A-Z0-9]+)\.json$/.exec(blob.pathname);
        if (match) codes.push(match[1]);
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return codes;
  }
  return Array.from(memory().groups.keys());
}
