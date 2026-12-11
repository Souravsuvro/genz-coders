"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { playCue, unlockAudio } from "@/lib/audio";

type Cell = 0 | 1 | 2 | 3;
type Level = { name: string; w: number; h: number; grid: Cell[] };

const LEVELS: Level[] = [
  {
    name: "Straight lane",
    w: 5,
    h: 5,
    grid: [0, 0, 3, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 2, 0, 0],
  },
  {
    name: "Corner hop",
    w: 6,
    h: 5,
    grid: [0, 0, 0, 0, 0, 3, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 2, 0, 0, 0, 0, 0],
  },
  {
    name: "Zig wall",
    w: 6,
    h: 6,
    grid: [
      3, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 1, 0, 0,
    ],
  },
];

function findCell(level: Level, kind: Cell) {
  const i = level.grid.indexOf(kind);
  return { x: i % level.w, y: Math.floor(i / level.w) };
}

export default function MazePage() {
  const { save, setSave, toggleMute, writeError } = useSave();
  const [li, setLi] = useState(0);
  const level = LEVELS[li];
  const start = useMemo(() => findCell(level, 2), [level]);
  const goal = useMemo(() => findCell(level, 3), [level]);
  const [pos, setPos] = useState(start);
  const [won, setWon] = useState(false);
  const [moves, setMoves] = useState(0);

  function reset(levelIndex = li) {
    const L = LEVELS[levelIndex];
    setPos(findCell(L, 2));
    setWon(false);
    setMoves(0);
  }

  function tryMove(dx: number, dy: number) {
    if (won) return;
    unlockAudio();
    const nx = pos.x + dx;
    const ny = pos.y + dy;
    if (nx < 0 || ny < 0 || nx >= level.w || ny >= level.h) {
      playCue("bump", save.muted);
      return;
    }
    if (level.grid[ny * level.w + nx] === 1) {
      playCue("bump", save.muted);
      return;
    }
    setPos({ x: nx, y: ny });
    setMoves((m) => m + 1);
    playCue("move", save.muted);
    if (nx === goal.x && ny === goal.y) {
      setWon(true);
      playCue("win", save.muted);
      setSave({ ...save, stars: Math.min(999, save.stars + 1) });
    }
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Free · Problem solving</p>
        <h1>Maze Runner</h1>
        <p className="lede">
          Level: <strong>{level.name}</strong>. Avoid walls. Reach the gold exit.
        </p>
      </section>
      <div className="card-panel" style={{ maxWidth: 420 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${level.w}, 2.2rem)`,
            gap: 4,
            justifyContent: "center",
            margin: "0.5rem 0 1rem",
          }}
        >
          {level.grid.map((cell, i) => {
            const x = i % level.w;
            const y = Math.floor(i / level.w);
            const here = pos.x === x && pos.y === y;
            let bg = "var(--color-card)";
            if (cell === 1) bg = "var(--color-ink)";
            if (cell === 3) bg = "var(--color-gold)";
            if (here) bg = "var(--color-teal)";
            return (
              <div
                key={i}
                style={{
                  width: "2.2rem",
                  height: "2.2rem",
                  borderRadius: 8,
                  border: "1px solid var(--color-line)",
                  background: bg,
                }}
              />
            );
          })}
        </div>
        <p>
          Moves: {moves}
          {won ? " · Exit reached!" : ""}
        </p>
        <div className="row-gap" style={{ justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-quiet" onClick={() => tryMove(0, -1)}>
            Up
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => tryMove(-1, 0)}>
            Left
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => tryMove(1, 0)}>
            Right
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => tryMove(0, 1)}>
            Down
          </button>
        </div>
        <div className="row-gap" style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn-quiet" onClick={() => reset()}>
            Reset level
          </button>
          {won && li < LEVELS.length - 1 && (
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => {
                const n = li + 1;
                setLi(n);
                reset(n);
              }}
            >
              Next level
            </button>
          )}
          <Link href="/problems" className="btn btn-quiet">
            Problems
          </Link>
          <Link href="/games" className="btn btn-quiet">
            All games
          </Link>
        </div>
      </div>
    </Shell>
  );
}
