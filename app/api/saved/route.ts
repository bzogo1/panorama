import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sql, hasDb } from "@/lib/db";

async function userId() {
  const { data: session } = await auth.getSession();
  return session?.user?.id ?? null;
}

function unavailable() {
  return NextResponse.json({ error: "Saved stories unavailable" }, { status: 503 });
}

export async function GET() {
  const uid = await userId();
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDb) return unavailable();
  const rows = (await sql`SELECT story_id FROM saved_stories WHERE user_id = ${uid}`) as { story_id: string }[];
  return NextResponse.json({ ids: rows.map((r) => r.story_id) });
}

export async function POST(req: Request) {
  const uid = await userId();
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDb) return unavailable();
  const { storyId } = await req.json().catch(() => ({}));
  if (typeof storyId !== "string" || !storyId) {
    return NextResponse.json({ error: "storyId required" }, { status: 400 });
  }
  await sql`
    INSERT INTO saved_stories (user_id, story_id)
    VALUES (${uid}, ${storyId})
    ON CONFLICT (user_id, story_id) DO NOTHING
  `;
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const uid = await userId();
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDb) return unavailable();
  const { storyId } = await req.json().catch(() => ({}));
  if (typeof storyId !== "string" || !storyId) {
    return NextResponse.json({ error: "storyId required" }, { status: 400 });
  }
  await sql`DELETE FROM saved_stories WHERE user_id = ${uid} AND story_id = ${storyId}`;
  return NextResponse.json({ ok: true });
}
