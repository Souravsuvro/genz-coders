"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { GAMES } from "@/lib/games";

export default function GamesHubPage() {
  const { save, toggleMute, writeError } = useSave();
  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Free · No membership needed</p>
        <h1>Creative coding games</h1>
        <p className="lede">
          Sequences, debugging, planning, quizzes, mazes, and catch — practice coding skills without a club receipt.
        </p>
      </section>
      <div className="games-grid">
        {GAMES.map((g) => (
          <Link key={g.id} href={g.href} className="game-card">
            <span className="game-emoji" aria-hidden>
              {g.emoji}
            </span>
            <h2>{g.title}</h2>
            <p className="game-meta">
              {g.skill} · {g.ages}
            </p>
            <p>{g.blurb}</p>
          </Link>
        ))}
      </div>
      <p style={{ marginTop: "1.25rem" }}>
        <Link href="/tutorials" className="btn btn-quiet">
          Tutorials
        </Link>{" "}
        <Link href="/problems" className="btn btn-quiet">
          Problems
        </Link>
      </p>
    </Shell>
  );
}
