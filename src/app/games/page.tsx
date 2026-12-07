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
          Short play sessions that train the same skills as real lessons: order, memory, debugging, and planning. Built for ages
          6–12.
        </p>
      </section>
      <div className="games-grid">
        {GAMES.map((g) => (
          <article key={g.id} className="game-card card-panel">
            <span className="game-emoji" aria-hidden>
              {g.emoji}
            </span>
            <p className="kicker">
              {g.skill} · {g.ages}
            </p>
            <h2>{g.title}</h2>
            <p>{g.blurb}</p>
            <Link href={g.href} className="btn btn-teal">
              Play free →
            </Link>
          </article>
        ))}
      </div>
      <p className="muted games-foot">
        Finished a game? Try a full meadow lesson in{" "}
        <Link href="/learn" className="text-btn">
          Learn
        </Link>
        .
      </p>
    </Shell>
  );
}
