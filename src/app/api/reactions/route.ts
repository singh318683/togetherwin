import { isReactionEmoji } from "@/lib/game";
import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { reactToMember } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      code?: string;
      fromMemberId?: string;
      toMemberId?: string;
      dayId?: string;
      emoji?: string;
    };
    const code = normalizeInviteCode(body.code ?? "");
    if (
      !isValidInviteCode(code) ||
      !body.fromMemberId ||
      !body.toMemberId ||
      !body.dayId ||
      !body.emoji ||
      !isReactionEmoji(body.emoji)
    ) {
      return Response.json({ error: "Missing reaction details" }, { status: 400 });
    }
    const result = await reactToMember({
      code,
      fromMemberId: body.fromMemberId,
      toMemberId: body.toMemberId,
      dayId: body.dayId,
      emoji: body.emoji,
    });
    return Response.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save reaction";
    return Response.json({ error: message }, { status: 400 });
  }
}
