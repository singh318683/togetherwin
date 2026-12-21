import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { isValidTimeZone, normalizeResetHour } from "@/lib/ist";
import { getGroup, updateStoredGroup } from "@/lib/store";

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

export async function PATCH(
  request: Request,
  context: { params: Promise<{ code: string }> },
) {
  try {
    const { code: raw } = await context.params;
    const code = normalizeInviteCode(raw);
    const body = (await request.json()) as {
      actorId?: string;
      name?: string;
      timeZone?: string;
      resetHour?: number;
    };
    if (!isValidInviteCode(code) || !body.actorId) {
      return Response.json({ error: "Missing group settings" }, { status: 400 });
    }
    if (body.timeZone && !isValidTimeZone(body.timeZone)) {
      return Response.json({ error: "Unknown time zone" }, { status: 400 });
    }
    const group = await updateStoredGroup({
      code,
      actorId: body.actorId,
      name: body.name,
      timeZone: body.timeZone,
      resetHour:
        body.resetHour === undefined ? undefined : normalizeResetHour(body.resetHour),
    });
    return Response.json({ group });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update group";
    const status = message === "Group not found" ? 404 : 400;
    return Response.json({ error: message }, { status });
  }
}
