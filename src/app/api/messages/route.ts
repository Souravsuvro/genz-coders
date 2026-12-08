import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { isDatabaseConfigured, sql } from "@/lib/db";
import { SITE } from "@/lib/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Free server-stored inbox: messages land in Supabase table `parent_messages`.
 * Read them in Supabase → Table Editor → parent_messages (sorted by created_at).
 * Or open /inbox when signed in as the studio email.
 */
export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured yet. Add DATABASE_URL to the server environment." },
      { status: 503 },
    );
  }

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in to send a parent message." }, { status: 401 });
  }

  let body: { parentName?: string; replyEmail?: string; body?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parentName = String(body.parentName ?? "")
    .trim()
    .slice(0, 80);
  const replyEmail = String(body.replyEmail ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
  const text = String(body.body ?? "")
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, 2000);

  if (parentName.length < 2) {
    return NextResponse.json({ error: "Please add a parent name." }, { status: 400 });
  }
  if (!EMAIL.test(replyEmail)) {
    return NextResponse.json({ error: "Please add a real reply email." }, { status: 400 });
  }
  if (text.length < 8) {
    return NextResponse.json({ error: "Please write at least a short sentence." }, { status: 400 });
  }

  try {
    await sql`
      insert into parent_messages (user_id, parent_name, reply_email, body, inbox)
      values (${session.user.id}, ${parentName}, ${replyEmail}, ${text}, ${SITE.email})
    `;
  } catch (err) {
    console.error("parent_messages insert failed", err);
    return NextResponse.json(
      { error: "Could not save the message. Check that the parent_messages table exists in Supabase." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, inbox: SITE.email });
}

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  // Only the studio inbox owner can list messages
  if (session.user.email.toLowerCase() !== SITE.email.toLowerCase()) {
    return NextResponse.json({ error: "Inbox is only available to the studio account." }, { status: 403 });
  }

  try {
    const rows = await sql<{
      id: number;
      parent_name: string;
      reply_email: string;
      body: string;
      created_at: string;
    }>`
      select id, parent_name, reply_email, body, created_at
      from parent_messages
      where inbox = ${SITE.email}
      order by created_at desc
      limit 100
    `;
    return NextResponse.json({ messages: rows });
  } catch (err) {
    console.error("parent_messages list failed", err);
    return NextResponse.json({ error: "Could not load messages." }, { status: 500 });
  }
}
