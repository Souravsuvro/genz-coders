import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { isDatabaseConfigured, sql } from "@/lib/db";

type ProgressRow = {
  stars: number;
  cleared: string;
  games: string;
  critter: string;
  learner_name: string;
  updated_at: string;
};

function safeJsonArray(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const rows = await sql<ProgressRow>`
      select stars, cleared, games, critter, learner_name, updated_at
      from learner_progress
      where user_id = ${session.user.id}
      limit 1
    `;
    if (!rows[0]) {
      return NextResponse.json({
        stars: 0,
        cleared: [] as string[],
        games: [] as string[],
        critter: "fox",
        learnerName: "",
        updatedAt: null as string | null,
      });
    }
    const r = rows[0];
    return NextResponse.json({
      stars: r.stars,
      cleared: safeJsonArray(r.cleared),
      games: safeJsonArray(r.games),
      critter: r.critter || "fox",
      learnerName: r.learner_name || "",
      updatedAt: r.updated_at,
    });
  } catch (err) {
    console.error("learner_progress get failed", err);
    return NextResponse.json({ error: "Could not load cloud progress." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  let body: {
    stars?: number;
    cleared?: string[];
    games?: string[];
    critter?: string;
    learnerName?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const stars = Math.max(0, Math.min(999, Math.floor(Number(body.stars) || 0)));
  const cleared = Array.isArray(body.cleared)
    ? body.cleared.filter((x) => typeof x === "string").slice(0, 64)
    : [];
  const games = Array.isArray(body.games)
    ? body.games.filter((x) => typeof x === "string").slice(0, 32)
    : [];
  const critter = typeof body.critter === "string" ? body.critter.slice(0, 16) : "fox";
  const learnerName =
    typeof body.learnerName === "string" ? body.learnerName.slice(0, 24) : "";

  try {
    await sql`
      insert into learner_progress (user_id, stars, cleared, games, critter, learner_name, updated_at)
      values (
        ${session.user.id},
        ${stars},
        ${JSON.stringify(cleared)},
        ${JSON.stringify(games)},
        ${critter},
        ${learnerName},
        now()
      )
      on conflict (user_id) do update set
        stars = greatest(learner_progress.stars, excluded.stars),
        cleared = excluded.cleared,
        games = excluded.games,
        critter = excluded.critter,
        learner_name = excluded.learner_name,
        updated_at = now()
    `;

    try {
      await sql`
        insert into learning_events (parent_user_id, event_type, payload)
        values (
          ${session.user.id},
          ${"progress_sync"},
          ${JSON.stringify({ stars, clearedCount: cleared.length })}
        )
      `;
    } catch {
      /* optional until 002 is applied */
    }

    return NextResponse.json({ ok: true, stars, cleared, games, critter, learnerName });
  } catch (err) {
    console.error("learner_progress upsert failed", err);
    return NextResponse.json(
      { error: "Could not save cloud progress. Confirm learner_progress exists in Supabase." },
      { status: 500 },
    );
  }
}
