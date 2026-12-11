"use client";

import { useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { PROBLEMS, type Problem } from "@/lib/problems";

function ProblemCard({ problem }: { problem: Problem }) {
  const [hint, setHint] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  return (
    <article className="card-panel">
      <p className="kicker">
        {problem.difficulty} · {problem.ages} · {problem.skill}
      </p>
      <h2 style={{ marginTop: 0 }}>{problem.title}</h2>
      <p>{problem.prompt}</p>
      {hint > 0 && (
        <ul>
          {problem.hints.slice(0, hint).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      {showSolution && (
        <p>
          <strong>Solution idea:</strong> {problem.solutionIdea}
        </p>
      )}
      <div className="row-gap">
        {hint < problem.hints.length && (
          <button type="button" className="btn btn-quiet" onClick={() => setHint((n) => n + 1)}>
            Show hint
          </button>
        )}
        <button type="button" className="btn btn-quiet" onClick={() => setShowSolution(true)}>
          Solution idea
        </button>
        <Link href={problem.tryHref} className="btn btn-teal">
          {problem.tryLabel}
        </Link>
      </div>
    </article>
  );
}

export default function ProblemsPage() {
  const { save, toggleMute, writeError } = useSave();
  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="games-hero">
        <p className="kicker">Think first</p>
        <h1>Problem solving</h1>
        <p className="lede">
          Read each challenge, use hints if you need them, then practice in a lesson or game. This is how coders plan.
        </p>
      </section>
      <div className="stack-gap" style={{ gap: "1rem" }}>
        {PROBLEMS.map((p) => (
          <ProblemCard key={p.id} problem={p} />
        ))}
      </div>
      <p style={{ marginTop: "1.25rem" }}>
        <Link href="/tutorials" className="btn btn-quiet">
          Tutorials
        </Link>
      </p>
    </Shell>
  );
}
