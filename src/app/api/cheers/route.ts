import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { cheerMember } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      code?: string;
      fromMemberId?: string;
      toMemberId?: string;
      dayId?: string;
    };
    const code = normalizeInviteCode(body.code ?? "");
    if (!isValidInviteCode(code) || !body.fromMemberId || !body.toMemberId || !body.dayId) {
      return Response.json({ error: "Missing cheer details" }, { status: 400 });
    }
    const result = await cheerMember({
      code,
      fromMemberId: body.fromMemberId,
      toMemberId: body.toMemberId,
      dayId: body.dayId,
    });
    return Response.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not send cheer";
    return Response.json({ error: message }, { status: 400 });
  }
}
