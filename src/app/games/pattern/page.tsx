"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { playCue, unlockAudio } from "@/lib/audio";

const COLORS = [
  { id: "teal", label: "Teal", className: "pad-teal" },
  { id: "gold", label: "Gold", className: "pad-gold" },
  { id: "rose", label: "Rose", className: "pad-rose" },
  { id: "sky", label: "Sky", className: "pad-sky" },
] as const;

type ColorId = (typeof COLORS)[number]["id"];

function randomPattern(len: number): ColorId[] {
  const out: ColorId[] = [];
  for (let i = 0; i < len; i++) {
    out.push(COLORS[Math.floor(Math.random() * COLORS.length)].id);
  }
  return out;
}

export default function PatternGamePage() {
  const { save, toggleMute, writeError } = useSave();
  const [level, setLevel] = useState(1);
  const [pattern, setPattern] = useState<ColorId[]>([]);
  const [input, setInput] = useState<ColorId[]>([]);
  const [phase, setPhase] = useState<"idle" | "show" | "input" | "win" | "fail">("idle");
  const [lit, setLit] = useState<ColorId | null>(null);
  const [score, setScore] = useState(0);

  const startRound = useCallback(async () => {
    unlockAudio();
    playCue("tap", save.muted);
    const len = Math.min(3 + level, 7);
    const next = randomPattern(len);
    setPattern(next);
    setInput([]);
    setPhase("show");
    setLit(null);
    for (let i = 0; i < next.length; i++) {
      await new Promise((r) => setTimeout(r, 450));
      setLit(next[i]);
      playCue("move", save.muted);
      await new Promise((r) => setTimeout(r, 380));
      setLit(null);
      await new Promise((r) => setTimeout(r, 120));
    }
    setPhase("input");
  }, [level, save.muted]);

  function onPad(id: ColorId) {
    if (phase !== "input") return;
    unlockAudio();
    playCue("tap", save.muted);
    const next = [...input, id];
    setInput(next);
    setLit(id);
    setTimeout(() => setLit(null), 200);
    const i = next.length - 1;
    if (next[i] !== pattern[i]) {
      setPhase("fail");
      playCue("bump", save.muted);
      return;
    }
    if (next.length === pattern.length) {
      setPhase("win");
      playCue("win", save.muted);
      setScore((s) => s + pattern.length);
      setLevel((l) => Math.min(l + 1, 8));
    }
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <div className="game-page">
        <p className="kicker">Free game · Sequences</p>
        <h1>Pattern Echo</h1>
        <p className="lede">Watch the pads light up. Tap the same order. Longer patterns = stronger step memory for coding.</p>
        <div className="game-stats">
          <span>Level {level}</span>
          <span>Score {score}</span>
          <span>
            {phase === "show"
              ? "Watch…"
              : phase === "input"
                ? "Your turn"
                : phase === "win"
                  ? "Nice!"
                  : phase === "fail"
                    ? "Try again"
                    : "Ready"}
          </span>
        </div>
        <div className="pad-grid" role="group" aria-label="Color pads">
          {COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`pad ${c.className}${lit === c.id ? " is-lit" : ""}`}
              disabled={phase === "show" || phase === "idle"}
              onClick={() => onPad(c.id)}
              aria-label={c.label}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="run-row">
          <button type="button" className="btn btn-teal" onClick={() => void startRound()} disabled={phase === "show"}>
            {phase === "idle" || phase === "fail" ? "Show pattern" : phase === "win" ? "Next pattern" : "Replay"}
          </button>
          <Link href="/games" className="btn btn-quiet">
            All games
          </Link>
        </div>
      </div>
    </Shell>
  );
}
