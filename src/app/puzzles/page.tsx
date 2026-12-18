"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PackGrid } from "@/components/PackPlay";
import { useSave } from "@/components/useSave";
import { hasClub } from "@/lib/academy";
import { PUZZLES, type Ages } from "@/lib/pack";

export default function PuzzlesPage() {
  const { save, toggleMute, writeError } = useSave();
  const club = hasClub(save);
  const [age, setAge] = useState<Ages | "all">("all");
  const items = useMemo(() => (age === "all" ? PUZZLES : PUZZLES.filter((c) => c.ages === age)), [age]);
  const freeCount = PUZZLES.filter((c) => c.free).length;

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Visual puzzles · {PUZZLES.length} total</p>
        <h1>Creative visual puzzles</h1>
        <p className="lede">
          Odd-one-out, paths, thief doors, and sports scores. {freeCount} are free for every kid. The rest open with a club receipt.
        </p>
        <div className="hero-actions">
          <Link href={`/puzzles/${PUZZLES[0].id}`} className="btn btn-gold">Start free puzzle</Link>
          {!club ? <Link href="/join" className="btn btn-quiet">Unlock all with club</Link> : null}
        </div>
      </section>
      <div className="story-picks" style={{ marginBottom: "1rem" }}>
        {(["all", "6–8", "8–10", "10–12"] as const).map((band) => (
          <button key={band} type="button" className={age === band ? "btn btn-teal" : "btn btn-quiet"} onClick={() => setAge(band)}>
            {band === "all" ? "All ages" : `Ages ${band}`}
          </button>
        ))}
      </div>
      <PackGrid items={items} club={club} basePath="/puzzles" />
    </Shell>
  );
}
