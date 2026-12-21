import { normalizeGroup } from "@/lib/group";
import { saveGroup } from "@/lib/store";
import type { Group } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { group?: Group };
    if (!body.group?.code || !Array.isArray(body.group.members)) {
      return Response.json({ error: "Group snapshot required" }, { status: 400 });
    }
    const group = await saveGroup(normalizeGroup(body.group));
    return Response.json({ group });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not sync group";
    return Response.json({ error: message }, { status: 400 });
  }
}
