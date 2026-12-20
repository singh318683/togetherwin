import { generateInviteCode } from "@/lib/invite";
import { createMember, createGroup } from "@/lib/game";
import { createStoredGroup, getGroup, listKnownCodes, persistenceMode } from "@/lib/store";

export async function GET() {
  return Response.json({
    persistence: persistenceMode(),
    demoCode: "SUN429",
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      memberName?: string;
      avatar?: string;
    };
    const name = body.name?.trim();
    const memberName = body.memberName?.trim();
    const avatar = body.avatar?.trim() || "🌸";
    if (!name || !memberName) {
      return Response.json({ error: "Group name and your name are required" }, { status: 400 });
    }

    const existing = await listKnownCodes();
    let code = generateInviteCode(existing);
    for (let i = 0; i < 8; i += 1) {
      const clash = await getGroup(code);
      if (!clash) break;
      code = generateInviteCode([...existing, code]);
    }

    const founder = createMember(memberName, avatar);
    const group = createGroup(name, code, founder);
    const stored = await createStoredGroup(group);
    return Response.json({ group: stored, memberId: founder.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create group";
    return Response.json({ error: message }, { status: 400 });
  }
}
