"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { playCue, unlockAudio } from "@/lib/audio";

type Puzzle = {
  story: string;
  broken: string[];
  choices: string[];
  answer: number;
  why: string;
};

const PUZZLES: Puzzle[] = [
  {
    story: "The critter must walk to a star two steps ahead and collect it.",
    broken: ["Move forward", "Move forward", "Turn left"],
    choices: ["Collect star", "Turn right", "Move forward"],
    answer: 0,
    why: "After two moves you stand on the star — Collect is the missing step.",
  },
  {
    story: "The star is to the right. The program never turns.",
    broken: ["Move forward", "Move forward", "Collect star"],
    choices: ["Turn right (at the start)", "Delete Collect", "Add Repeat"],
    answer: 0,
    why: "Without a turn, the critter only walks straight and misses the star.",
  },
  {
    story: "Three steps forward is long to write. What shortens it?",
    broken: ["Move", "Move", "Move", "Collect"],
    choices: ["Repeat Move 3 times, then Collect", "Turn left three times", "Collect first"],
    answer: 0,
    why: "Repeat is the coding idea for “do this many times.”",
  },
  {
    story: "The critter collected too early — no star under its feet yet.",
    broken: ["Collect star", "Move forward", "Move forward"],
    choices: ["Move first, Collect last", "Collect twice", "Turn only"],
    answer: 0,
    why: "Collect only works when you are already on the star.",
  },
  {
    story: "Path: forward, turn left, forward. One step is backwards in the list.",
    broken: ["Turn left", "Move forward", "Move forward"],
    choices: ["Move, Turn left, Move", "Turn only", "Collect in the middle"],
    answer: 0,
    why: "Order matters — the turn should sit between the two moves.",
  },
];

export default function BugGamePage() {
  const { save, toggleMute, writeError } = useSave();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const puzzle = useMemo(() => PUZZLES[index % PUZZLES.length], [index]);
  const locked = picked !== null;
  const correct = picked === puzzle.answer;

  function choose(i: number) {
    if (locked) return;
    unlockAudio();
    setPicked(i);
    if (i === puzzle.answer) {
      playCue("star", save.muted);
      setStreak((s) => s + 1);
    } else {
      playCue("bump", save.muted);
      setStreak(0);
    }
  }

  function next() {
    setPicked(null);
    setIndex((n) => n + 1);
    playCue("tap", save.muted);
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <div className="game-page">
        <p className="kicker">Free game · Debugging</p>
        <h1>Fix the Bug</h1>
        <p className="lede">{puzzle.story}</p>
        <div className="game-stats">
          <span>
            Puzzle {(index % PUZZLES.length) + 1}/{PUZZLES.length}
          </span>
          <span>Streak {streak}</span>
        </div>
        <div className="bug-program card-panel">
          <p className="kicker">Broken program</p>
          <ol className="bug-steps">
            {puzzle.broken.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
        <p className="kicker">What fixes it?</p>
        <div className="choice-col">
          {puzzle.choices.map((c, i) => (
            <button
              key={c}
              type="button"
              className={`choice-btn${picked === i ? (correct ? " is-good" : " is-bad") : ""}`}
              disabled={locked}
              onClick={() => choose(i)}
            >
              {c}
            </button>
          ))}
        </div>
        {picked !== null && (
          <div className={`success-banner ${correct ? "" : "is-soft"}`} role="status">
            <p className="success-title">{correct ? "Bug fixed!" : "Not quite"}</p>
            <p>{puzzle.why}</p>
            <button type="button" className="btn btn-teal" onClick={next}>
              Next puzzle
            </button>
          </div>
        )}
        <div className="run-row">
          <Link href="/games" className="btn btn-quiet">
            All games
          </Link>
        </div>
      </div>
    </Shell>
  );
}
