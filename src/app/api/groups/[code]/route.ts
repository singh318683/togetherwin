import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { parseNowIso } from "@/lib/ist";
import { getGroup } from "@/lib/store";

export async function GET(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  const { code: raw } = await context.params;
  const code = normalizeInviteCode(raw);
  if (!isValidInviteCode(code)) {
    return Response.json({ error: "Invalid invite code" }, { status: 400 });
  }
  const url = new URL(request.url);
  const now = parseNowIso(url.searchParams.get("now"));
  const group = await getGroup(code, now);
  if (!group) {
    return Response.json({ error: "Group not found" }, { status: 404 });
  }
  return Response.json({ group });
}
