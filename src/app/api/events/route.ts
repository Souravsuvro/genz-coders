import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { isDatabaseConfigured, sql } from "@/lib/db";

/** Lightweight learning analytics for product insight (parent-scoped). */
export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: false, skipped: true });
  }

  const session = await auth.api.getSession({ headers: await headers() });
  let body: { eventType?: string; payload?: Record<string, unknown>; studentId?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const eventType = String(body.eventType ?? "unknown")
    .replace(/[^a-z0-9_]/gi, "")
    .slice(0, 40);
  if (!eventType) {
    return NextResponse.json({ error: "eventType required" }, { status: 400 });
  }

  const payload = JSON.stringify(body.payload ?? {}).slice(0, 2000);
  const studentId =
    typeof body.studentId === "string" ? body.studentId.slice(0, 64) : null;

  try {
    await sql`
      insert into learning_events (parent_user_id, student_id, event_type, payload)
      values (
        ${session?.user?.id ?? null},
        ${studentId},
        ${eventType},
        ${payload}
      )
    `;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("learning_events insert failed", err);
    return NextResponse.json({ ok: false, error: "events table missing or blocked" }, { status: 500 });
  }
}
