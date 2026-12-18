"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PackCard } from "@/lib/pack";

export function PackPlay({
  card,
  club,
  listHref,
  nextHref,
}: {
  card: PackCard;
  club: boolean;
  listHref: string;
  nextHref?: string | null;
}) {
  const locked = !card.free && !club;
  const [msg, setMsg] = useState(locked ? "Club unlocks this card." : "Pick the best answer.");
  const [won, setWon] = useState(false);
  const scene = useMemo(() => card.scene.join(" "), [card]);

  if (locked) {
    return (
      <div className="card-panel stack-gap">
        <p className="kicker">Club · Ages {card.ages}</p>
        <h1>{card.title}</h1>
        <p className="lede">
          Free kids can open the first 20 in this set. This one is locked until a parent joins the monthly club.
        </p>
        <div className="hero-actions">
          <Link href="/join" className="btn btn-gold">Join club</Link>
          <Link href={listHref} className="btn btn-quiet">Back to list</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card-panel stack-gap">
      <p className="kicker">{card.free ? "Free" : "Club"} · Ages {card.ages} · #{card.n}</p>
      <h1>{card.title}</h1>
      <p className="lede">{card.prompt}</p>
      <p className="story-line" style={{ fontSize: "2rem", letterSpacing: "0.12em", textAlign: "center" }}>{scene}</p>
      <div className="quest-choices">
        {card.choices.map((choice, idx) => (
          <button
            key={`${choice}-${idx}`}
            type="button"
            className="btn btn-quiet"
            disabled={won}
            onClick={() => {
              if (idx === card.answer) {
                setWon(true);
                setMsg("Nice — that path works.");
              } else {
                setMsg("Not yet. Try a different answer.");
              }
            }}
          >
            {choice}
          </button>
        ))}
      </div>
      <p className={won ? "form-ok" : "muted"}>{msg}</p>
      <div className="hero-actions">
        <Link href={listHref} className="btn btn-quiet">All cards</Link>
        {won && nextHref ? <Link href={nextHref} className="btn btn-teal">Next free / next unlocked</Link> : null}
      </div>
    </div>
  );
}

export function PackGrid({
  items,
  club,
  basePath,
  empty,
}: {
  items: PackCard[];
  club: boolean;
  basePath: string;
  empty?: string;
}) {
  if (items.length === 0) return <p className="muted">{empty ?? "Nothing here yet."}</p>;
  return (
    <div className="games-grid">
      {items.map((card) => {
        const locked = !card.free && !club;
        return (
          <Link key={card.id} href={`${basePath}/${card.id}`} className="game-card" aria-disabled={locked}>
            <span className="game-emoji" aria-hidden>{card.scene[0] ?? "⭐"}</span>
            <p className="game-meta">{card.free ? "Free" : locked ? "Club lock" : "Club"} · {card.ages}</p>
            <h2>{locked ? "🔒 " : ""}{card.title}</h2>
            <p>{card.prompt}</p>
          </Link>
        );
      })}
    </div>
  );
}
