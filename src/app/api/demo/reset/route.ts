import { parseNowIso } from "@/lib/ist";
import { resetDemoDay } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { nowIso?: string };
    const group = await resetDemoDay(parseNowIso(body.nowIso));
    return Response.json({ group });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not reset demo day";
    return Response.json({ error: message }, { status: 400 });
  }
}
