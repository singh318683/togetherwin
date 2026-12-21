import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { leaveStoredGroup } from "@/lib/store";

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  try {
    const { code: raw } = await context.params;
    const code = normalizeInviteCode(raw);
    const body = (await request.json()) as { memberId?: string };
    if (!isValidInviteCode(code) || !body.memberId) {
      return Response.json({ error: "Missing leave details" }, { status: 400 });
    }
    const group = await leaveStoredGroup({ code, memberId: body.memberId });
    return Response.json({ group });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not leave group";
    const status = message === "Group not found" ? 404 : 400;
    return Response.json({ error: message }, { status });
  }
}
