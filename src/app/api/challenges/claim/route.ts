import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { claimDailyChallenge } from "@/lib/store";
import type { Challenge, ChallengeSource } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      code?: string;
      memberId?: string;
      dayId?: string;
      challenge?: Challenge;
      source?: ChallengeSource;
      nowIso?: string;
    };
    const code = normalizeInviteCode(body.code ?? "");
    if (
      !isValidInviteCode(code) ||
      !body.memberId ||
      !body.dayId ||
      !body.challenge ||
      !body.source
    ) {
      return Response.json({ error: "Missing claim details" }, { status: 400 });
    }
    const result = await claimDailyChallenge({
      code,
      memberId: body.memberId,
      dayId: body.dayId,
      challenge: body.challenge,
      source: body.source,
      nowIso: body.nowIso,
    });
    return Response.json(result, { status: result.claimed ? 200 : 409 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not lock challenge";
    return Response.json({ error: message }, { status: 400 });
  }
}
