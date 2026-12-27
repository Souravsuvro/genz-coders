"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PackGrid } from "@/components/PackPlay";
import { useSave } from "@/components/useSave";
import { hasClub } from "@/lib/academy";
import { GAMES } from "@/lib/games";
import { ARCADE, type Ages } from "@/lib/pack";

export default function GamesHubPage() {
  const { save, toggleMute, writeError } = useSave();
  const club = hasClub(save);
  const [age, setAge] = useState<Ages | "all">("all");
  const items = useMemo(() => (age === "all" ? ARCADE : ARCADE.filter((c) => c.ages === age)), [age]);
  const freeCount = ARCADE.filter((c) => c.free).length;

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Games · studio runners + {ARCADE.length} pack games</p>
        <h1>Creative coding games</h1>
        <p className="lede">
          Classic runners stay free. Pack games mix thief trails, sports counts, cartoon fixes, and pattern plays — {freeCount} free, the rest with club.
        </p>
      </section>

      <h2 className="font-display" style={{ fontSize: "1.6rem", marginTop: "0.5rem" }}>Always free runners</h2>
      <div className="games-grid">
        {GAMES.map((g) => (
          <Link key={g.id} href={g.href} className="game-card">
            <span className="game-emoji" aria-hidden>{g.emoji}</span>
            <h2>{g.title}</h2>
            <p className="game-meta">{g.skill} · {g.ages}</p>
            <p>{g.blurb}</p>
          </Link>
        ))}
      </div>

      <h2 className="font-display" style={{ fontSize: "1.6rem", marginTop: "1.5rem" }}>Pack games ({ARCADE.length})</h2>
      <div className="story-picks" style={{ margin: "0.75rem 0" }}>
        {(["all", "6–8", "8–10", "10–12"] as const).map((band) => (
          <button key={band} type="button" className={age === band ? "btn btn-teal" : "btn btn-quiet"} onClick={() => setAge(band)}>
            {band === "all" ? "All ages" : `Ages ${band}`}
          </button>
        ))}
        {!club ? <Link href="/join" className="btn btn-gold">Unlock club pack</Link> : null}
      </div>
      <PackGrid items={items} club={club} basePath="/games/pack" />
    </Shell>
  );
}
