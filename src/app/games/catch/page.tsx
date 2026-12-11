"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { playCue, unlockAudio } from "@/lib/audio";

type Star = { id: number; x: number; y: number };

export default function CatchPage() {
  const { save, setSave, toggleMute, writeError } = useSave();
  const [playerX, setPlayerX] = useState(50);
  const [stars, setStars] = useState<Star[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("Press Start, then move under falling stars.");
  const idRef = useRef(0);
  const awarded = useRef(false);

  useEffect(() => {
    if (!running) return;
    const spawn = window.setInterval(() => {
      idRef.current += 1;
      setStars((s) => [...s, { id: idRef.current, x: 10 + Math.random() * 80, y: 0 }]);
    }, 900);
    const tick = window.setInterval(() => {
      setStars((list) => {
        const next: Star[] = [];
        for (const star of list) {
          const y = star.y + 4;
          if (y >= 88) {
            setLives((L) => {
              const n = L - 1;
              if (n <= 0) {
                setRunning(false);
                setMessage("Game over. Try again to beat your score.");
                playCue("bump", save.muted);
              }
              return Math.max(0, n);
            });
            continue;
          }
          if (y >= 78 && Math.abs(star.x - playerX) < 10) {
            setScore((sc) => sc + 1);
            playCue("star", save.muted);
            continue;
          }
          next.push({ ...star, y });
        }
        return next;
      });
    }, 80);
    return () => {
      window.clearInterval(spawn);
      window.clearInterval(tick);
    };
  }, [running, playerX, save.muted]);

  useEffect(() => {
    if (score >= 8 && !awarded.current) {
      awarded.current = true;
      setSave({ ...save, stars: Math.min(999, save.stars + 2) });
      setMessage("Score 8! Bonus stars unlocked.");
      playCue("win", save.muted);
    }
  }, [score, save, setSave]);

  function start() {
    unlockAudio();
    awarded.current = false;
    setScore(0);
    setLives(3);
    setStars([]);
    setPlayerX(50);
    setRunning(true);
    setMessage("Catch the stars. Score is your variable.");
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Free · Variables</p>
        <h1>Star Catch</h1>
        <p className="lede">Move the basket. Each catch adds 1 to your score variable.</p>
      </section>
      <div className="card-panel" style={{ maxWidth: 420 }}>
        <p>
          Score: <strong>{score}</strong> · Lives: <strong>{lives}</strong>
        </p>
        <p style={{ color: "var(--color-muted)" }}>{message}</p>
        <div
          style={{
            position: "relative",
            height: 260,
            borderRadius: 16,
            border: "1px solid var(--color-line)",
            background: "color-mix(in srgb, var(--color-teal) 8%, var(--color-card))",
            overflow: "hidden",
            margin: "0.75rem 0",
          }}
        >
          {stars.map((s) => (
            <span
              key={s.id}
              style={{
                position: "absolute",
                left: `${s.x}%`,
                top: `${s.y}%`,
                transform: "translate(-50%, -50%)",
                fontSize: "1.25rem",
              }}
            >
              ★
            </span>
          ))}
          <div
            style={{
              position: "absolute",
              left: `${playerX}%`,
              bottom: 12,
              transform: "translateX(-50%)",
              width: 56,
              height: 18,
              borderRadius: 10,
              background: "var(--color-teal)",
            }}
          />
        </div>
        <div className="row-gap" style={{ justifyContent: "center" }}>
          <button type="button" className="btn btn-quiet" onClick={() => setPlayerX((x) => Math.max(8, x - 8))}>
            Left
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => setPlayerX((x) => Math.min(92, x + 8))}>
            Right
          </button>
        </div>
        <div className="row-gap" style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn-teal" onClick={start}>
            {running ? "Restart" : "Start"}
          </button>
          <Link href="/tutorials" className="btn btn-quiet">
            Tutorials
          </Link>
          <Link href="/games" className="btn btn-quiet">
            All games
          </Link>
        </div>
      </div>
    </Shell>
  );
}
