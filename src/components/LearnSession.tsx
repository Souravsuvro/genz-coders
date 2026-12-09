"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bench } from "@/components/Bench";
import { Stage } from "@/components/Stage";
import { ProgressTrack } from "@/components/ProgressTrack";
import { playCue, unlockAudio } from "@/lib/audio";
import {
  apply,
  CRITTERS,
  expand,
  freshSim,
  hasClub,
  MISSIONS,
  missionById,
  nextMissionId,
  STARS_PER_CLEAR,
  type MissionId,
  type Save,
  type Sim,
  type Step,
} from "@/lib/academy";

type AgeBand = "all" | "6-8" | "8-10" | "10-12";

function missionMatchesAgeBand(level: string, band: AgeBand) {
  if (band === "all") return true;
  const [from, to] = band.split("-").map(Number);
  const range = level.match(/\d+/g)?.map(Number) ?? [];
  return range.length === 2 && range[0] <= to && range[1] >= from;
}

export function LearnSession({ save, setSave }: { save: Save; setSave: (s: Save) => void }) {
  const [ageFilter, setAgeFilter] = useState<AgeBand>("all");
  const [filterNotice, setFilterNotice] = useState<string | null>(null);
  const [missionId, setMissionId] = useState<MissionId>("m1");
  const mission = missionById(missionId);
  const [program, setProgram] = useState<Step[]>([]);
  const [target, setTarget] = useState("main");
  const [sim, setSim] = useState<Sim>(() => freshSim(mission));
  const [trail, setTrail] = useState<string[]>([]);
  const [stepLabel, setStepLabel] = useState("");
  const [running, setRunning] = useState(false);
  const [clearedNow, setClearedNow] = useState(false);
  const [earnedNow, setEarnedNow] = useState(false);
  const cancel = useRef(false);
  const critter = CRITTERS.find((c) => c.id === save.critter) ?? CRITTERS[0];
  const displayName = save.name.trim() || critter.name;
  const locked = mission.club && !hasClub(save);
  const nextId = nextMissionId(missionId);
  const ageBands = [
    { id: "all", label: "All ages" },
    { id: "6-8", label: "Ages 6–8" },
    { id: "8-10", label: "Ages 8–10" },
    { id: "10-12", label: "Ages 10–12" },
  ] as const;
  const visibleMissions = MISSIONS.filter((m) => missionMatchesAgeBand(m.level, ageFilter)).sort((a, b) => {
    if (ageFilter === "all") return 0;
    const [from, to] = ageFilter.split("-").map(Number);
    const aRange = a.level.match(/\d+/g)?.map(Number) ?? [];
    const bRange = b.level.match(/\d+/g)?.map(Number) ?? [];
    const aExact = aRange[0] === from && aRange[1] === to;
    const bExact = bRange[0] === from && bRange[1] === to;
    return Number(bExact) - Number(aExact);
  });

  function chooseAgeBand(next: (typeof ageBands)[number]["id"]) {
    setAgeFilter(next);
    setFilterNotice(null);
    const matches = MISSIONS.filter((m) => missionMatchesAgeBand(m.level, next));
    if (next === "all") {
      if (matches.length && !matches.some((m) => m.id === missionId)) setMissionId(matches[0].id);
      return;
    }
    const [from, to] = next.split("-").map(Number);
    const exact = matches.find((m) => {
      const range = m.level.match(/\d+/g)?.map(Number) ?? [];
      return range[0] === from && range[1] === to;
    });
    if (exact || matches.length) setMissionId((exact ?? matches[0]).id);
  }

  function goToNextMission() {
    if (!nextId) return;
    const nextMission = missionById(nextId);
    if (!missionMatchesAgeBand(nextMission.level, ageFilter)) {
      setAgeFilter("all");
      setFilterNotice("Showing all ages so you can keep following the lesson path.");
    } else {
      setFilterNotice(null);
    }
    setMissionId(nextId);
  }

  useEffect(() => {
    setProgram([]);
    setTarget("main");
    setSim(freshSim(missionById(missionId)));
    setTrail([]);
    setStepLabel("");
    setClearedNow(false);
    setEarnedNow(false);
    cancel.current = true;
    setRunning(false);
  }, [missionId]);

  function resetBoard() {
    cancel.current = true;
    setRunning(false);
    setClearedNow(false);
    setEarnedNow(false);
    setStepLabel("");
    setTrail([]);
    setSim(freshSim(mission));
  }

  async function run() {
    if (running || program.length === 0) return;
    unlockAudio();
    playCue("tap", save.muted);
    cancel.current = false;
    setClearedNow(false);
    setEarnedNow(false);
    setRunning(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = reduced ? 90 : 420;
    let cursor = freshSim(mission);
    setSim(cursor);
    setTrail([`${cursor.x},${cursor.y}`]);
    const actions = expand(program);
    setStepLabel(actions.length ? `Step 0 of ${actions.length}` : "");
    for (let i = 0; i < actions.length; i++) {
      const action = actions[i];
      if (cancel.current) break;
      await new Promise((r) => setTimeout(r, wait));
      if (cancel.current) break;
      cursor = apply(cursor, action, mission.cols, mission.rows);
      setSim(cursor);
      setTrail((prev) => [...prev, `${cursor.x},${cursor.y}`]);
      setStepLabel(`Step ${i + 1} of ${actions.length}`);
      if (cursor.bumped) playCue("bump", save.muted);
      else if (action === "collect" && (cursor.message.startsWith("Star") || cursor.success)) playCue("star", save.muted);
      else if (action === "forward") playCue("move", save.muted);
      else if (action === "left" || action === "right") playCue("turn", save.muted);
      if (cursor.success) break;
    }
    if (!cancel.current && cursor.success) {
      playCue("win", save.muted);
      const first = !save.cleared.includes(mission.id);
      setEarnedNow(first);
      setClearedNow(true);
      setStepLabel("Lesson complete");
      if (first) {
        setSave({
          ...save,
          stars: save.stars + STARS_PER_CLEAR,
          cleared: [...save.cleared, mission.id],
        });
      }
    } else if (!cancel.current) {
      setStepLabel("");
    }
    setRunning(false);
  }

  return (
    <div className="learn-wrap">
      <ProgressTrack save={save} />
      <div className="age-filter card-panel" role="group" aria-label="Filter lessons by age">
        <div>
          <p className="kicker">Pick your path</p>
          <p className="muted">Choose an age range to find a good next challenge.</p>
          {filterNotice && <p className="muted" role="status">{filterNotice}</p>}
        </div>
        <div className="age-filter-options">
          {ageBands.map((band) => (
            <button
              key={band.id}
              type="button"
              className={ageFilter === band.id ? "age-filter-btn is-on" : "age-filter-btn"}
              aria-pressed={ageFilter === band.id}
              onClick={() => chooseAgeBand(band.id)}
            >
              {band.label}
            </button>
          ))}
        </div>
      </div>
      <div className="learn-layout">
        <aside className="mission-switch" aria-label="Missions">
          {visibleMissions.map((m) => {
            const on = m.id === missionId;
            const done = save.cleared.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                className={`mission-card${on ? " is-on" : ""}${done ? " is-done" : ""}`}
                onClick={() => { setFilterNotice(null); setMissionId(m.id); }}
              >
                <span className="mission-kicker">
                  {m.club ? "Club" : "Free"} · {m.level}
                  {done ? " · Done" : ""}
                </span>
                <span className="mission-title">{m.title}</span>
                <span className="mission-blurb">{m.blurb}</span>
              </button>
            );
          })}
          {visibleMissions.length === 0 && <p className="muted">No lessons in this age range yet. Try all ages.</p>}
        </aside>

        <section className="learn-stage card-panel">
          <header className="panel-head">
            <div>
              <p className="kicker">{mission.level}</p>
              <h1>{mission.title}</h1>
            </div>
            <p className="collected">
              {sim.collected} / {mission.stars.length} stars
            </p>
          </header>
          <Stage mission={mission} sim={sim} critter={save.critter} critterName={displayName} trail={trail} stepLabel={stepLabel} />
          {clearedNow && (
            <div className="success-banner" role="status">
              <p className="success-title">{displayName} made it</p>
              <p>
                {earnedNow
                  ? `Every block ran in order. ${STARS_PER_CLEAR} stars added.`
                  : "The path worked again. Stars for this lesson were already counted."}
              </p>
              <div className="success-actions">
                <button type="button" className="btn btn-quiet" onClick={resetBoard}>
                  Run it again
                </button>
                {nextId && (
                  <button type="button" className="btn btn-teal" onClick={goToNextMission}>
                    Next lesson
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        <section className="learn-code card-panel">
          {locked ? (
            <div className="lock-copy">
              <p className="kicker">Club lesson</p>
              <h2>This lesson is in the membership</h2>
              <p>
                Free lessons stay open. Loop lessons open for 30 days when a parent records a bKash, Nagad, or Eastern Bank payment.
              </p>
              <Link href="/join" className="btn btn-teal">
                See membership
              </Link>
            </div>
          ) : (
            <>
              <header className="panel-head">
                <div>
                  <p className="kicker">Your code</p>
                  <h2>{mission.blurb}</h2>
                </div>
              </header>
              <Bench
                loops={mission.loops}
                program={program}
                setProgram={setProgram}
                target={target}
                setTarget={setTarget}
                disabled={running}
              />
              <div className="run-row">
                <button type="button" className="btn btn-teal" onClick={() => void run()} disabled={running || program.length === 0}>
                  {running ? "Running…" : "Run code"}
                </button>
                <button type="button" className="btn btn-quiet" onClick={resetBoard} disabled={running}>
                  Reset
                </button>
              </div>
              <details className="parent-key hint-key">
                <summary>Need a hint?</summary>
                <p>{mission.hint}</p>
              </details>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
