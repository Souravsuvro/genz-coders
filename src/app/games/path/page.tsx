"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { playCue, unlockAudio } from "@/lib/audio";

type Step = "forward" | "left" | "right" | "collect";

type Level = {
  title: string;
  goal: string;
  pool: Step[];
  solution: Step[];
};

const LEVELS: Level[] = [
  {
    title: "Straight shot",
    goal: "Walk to the star and collect it.",
    pool: ["forward", "forward", "collect", "left"],
    solution: ["forward", "forward", "collect"],
  },
  {
    title: "Need a turn",
    goal: "Turn, then walk to the star.",
    pool: ["forward", "right", "forward", "collect"],
    solution: ["forward", "right", "forward", "collect"],
  },
  {
    title: "Two collects",
    goal: "Collect both stars on the path.",
    pool: ["forward", "collect", "forward", "collect", "left"],
    solution: ["forward", "collect", "forward", "collect"],
  },
];

const LABELS: Record<Step, string> = {
  forward: "Move forward",
  left: "Turn left",
  right: "Turn right",
  collect: "Collect star",
};

export default function PathGamePage() {
  const { save, toggleMute, writeError } = useSave();
  const [levelIndex, setLevelIndex] = useState(0);
  const level = LEVELS[levelIndex % LEVELS.length];
  const [program, setProgram] = useState<Step[]>([]);
  const [msg, setMsg] = useState("");
  const [won, setWon] = useState(false);

  const remaining = useMemo(() => {
    const used = [...program];
    return level.pool.filter((step) => {
      const i = used.indexOf(step);
      if (i >= 0) {
        used.splice(i, 1);
        return false;
      }
      return true;
    });
  }, [level.pool, program]);

  function add(step: Step) {
    if (won) return;
    unlockAudio();
    playCue("tap", save.muted);
    setProgram((p) => [...p, step]);
    setMsg("");
  }

  function undo() {
    setProgram((p) => p.slice(0, -1));
    setMsg("");
    setWon(false);
  }

  function check() {
    unlockAudio();
    const ok = program.length === level.solution.length && program.every((s, i) => s === level.solution[i]);
    if (ok) {
      playCue("win", save.muted);
      setWon(true);
      setMsg("Path works! That is the same idea as stacking blocks in Learn.");
    } else {
      playCue("bump", save.muted);
      setWon(false);
      setMsg("Not yet — try a different order. Think: where does the critter stand before Collect?");
    }
  }

  function nextLevel() {
    setLevelIndex((n) => n + 1);
    setProgram([]);
    setMsg("");
    setWon(false);
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <div className="game-page">
        <p className="kicker">Free game · Planning</p>
        <h1>Path Puzzle</h1>
        <p className="lede">
          Level {(levelIndex % LEVELS.length) + 1}: <strong>{level.title}</strong> — {level.goal}
        </p>
        <div className="path-cols">
          <div className="card-panel">
            <p className="kicker">Blocks to use</p>
            <div className="palette">
              {remaining.map((step, i) => (
                <button
                  key={`${step}-${i}`}
                  type="button"
                  className={`block block-${step === "forward" ? "forward" : step}`}
                  onClick={() => add(step)}
                >
                  + {LABELS[step]}
                </button>
              ))}
              {remaining.length === 0 && <p className="muted">All blocks are in your program.</p>}
            </div>
          </div>
          <div className="card-panel">
            <p className="kicker">Your order</p>
            <ol className="program">
              {program.length === 0 && <li className="program-empty">Tap blocks on the left.</li>}
              {program.map((step, i) => (
                <li key={`${step}-${i}`} className={`step step-${step === "forward" ? "forward" : step}`}>
                  <span className="step-index">{i + 1}</span>
                  <span className="step-name">{LABELS[step]}</span>
                </li>
              ))}
            </ol>
            <div className="run-row">
              <button type="button" className="btn btn-teal" onClick={check} disabled={program.length === 0}>
                Check path
              </button>
              <button type="button" className="btn btn-quiet" onClick={undo} disabled={program.length === 0}>
                Undo
              </button>
              {won && (
                <button type="button" className="btn btn-gold" onClick={nextLevel}>
                  Next puzzle
                </button>
              )}
            </div>
            {msg && (
              <p className={won ? "form-ok" : "form-error"} role="status">
                {msg}
              </p>
            )}
          </div>
        </div>
        <div className="run-row">
          <Link href="/games" className="btn btn-quiet">
            All games
          </Link>
          <Link href="/learn" className="btn btn-teal">
            Open lessons
          </Link>
        </div>
      </div>
    </Shell>
  );
}
