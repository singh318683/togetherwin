import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { getGroup } from "@/lib/store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code: raw } = await context.params;
  const code = normalizeInviteCode(raw);
  if (!isValidInviteCode(code)) {
    return Response.json({ error: "Invalid invite code" }, { status: 400 });
  }
  const group = await getGroup(code);
  if (!group) {
    return Response.json({ error: "Group not found" }, { status: 404 });
  }
  return Response.json({ group });
}
