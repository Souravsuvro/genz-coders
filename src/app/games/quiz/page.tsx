"use client";

import { useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { playCue, unlockAudio } from "@/lib/audio";

const QUESTIONS = [
  {
    prompt: "A program is best described as…",
    choices: ["A random set of buttons", "An ordered list of steps", "A single picture", "A password"],
    answer: 1,
    why: "Programs run steps in order from top to bottom.",
  },
  {
    prompt: "If the star is to the right and you only move forward, what is missing?",
    choices: ["A collect", "A turn", "A loop that never ends", "A louder sound"],
    answer: 1,
    why: "You must face the star before moving toward it.",
  },
  {
    prompt: "What does Repeat 3 { Move } do?",
    choices: ["Moves once", "Moves three times", "Turns three times", "Deletes three blocks"],
    answer: 1,
    why: "The body runs three times.",
  },
  {
    prompt: "You collect before you arrive at the star. What is wrong?",
    choices: ["Collect is too early", "You need more turns", "Repeat is broken", "The grid is too big"],
    answer: 0,
    why: "Collect only works when you stand on the star.",
  },
  {
    prompt: "Debugging means…",
    choices: ["Drawing sprites", "Finding and fixing mistakes", "Buying membership", "Muting sound"],
    answer: 1,
    why: "Coders read the plan, find the error, and fix it.",
  },
  {
    prompt: "Why plan the path before stacking blocks?",
    choices: ["It looks fancy", "It prevents random wrong moves", "It unlocks WhatsApp", "It changes the critter color"],
    answer: 1,
    why: "Planning is problem solving: think, then code.",
  },
  {
    prompt: "A score that goes up when you catch a star is an example of a…",
    choices: ["Wall", "Variable", "Backdrop", "Browser tab"],
    answer: 1,
    why: "A variable is a named number that can change.",
  },
  {
    prompt: "The smallest change that fixes a left/right mix-up is usually…",
    choices: ["Deleting the whole program", "Swapping the turn direction", "Adding ten Moves", "Closing the tab"],
    answer: 1,
    why: "Change one wrong turn first.",
  },
];

export default function QuizPage() {
  const { save, setSave, toggleMute, writeError } = useSave();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUESTIONS[i];

  function choose(n: number) {
    if (picked !== null || done) return;
    unlockAudio();
    setPicked(n);
    const ok = n === q.answer;
    playCue(ok ? "star" : "bump", save.muted);
    if (ok) setScore((s) => s + 1);
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Free · Concepts</p>
        <h1>Code Quiz</h1>
        <p className="lede">Answer short questions about order, turns, loops, and bugs.</p>
      </section>
      {!done ? (
        <div className="card-panel" style={{ maxWidth: 560 }}>
          <p className="kicker">
            Question {i + 1} / {QUESTIONS.length} · Score {score}
          </p>
          <h2 style={{ marginTop: 0 }}>{q.prompt}</h2>
          <div className="stack-gap">
            {q.choices.map((c, n) => (
              <button
                key={c}
                type="button"
                className={picked !== null && n === q.answer ? "btn btn-teal" : "btn btn-quiet"}
                disabled={picked !== null}
                onClick={() => choose(n)}
              >
                {c}
              </button>
            ))}
          </div>
          {picked !== null && (
            <div style={{ marginTop: "1rem" }}>
              <p>{q.why}</p>
              <button
                type="button"
                className="btn btn-teal"
                onClick={() => {
                  if (i + 1 >= QUESTIONS.length) {
                    setDone(true);
                    if (score >= 6) setSave({ ...save, stars: Math.min(999, save.stars + 2) });
                    playCue("win", save.muted);
                  } else {
                    setI(i + 1);
                    setPicked(null);
                  }
                }}
              >
                {i + 1 >= QUESTIONS.length ? "Finish" : "Next"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="card-panel" style={{ maxWidth: 560 }}>
          <h2>Quiz complete</h2>
          <p>
            You scored <strong>{score}</strong> out of {QUESTIONS.length}.
            {score >= 6 ? " Nice work — bonus stars added." : " Try again to earn bonus stars (need 6+)."}
          </p>
          <div className="row-gap">
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => {
                setI(0);
                setPicked(null);
                setScore(0);
                setDone(false);
              }}
            >
              Play again
            </button>
            <Link href="/tutorials" className="btn btn-quiet">
              Tutorials
            </Link>
            <Link href="/games" className="btn btn-quiet">
              All games
            </Link>
          </div>
        </div>
      )}
    </Shell>
  );
}
