"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { ACTS, CHALLENGES, type Act, reached, runProgram, startPose } from "@/lib/maker";

const KEY = "genz-maker-clears-v1";

export default function MakePage() {
  const { save, toggleMute, writeError } = useSave();
  const [age, setAge] = useState<"6–8" | "8–10" | "10–12">("6–8");
  const visible = CHALLENGES.filter((c) => c.ages === age);
  const [id, setId] = useState(visible[0]?.id ?? CHALLENGES[0].id);
  const challenge = CHALLENGES.find((c) => c.id === id) ?? visible[0] ?? CHALLENGES[0];
  const [program, setProgram] = useState<Act[]>(challenge.broken ?? []);
  const [frame, setFrame] = useState(0);
  const [msg, setMsg] = useState("Build a program, then run it.");
  const [clears, setClears] = useState<string[]>([]);
  const frames = useMemo(() => runProgram(program), [program]);
  const pose = frames[Math.min(frame, frames.length - 1)] ?? startPose();

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw)) setClears(raw.filter((x) => typeof x === "string"));
    } catch {
      setClears([]);
    }
  }, []);

  function pickChallenge(nextId: string) {
    const next = CHALLENGES.find((c) => c.id === nextId);
    setId(nextId);
    setProgram(next?.broken ?? []);
    setFrame(0);
    setMsg(next?.broken ? "This program is wrong. Change one step." : "Build a program, then run it.");
  }

  function run() {
    const path = runProgram(program);
    let i = 0;
    setFrame(0);
    const timer = window.setInterval(() => {
      i += 1;
      setFrame(i);
      if (i >= path.length - 1) {
        window.clearInterval(timer);
        const ok = reached(path[path.length - 1], challenge);
        setMsg(ok ? "It worked. You made the path." : "Not yet. Change one step and run again.");
        if (ok) {
          setClears((prev) => {
            if (prev.includes(challenge.id)) return prev;
            const next = [...prev, challenge.id];
            localStorage.setItem(KEY, JSON.stringify(next));
            return next;
          });
        }
      }
    }, 280);
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Maker desk</p>
        <h1>Make a path. Then fix it.</h1>
        <p className="lede">
          Write a short program, watch the pal run, and repair a broken picnic. {clears.length} paths saved on this device.
        </p>
        <div className="hero-actions">
          <Link href="/games" className="btn btn-quiet">Games hub</Link>
          <Link href="/learn" className="btn btn-quiet">Full missions</Link>
        </div>
      </section>
      <div className="story-picks" style={{ marginBottom: "1rem" }}>
        {(["6–8", "8–10", "10–12"] as const).map((band) => (
          <button
            key={band}
            type="button"
            className={age === band ? "btn btn-teal" : "btn btn-quiet"}
            onClick={() => {
              setAge(band);
              const first = CHALLENGES.find((c) => c.ages === band);
              if (first) pickChallenge(first.id);
            }}
          >
            Ages {band}
          </button>
        ))}
      </div>
      <div className="maker-layout">
        <div className="card-panel stack-gap">
          <p className="kicker">Challenges</p>
          {visible.map((c) => (
            <button key={c.id} type="button" className={id === c.id ? "btn btn-gold" : "btn btn-quiet"} onClick={() => pickChallenge(c.id)}>
              {clears.includes(c.id) ? "★ " : ""}{c.title}
            </button>
          ))}
        </div>
        <div className="card-panel">
          <div className="maker-grid" aria-label="Meadow grid">
            {Array.from({ length: 25 }, (_, n) => {
              const r = Math.floor(n / 5);
              const c = n % 5;
              const here = pose.r === r && pose.c === c;
              const star = challenge.star.r === r && challenge.star.c === c;
              return <div key={n} className="maker-cell">{here ? "🦊" : star ? "🥭" : ""}</div>;
            })}
          </div>
          <p className="story-line">{challenge.goal}</p>
          <p className={msg.includes("worked") ? "form-ok" : "muted"}>{msg}</p>
        </div>
        <div className="card-panel stack-gap">
          <p className="kicker">Your program</p>
          <ol className="maker-program">
            {program.length === 0 ? <li className="muted">Empty. Add a step.</li> : null}
            {program.map((act, i) => (
              <li key={`${act}-${i}`}>
                <span>{i + 1}. {ACTS.find((a) => a.id === act)?.label}</span>
                <button type="button" className="text-btn" onClick={() => setProgram(program.filter((_, j) => j !== i))}>Remove</button>
              </li>
            ))}
          </ol>
          <div className="story-picks">
            {ACTS.map((act) => (
              <button key={act.id} type="button" className="btn btn-quiet" onClick={() => setProgram([...program, act.id])}>+ {act.label}</button>
            ))}
            <button type="button" className="btn btn-quiet" onClick={() => setProgram([...program, "hop", "hop", "hop"])}>+ Hop ×3</button>
          </div>
          <div className="hero-actions">
            <button type="button" className="btn btn-teal" onClick={run}>Run</button>
            <button type="button" className="btn btn-quiet" onClick={() => { setProgram(challenge.broken ?? []); setFrame(0); }}>Reset</button>
          </div>
          <p className="muted">{challenge.hint}</p>
        </div>
      </div>
    </Shell>
  );
}
