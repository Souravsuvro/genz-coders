"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { tutorialById, TUTORIALS } from "@/lib/tutorials";

export default function TutorialDetailPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const tutorial = tutorialById(id);
  const { save, toggleMute, writeError } = useSave();

  if (!tutorial) {
    return (
      <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
        <p>Tutorial not found.</p>
        <Link href="/tutorials">Back to tutorials</Link>
      </Shell>
    );
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc" style={{ maxWidth: 640 }}>
        <p className="kicker">
          {tutorial.ages} · {tutorial.skill} · ~{tutorial.minutes} min
        </p>
        <h1>{tutorial.title}</h1>
        <p className="lede">{tutorial.summary}</p>
        {tutorial.steps.map((s) => (
          <section key={s.heading} style={{ marginBottom: "1.25rem" }}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <div className="row-gap">
          <Link href={tutorial.tryNext.href} className="btn btn-teal">
            {tutorial.tryNext.label}
          </Link>
          <Link href="/tutorials" className="btn btn-quiet">
            All tutorials
          </Link>
        </div>
        <h2 style={{ marginTop: "2rem" }}>More tutorials</h2>
        <ul>
          {TUTORIALS.filter((t) => t.id !== tutorial.id).map((t) => (
            <li key={t.id}>
              <Link href={`/tutorials/${t.id}`}>{t.title}</Link>
            </li>
          ))}
        </ul>
      </article>
    </Shell>
  );
}
