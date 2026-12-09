"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { CritterMark } from "@/components/Critter";
import { ProgressTrack } from "@/components/ProgressTrack";
import { useSave } from "@/components/useSave";
import { CRITTERS, MISSIONS, PRICE_BDT, type CritterId } from "@/lib/academy";
import { GAMES } from "@/lib/games";

export default function Home() {
  const { save, setSave, toggleMute, writeError } = useSave();
  const freeLessons = MISSIONS.filter((m) => !m.club).length;

  function pick(id: CritterId) {
    setSave({ ...save, critter: id });
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="home-hero">
        <div className="home-hero-glow" aria-hidden />
        <div className="home-hero-copy">
          <p className="pill-tag">Ages 6–12 · Bangladesh & beyond</p>
          <h1>
            Learn to code
            <span className="home-hero-accent"> by playing</span>
          </h1>
          <p className="lede">
            Stack blocks, fix bugs, echo patterns, and guide a critter to the stars. Free games and lessons first — club when you
            are ready for loops.
          </p>
          <div className="hero-actions">
            <Link href="/games" className="btn btn-gold btn-lg">
              Play free games
            </Link>
            <Link href="/learn" className="btn btn-teal btn-lg">
              Start free lessons
            </Link>
          </div>
          <ul className="hero-bullets">
            <li>No app install</li>
            <li>{freeLessons} free lessons</li>
            <li>{GAMES.length} creative games</li>
          </ul>
        </div>
        <div className="home-hero-stage card-panel">
          <div className="hero-stage-badge">Your teammate</div>
          <CritterMark id={save.critter} size="lg" />
          <p className="hero-card-title">{CRITTERS.find((c) => c.id === save.critter)?.name}</p>
          <p className="muted">Tap a critter — they run your code in every lesson.</p>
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

      <section className="home-section">
        <div className="section-head">
          <div>
            <p className="kicker">Free to play</p>
            <h2>Creative coding games</h2>
            <p className="section-sub">Problem-solving snacks — sequences, debugging, and planning.</p>
          </div>
          <Link href="/games" className="btn btn-quiet">
            See all games
          </Link>
        </div>
        <div className="games-grid">
          {GAMES.map((g) => (
            <Link key={g.id} href={g.href} className="game-card card-panel game-card-link">
              <span className="game-emoji" aria-hidden>
                {g.emoji}
              </span>
              <p className="kicker">
                {g.skill} · {g.ages}
              </p>
              <h3>{g.title}</h3>
              <p>{g.blurb}</p>
              <span className="text-btn">Play now →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section maker-feature card-panel">
        <div className="maker-feature-copy">
          <p className="kicker">Watch it · Make it · Run it</p>
          <h2>Get inspired, then build your own idea</h2>
          <p className="section-sub">Explore short Scratch Team videos, free printable activities, and a brand-new dance coding challenge.</p>
        </div>
        <div className="hero-actions">
          <Link href="/resources" className="btn btn-quiet">Browse learning resources</Link>
          <Link href="/games/creature-lab" className="btn btn-gold">Code a creature dance</Link>
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <p className="kicker">How it works</p>
            <h2>Three steps every kid gets</h2>
          </div>
        </div>
        <ol className="steps steps-bright">
          <li>
            <span className="step-num">1</span>
            <div>
              <h3>Play a quick game</h3>
              <p>Warm up with Pattern Echo, Fix the Bug, or Path Puzzle.</p>
            </div>
          </li>
          <li>
            <span className="step-num">2</span>
            <div>
              <h3>Build a real program</h3>
              <p>In Learn, stack Move, Turn, and Collect — watch the critter obey.</p>
            </div>
          </li>
          <li>
            <span className="step-num">3</span>
            <div>
              <h3>Grow with loops</h3>
              <p>Club lessons unlock Repeat and longer meadow adventures.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="home-section">
        <div className="section-head">
          <div>
            <p className="kicker">Meadow lessons</p>
            <h2>From first steps to grand tour</h2>
          </div>
          <Link href="/learn" className="btn btn-quiet">
            Open Learn
          </Link>
        </div>
        <div className="band-split lesson-preview">
          {MISSIONS.slice(0, 3).map((m) => (
            <article key={m.id} className="card-panel lesson-card">
              <p className="kicker">
                {m.club ? "Club" : "Free"} · {m.level}
              </p>
              <h3>{m.title}</h3>
              <p>{m.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta card-panel">
        <div>
          <p className="kicker">When you are ready</p>
          <h2>Club · {PRICE_BDT} BDT / month</h2>
          <p className="lede">
            Games and free lessons stay free. Membership opens loop lessons on this browser for 30 days — bKash, Nagad, or Eastern
            Bank.
          </p>
        </div>
        <div className="hero-actions">
          <Link href="/join" className="btn btn-gold">
            Membership details
          </Link>
          <Link href="/guide" className="btn btn-quiet">
            Parent guide
          </Link>
        </div>
      </section>
    </Shell>
  );
}
