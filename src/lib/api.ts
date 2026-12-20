import type { ClaimRequest, Group } from "@/lib/types";

async function parseJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

export async function fetchGroup(code: string, nowIso?: string): Promise<Group | null> {
  const params = nowIso ? `?now=${encodeURIComponent(nowIso)}` : "";
  const response = await fetch(`/api/groups/${code}${params}`, { cache: "no-store" });
  if (response.status === 404) return null;
  const data = await parseJson<{ group: Group }>(response);
  return data.group;
}

export async function createGroupRequest(payload: {
  name: string;
  memberName: string;
  avatar: string;
}): Promise<{ group: Group; memberId: string }> {
  const response = await fetch("/api/groups", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJson(response);
}

export async function joinGroupRequest(payload: {
  code: string;
  memberName: string;
  avatar: string;
}): Promise<{ group: Group; memberId: string }> {
  const response = await fetch("/api/groups/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJson(response);
}

export async function claimChallengeRequest(payload: ClaimRequest) {
  const response = await fetch("/api/challenges/claim", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await response.json()) as {
    claimed: boolean;
    daily: Group["daily"][string];
    group: Group;
    error?: string;
  };
  if (!response.ok && response.status !== 409) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

export async function completeChallengeRequest(payload: {
  code: string;
  memberId: string;
  dayId: string;
}) {
  const response = await fetch("/api/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJson<{ group: Group; alreadyDone: boolean; pointsEarned: number }>(
    response,
  );
}

export async function cheerRequest(payload: {
  code: string;
  fromMemberId: string;
  toMemberId: string;
  dayId: string;
}) {
  const response = await fetch("/api/cheers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJson<{ group: Group; cheered: boolean }>(response);
}

export async function syncGroupRequest(group: Group): Promise<Group> {
  const response = await fetch("/api/sync", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ group }),
  });
  const data = await parseJson<{ group: Group }>(response);
  return data.group;
}

export async function resetDemoRequest(nowIso?: string): Promise<Group> {
  const response = await fetch("/api/demo/reset", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nowIso }),
  });
  const data = await parseJson<{ group: Group }>(response);
  return data.group;
}
