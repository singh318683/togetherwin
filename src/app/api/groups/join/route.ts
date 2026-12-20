import { createMember } from "@/lib/game";
import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import { joinStoredGroup } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      code?: string;
      memberName?: string;
      avatar?: string;
    };
    const code = normalizeInviteCode(body.code ?? "");
    const memberName = body.memberName?.trim();
    const avatar = body.avatar?.trim() || "🌼";
    if (!isValidInviteCode(code) || !memberName) {
      return Response.json(
        { error: "A 6-character invite code and your name are required" },
        { status: 400 },
      );
    }
    const member = createMember(memberName, avatar);
    const group = await joinStoredGroup(code, member);
    return Response.json({ group, memberId: member.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not join group";
    const status = message === "Group not found" ? 404 : 400;
    return Response.json({ error: message }, { status });
  }
}
