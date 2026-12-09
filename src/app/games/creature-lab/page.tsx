"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";

const CHARACTERS = [
  { id: "fox", label: "Fox", emoji: "🦊" },
  { id: "cat", label: "Cat", emoji: "🐱" },
  { id: "frog", label: "Frog", emoji: "🐸" },
  { id: "robot", label: "Robot", emoji: "🤖" },
] as const;

const ACTIONS = [
  { id: "hop", label: "Hop", icon: "↟", color: "action-teal", lesson: "A character moves up, then comes back down." },
  { id: "spin", label: "Spin", icon: "⟳", color: "action-gold", lesson: "A turn changes which way a character faces." },
  { id: "glow", label: "Glow", icon: "✦", color: "action-violet", lesson: "A visual effect changes how a character looks." },
  { id: "wave", label: "Wave", icon: "⌁", color: "action-coral", lesson: "A character can respond with its own little action." },
] as const;

type ActionId = (typeof ACTIONS)[number]["id"];

export default function CreatureLabPage() {
  const { save, toggleMute, writeError } = useSave();
  const [character, setCharacter] = useState<(typeof CHARACTERS)[number]["id"]>("fox");
  const [program, setProgram] = useState<ActionId[]>([]);
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("Add a few blocks, then run your dance.");
  const cancelled = useRef(false);
  const selectedCharacter = CHARACTERS.find((item) => item.id === character) ?? CHARACTERS[0];
  const activeAction = ACTIONS.find((action) => action.id === program[activeStep]);

  useEffect(() => () => { cancelled.current = true; }, []);

  function addAction(action: ActionId) {
    if (running) return;
    if (program.length >= 8) {
      setMessage("Eight blocks is plenty for one dance. Run it or clear a step first!");
      return;
    }
    setProgram((steps) => [...steps, action]);
    setMessage(`${ACTIONS.find((item) => item.id === action)?.label} block added. What happens next?`);
  }

  function moveStep(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (running || nextIndex < 0 || nextIndex >= program.length) return;
    setProgram((steps) => {
      const copy = [...steps];
      [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
      return copy;
    });
    setMessage("Blocks moved. The order of instructions changes the dance!");
  }

  async function runProgram() {
    if (!program.length || running) return;
    cancelled.current = false;
    setRunning(true);
    setMessage("Here we go — watch each instruction run in order.");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (let index = 0; index < program.length; index += 1) {
      if (cancelled.current) break;
      setActiveStep(index);
      await new Promise((resolve) => window.setTimeout(resolve, reducedMotion ? 220 : 620));
    }
    if (!cancelled.current) {
      setActiveStep(-1);
      setRunning(false);
      setMessage("Dance complete! Try changing the order and run it again.");
    }
  }

  function clearProgram() {
    cancelled.current = true;
    setProgram([]);
    setActiveStep(-1);
    setRunning(false);
    setMessage("A fresh stage! Choose a block to start again.");
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="creator-hero">
        <p className="pill-tag">Creative coding · Ages 6–12</p>
        <h1>Code a creature dance</h1>
        <p className="lede">Choose a character, stack action blocks, and run your instructions one step at a time.</p>
      </section>

      <div className="creator-layout">
        <section className="creator-stage card-panel" aria-label="Dance stage">
          <div className="creator-stage-head">
            <div>
              <p className="kicker">Your stage</p>
              <h2>{selectedCharacter.label}'s dance floor</h2>
            </div>
            <span className="stage-count">{program.length} / 8 blocks</span>
          </div>
          <div className={`dance-stage${activeAction ? ` is-${activeAction.id}` : ""}`}>
            <div key={`${activeAction?.id ?? "ready"}-${activeStep}`} className={`dance-character${activeAction ? ` dance-${activeAction.id}` : ""}`} role="img" aria-label={`${selectedCharacter.label} character`}>
              {selectedCharacter.emoji}
            </div>
            <span className="dance-shadow" aria-hidden="true" />
            <p className="dance-stage-label">{activeAction ? activeAction.label : "Ready when you are!"}</p>
          </div>
          <p className="creator-message" role="status" aria-live="polite">{message}</p>
          <div className="creator-run-row">
            <button type="button" className="btn btn-teal" onClick={() => void runProgram()} disabled={!program.length || running}>
              {running ? "Running program…" : "▶ Run my program"}
            </button>
            <button type="button" className="btn btn-quiet" onClick={clearProgram} disabled={!program.length && !running}>
              Start over
            </button>
          </div>
        </section>

        <div className="creator-tools">
          <section className="card-panel">
            <div className="panel-head"><div><p className="kicker">First, pick a pal</p><h2>Choose a character</h2></div></div>
            <div className="character-choices" role="group" aria-label="Choose a dance character">
              {CHARACTERS.map((item) => (
                <button key={item.id} type="button" className={character === item.id ? "character-choice is-on" : "character-choice"} onClick={() => setCharacter(item.id)} aria-pressed={character === item.id}>
                  <span aria-hidden="true">{item.emoji}</span><span>{item.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="card-panel">
            <div className="panel-head"><div><p className="kicker">Build a sequence</p><h2>Add action blocks</h2></div></div>
            <div className="action-palette">
              {ACTIONS.map((action) => (
                <button key={action.id} type="button" className={`action-add ${action.color}`} onClick={() => addAction(action.id)} disabled={running || program.length >= 8}>
                  <span aria-hidden="true">{action.icon}</span> Add {action.label}
                </button>
              ))}
            </div>
            <ol className="dance-program" aria-label="Your program blocks">
              {program.map((actionId, index) => {
                const action = ACTIONS.find((item) => item.id === actionId)!;
                return (
                  <li className={`dance-block ${action.color}${activeStep === index ? " is-running" : ""}`} key={`${actionId}-${index}`}>
                    <span className="dance-block-number">{index + 1}</span>
                    <span className="dance-block-name">{action.icon} {action.label}</span>
                    <span className="dance-block-controls">
                      <button type="button" onClick={() => moveStep(index, -1)} disabled={running || index === 0} aria-label={`Move ${action.label} block up`}>↑</button>
                      <button type="button" onClick={() => moveStep(index, 1)} disabled={running || index === program.length - 1} aria-label={`Move ${action.label} block down`}>↓</button>
                      <button type="button" onClick={() => { setProgram((steps) => steps.filter((_, i) => i !== index)); setMessage("Block removed. Your other instructions stay in order."); }} disabled={running} aria-label={`Remove ${action.label} block`}>×</button>
                    </span>
                  </li>
                );
              })}
              {!program.length && <li className="program-placeholder">Your dance blocks will line up here.</li>}
            </ol>
          </section>
        </div>
      </div>

      <section className="dance-learning card-panel">
        <div><p className="kicker">What did you practise?</p><h2>Programs are instructions in order</h2></div>
        <p>Each block tells your character what to do next. Move a block and run the program again to see why order matters.</p>
        <p className="dance-bonus"><strong>Bonus:</strong> Add the same block twice. You have made a pattern — a first step toward learning loops.</p>
        <Link href="/learn" className="text-btn">Try a meadow mission next →</Link>
      </section>
    </Shell>
  );
}
