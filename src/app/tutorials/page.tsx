"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { TUTORIALS } from "@/lib/tutorials";

export default function TutorialsPage() {
  const { save, toggleMute, writeError } = useSave();
  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Learn by reading</p>
        <h1>Tutorials</h1>
        <p className="lede">
          Short lessons on programs, turns, loops, debugging, and planning. Each ends with a place to practice.
        </p>
      </section>
      <div className="games-grid">
        {TUTORIALS.map((t) => (
          <Link key={t.id} href={`/tutorials/${t.id}`} className="game-card">
            <span className="game-emoji" aria-hidden>
              📘
            </span>
            <h2>{t.title}</h2>
            <p className="game-meta">
              {t.ages} · ~{t.minutes} min · {t.skill}
            </p>
            <p>{t.summary}</p>
          </Link>
        ))}
      </div>
      <p style={{ marginTop: "1.25rem" }}>
        <Link href="/problems" className="btn btn-quiet">
          Problem-solving challenges
        </Link>
      </p>
    </Shell>
  );
}
