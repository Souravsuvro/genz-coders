"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { CritterMark } from "@/components/Critter";
import { ProgressTrack } from "@/components/ProgressTrack";
import { useSave } from "@/components/useSave";
import { CRITTERS, MISSIONS, PRICE_BDT, type CritterId } from "@/lib/academy";

export default function Home() {
  const { save, setSave, toggleMute } = useSave();

  function pick(id: CritterId) {
    setSave({ ...save, critter: id });
  }

  return (
    <Shell save={save} onToggleMute={toggleMute}>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Coding lessons for ages 6–12</p>
          <h1>Code a path. Collect the stars.</h1>
          <p className="lede">
            Kids stack blocks — move, turn, repeat — and watch their critter do exactly what the code says. Parents pay a simple
            monthly fee by bKash, Nagad, or Eastern Bank.
          </p>
          <div className="hero-actions">
            <Link href="/learn" className="btn btn-teal">
              Start free lessons →
            </Link>
            <Link href="/join" className="btn btn-quiet">
              Membership · {PRICE_BDT} BDT
            </Link>
          </div>
        </div>
        <div className="hero-card card-panel">
          <CritterMark id={save.critter} size="lg" />
          <p className="hero-card-title">{CRITTERS.find((c) => c.id === save.critter)?.name}</p>
          <p className="muted">Pick a critter. You can rename them in the lesson.</p>
          <div className="critter-row">
            {CRITTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={save.critter === c.id ? "critter-pick is-on" : "critter-pick"}
                onClick={() => pick(c.id)}
                aria-pressed={save.critter === c.id}
              >
                <CritterMark id={c.id} size="sm" />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ProgressTrack save={save} />

      <section className="band">
        <h2>How a lesson works</h2>
        <ol className="steps">
          <li>
            <div>
              <h3>1. Read the meadow</h3>
              <p>The critter starts on a grid. Stars are the goal.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>2. Stack blocks</h3>
              <p>Move, turn, collect. Club lessons add Repeat.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>3. Run the code</h3>
              <p>The critter steps through the program. A clear lesson adds 3 stars.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="band band-split">
        {MISSIONS.map((m) => (
          <article key={m.id} className="card-panel lesson-card">
            <p className="kicker">
              {m.club ? "Club" : "Free"} · {m.level}
            </p>
            <h3>{m.title}</h3>
            <p>{m.blurb}</p>
            <Link href="/learn" className="text-btn">
              Open lesson
            </Link>
          </article>
        ))}
        <article className="card-panel lesson-card lesson-price">
          <p className="kicker">Monthly</p>
          <h3>{PRICE_BDT} BDT</h3>
          <p>One child. Six free lessons. Loop paths and the grand tour are in the club.</p>
          <Link href="/join" className="btn btn-gold">
            Pay with bKash or Nagad
          </Link>
        </article>
      </section>
    </Shell>
  );
}
