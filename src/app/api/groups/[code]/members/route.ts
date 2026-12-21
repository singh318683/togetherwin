import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { removeStoredMember } from "@/lib/store";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  try {
    const { code: raw } = await context.params;
    const code = normalizeInviteCode(raw);
    const body = (await request.json()) as { actorId?: string; memberId?: string };
    if (!isValidInviteCode(code) || !body.actorId || !body.memberId) {
      return Response.json({ error: "Missing member details" }, { status: 400 });
    }
    const group = await removeStoredMember({
      code,
      actorId: body.actorId,
      memberId: body.memberId,
    });
    return Response.json({ group });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not remove member";
    const status = message === "Group not found" ? 404 : 400;
    return Response.json({ error: message }, { status });
  }
}
