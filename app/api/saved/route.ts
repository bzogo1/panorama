import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sql, hasDb } from "@/lib/db";
import { story as getStory } from "@/lib/data";

async function userId() {
  const { data: session } = await auth.getSession();
  return session?.user?.id ?? null;
}

function unavailable() {
  return NextResponse.json({ error: "Saved stories unavailable" }, { status: 503 });
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function storyIdFrom(req: Request): Promise<string | NextResponse> {
  const { storyId } = await req.json().catch(() => ({}));
  if (typeof storyId !== "string" || !storyId) {
    return NextResponse.json({ error: "storyId required" }, { status: 400 });
  }
  if (!getStory(storyId)) {
    return NextResponse.json({ error: "Unknown story" }, { status: 400 });
  }
  return storyId;
}

export async function GET() {
  const uid = await userId();
  if (!uid) return unauthorized();
  if (!hasDb) return unavailable();
  try {
    const rows = (await sql`SELECT story_id FROM saved_stories WHERE user_id = ${uid}`) as { story_id: string }[];
    return NextResponse.json({ ids: rows.map((r) => r.story_id) });
  } catch {
    return unavailable();
  }
}

export async function POST(req: Request) {
  const uid = await userId();
  if (!uid) return unauthorized();
  if (!hasDb) return unavailable();
  const storyId = await storyIdFrom(req);
  if (storyId instanceof NextResponse) return storyId;
  try {
    await sql`
      INSERT INTO saved_stories (user_id, story_id)
      VALUES (${uid}, ${storyId})
      ON CONFLICT (user_id, story_id) DO NOTHING
    `;
    return NextResponse.json({ ok: true });
  } catch {
    return unavailable();
  }
}

export async function DELETE(req: Request) {
  const uid = await userId();
  if (!uid) return unauthorized();
  if (!hasDb) return unavailable();
  const storyId = await storyIdFrom(req);
  if (storyId instanceof NextResponse) return storyId;
  try {
    await sql`DELETE FROM saved_stories WHERE user_id = ${uid} AND story_id = ${storyId}`;
    return NextResponse.json({ ok: true });
  } catch {
    return unavailable();
  }
}
