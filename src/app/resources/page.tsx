"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { RESOURCES } from "@/lib/resources";

const AGE_FILTERS = [
  { id: "all", label: "All ages" },
  { id: "6-8", label: "Ages 6–8" },
  { id: "8-10", label: "Ages 8–10" },
  { id: "10-12", label: "Ages 10–12" },
] as const;

export default function ResourcesPage() {
  const { save, toggleMute, writeError } = useSave();
  const [ageFilter, setAgeFilter] = useState<(typeof AGE_FILTERS)[number]["id"]>("all");
  const items = useMemo(() => {
    if (ageFilter === "all") return RESOURCES;
    const [from, to] = ageFilter.split("-").map(Number);
    return RESOURCES.filter((item) => item.ageMin <= to && item.ageMax >= from);
  }, [ageFilter]);

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="resources-hero">
        <p className="pill-tag">Hand-picked for young makers</p>
        <h1>Watch, make, and try again</h1>
        <p className="lede">
          Short videos and print-at-home activities from trusted coding education teams. Pick an age range, try one idea, then
          jump into a GENZ CODERS challenge.
        </p>
        <div className="resources-next">
          <Link href="/learn" className="btn btn-teal">Go to lessons</Link>
          <Link href="/games/creature-lab" className="btn btn-gold">Make a creature dance</Link>
        </div>
      </section>

      <section className="resource-filter card-panel" aria-label="Resource age filter">
        <div>
          <p className="kicker">Find your level</p>
          <h2>Resources for your age</h2>
        </div>
        <div className="age-filter-options" role="group" aria-label="Filter resources by age">
          {AGE_FILTERS.map((band) => (
            <button
              key={band.id}
              type="button"
              className={ageFilter === band.id ? "age-filter-btn is-on" : "age-filter-btn"}
              aria-pressed={ageFilter === band.id}
              onClick={() => setAgeFilter(band.id)}
            >
              {band.label}
            </button>
          ))}
        </div>
      </section>

      <section className="resources-grid" aria-live="polite">
        {items.map((item) => (
          <article className="resource-card card-panel" key={item.id}>
            <div className="resource-card-top">
              <span className="resource-type">{item.type === "video" ? "▶ Video lesson" : "▤ Printable"}</span>
              <span className="resource-age">Ages {item.ageMin}–{item.ageMax}</span>
            </div>
            {item.youtubeId && (
              <div className="resource-video">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=0&controls=1&rel=0&playsinline=1`}
                  title={`${item.title} by ${item.publisher}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}
            <h2>{item.title}</h2>
            {item.duration && <p className="resource-duration">{item.duration} · {item.publisher}</p>}
            {!item.duration && <p className="resource-duration">{item.publisher}</p>}
            <p>{item.description}</p>
            <p className="resource-access">{item.access}</p>
            <p className="resource-credit">{item.attribution}</p>
            <a className="btn btn-quiet resource-link" href={item.href} target="_blank" rel="noopener noreferrer">
              {item.type === "video" ? "Watch on YouTube ↗" : "Open original PDF ↗"}
            </a>
          </article>
        ))}
        {items.length === 0 && <p className="card-panel muted">No resources for this range yet. Pick another age band.</p>}
      </section>

      <aside className="parent-note card-panel">
        <p className="kicker">For grown-ups</p>
        <p>
          Videos are hosted by YouTube. The player does not autoplay, but YouTube controls its surrounding content and recommendations.
          Please watch alongside younger learners. GENZ CODERS links to each publisher's original resource and does not rehost it.
        </p>
      </aside>
    </Shell>
  );
}
