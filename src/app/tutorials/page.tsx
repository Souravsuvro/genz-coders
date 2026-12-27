"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PackGrid } from "@/components/PackPlay";
import { useSave } from "@/components/useSave";
import { hasClub } from "@/lib/academy";
import { LESSONS, type Ages } from "@/lib/pack";
import { TUTORIALS } from "@/lib/tutorials";

export default function TutorialsPage() {
  const { save, toggleMute, writeError } = useSave();
  const club = hasClub(save);
  const [age, setAge] = useState<Ages | "all">("all");
  const items = useMemo(() => (age === "all" ? LESSONS : LESSONS.filter((c) => c.ages === age)), [age]);
  const freeCount = LESSONS.filter((c) => c.free).length;

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Tutorials · {LESSONS.length} short lessons</p>
        <h1>Learn by reading, then check</h1>
        <p className="lede">
          Each lesson ends with a tiny check. {freeCount} lessons are free. Club opens the rest for ages 6–12.
        </p>
        <div className="hero-actions">
          <Link href={`/tutorials/pack/${LESSONS[0].id}`} className="btn btn-gold">Start free lesson</Link>
          {!club ? <Link href="/join" className="btn btn-quiet">Unlock club lessons</Link> : null}
        </div>
      </section>

      {TUTORIALS.length > 0 ? (
        <>
          <h2 className="font-display" style={{ fontSize: "1.4rem" }}>Studio guides</h2>
          <div className="games-grid" style={{ marginBottom: "1.25rem" }}>
            {TUTORIALS.map((t) => (
              <Link key={t.id} href={`/tutorials/${t.id}`} className="game-card">
                <span className="game-emoji" aria-hidden>📘</span>
                <h2>{t.title}</h2>
                <p className="game-meta">{t.ages} · ~{t.minutes} min · {t.skill}</p>
                <p>{t.summary}</p>
              </Link>
            ))}
          </div>
        </>
      ) : null}

      <h2 className="font-display" style={{ fontSize: "1.4rem" }}>Lesson pack</h2>
      <div className="story-picks" style={{ margin: "0.75rem 0" }}>
        {(["all", "6–8", "8–10", "10–12"] as const).map((band) => (
          <button key={band} type="button" className={age === band ? "btn btn-teal" : "btn btn-quiet"} onClick={() => setAge(band)}>
            {band === "all" ? "All ages" : `Ages ${band}`}
          </button>
        ))}
      </div>
      <PackGrid items={items} club={club} basePath="/tutorials/pack" />
    </Shell>
  );
}
