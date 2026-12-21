import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { completeChallenge } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      code?: string;
      memberId?: string;
      dayId?: string;
      nowIso?: string;
    };
    const code = normalizeInviteCode(body.code ?? "");
    if (!isValidInviteCode(code) || !body.memberId || !body.dayId) {
      return Response.json({ error: "Missing completion details" }, { status: 400 });
    }
    const result = await completeChallenge({
      code,
      memberId: body.memberId,
      dayId: body.dayId,
      nowIso: body.nowIso,
    });
    return Response.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save completion";
    return Response.json({ error: message }, { status: 400 });
  }
}
