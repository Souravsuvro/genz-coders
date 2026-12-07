"use client";

import { blockLabel, nid, type Action, type Step } from "@/lib/academy";

const PALETTE: Action[] = ["forward", "left", "right", "collect"];

export function Bench({
  loops,
  program,
  setProgram,
  target,
  setTarget,
  disabled,
}: {
  loops: boolean;
  program: Step[];
  setProgram: (next: Step[]) => void;
  target: string;
  setTarget: (id: string) => void;
  disabled: boolean;
}) {
  function add(kind: Action | "repeat") {
    const step: Step =
      kind === "repeat" ? { id: nid(), kind: "repeat", times: 3, body: [] } : { id: nid(), kind };
    if (target === "main") {
      setProgram([...program, step]);
      if (kind === "repeat") setTarget(step.id);
      return;
    }
    setProgram(program.map((s) => (s.kind === "repeat" && s.id === target ? { ...s, body: [...s.body, step] } : s)));
  }

  function removeFrom(list: Step[], id: string): Step[] {
    return list.filter((s) => s.id !== id).map((s) => (s.kind === "repeat" ? { ...s, body: removeFrom(s.body, id) } : s));
  }

  function patchRepeat(id: string, times: number) {
    setProgram(program.map((s) => (s.kind === "repeat" && s.id === id ? { ...s, times } : s)));
  }

  function move(list: Step[], id: string, dir: -1 | 1): Step[] {
    const i = list.findIndex((s) => s.id === id);
    if (i < 0) {
      return list.map((s) => (s.kind === "repeat" ? { ...s, body: move(s.body, id, dir) } : s));
    }
    const j = i + dir;
    if (j < 0 || j >= list.length) return list;
    const next = list.slice();
    const [item] = next.splice(i, 1);
    next.splice(j, 0, item);
    return next;
  }

  return (
    <div className="bench">
      <div className="palette" aria-label="Block palette">
        {PALETTE.map((kind) => (
          <button key={kind} type="button" className={`block block-${kind}`} disabled={disabled} onClick={() => add(kind)}>
            + {blockLabel(kind)}
          </button>
        ))}
        {loops && (
          <button type="button" className="block block-repeat" disabled={disabled || target !== "main"} onClick={() => add("repeat")}>
            + Repeat
          </button>
        )}
      </div>
      <p className="target-note">
        Adding to {target === "main" ? "the main program" : "the inside of a loop"}.
        {target !== "main" && (
          <button type="button" className="text-btn" onClick={() => setTarget("main")}>
            Back to main
          </button>
        )}
      </p>
      <ol className="program" aria-label="Your program">
        {program.length === 0 && <li className="program-empty">Tap a block to start your program.</li>}
        {program.map((step, index) => (
          <StepRow
            key={step.id}
            step={step}
            index={index}
            count={program.length}
            disabled={disabled}
            target={target}
            onTarget={() => setTarget(step.id)}
            onRemove={() => {
              setProgram(removeFrom(program, step.id));
              if (target === step.id) setTarget("main");
            }}
            onMove={(dir) => setProgram(move(program, step.id, dir))}
            onTimes={(n) => patchRepeat(step.id, n)}
            onRemoveChild={(id) => setProgram(removeFrom(program, id))}
            onMoveChild={(id, dir) => setProgram(move(program, id, dir))}
          />
        ))}
      </ol>
    </div>
  );
}

function StepRow({
  step,
  index,
  count,
  disabled,
  target,
  onTarget,
  onRemove,
  onMove,
  onTimes,
  onRemoveChild,
  onMoveChild,
}: {
  step: Step;
  index: number;
  count: number;
  disabled: boolean;
  target: string;
  onTarget: () => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
  onTimes: (n: number) => void;
  onRemoveChild: (id: string) => void;
  onMoveChild: (id: string, dir: -1 | 1) => void;
}) {
  if (step.kind !== "repeat") {
    return (
      <li className={`step step-${step.kind}`}>
        <span className="step-index">{index + 1}</span>
        <span className="step-name">{blockLabel(step.kind)}</span>
        <span className="step-tools">
          <button type="button" aria-label="Move up" disabled={disabled || index === 0} onClick={() => onMove(-1)}>
            ↑
          </button>
          <button type="button" aria-label="Move down" disabled={disabled || index === count - 1} onClick={() => onMove(1)}>
            ↓
          </button>
          <button type="button" aria-label="Remove block" disabled={disabled} onClick={onRemove}>
            ✕
          </button>
        </span>
      </li>
    );
  }

  return (
    <li className={`step step-repeat ${target === step.id ? "is-target" : ""}`}>
      <div className="repeat-head">
        <span className="step-index">{index + 1}</span>
        <span className="step-name">Repeat</span>
        <span className="times">
          <button type="button" disabled={disabled || step.times <= 1} onClick={() => onTimes(step.times - 1)} aria-label="Fewer times">
            −
          </button>
          <span>{step.times}</span>
          <button type="button" disabled={disabled || step.times >= 8} onClick={() => onTimes(step.times + 1)} aria-label="More times">
            +
          </button>
        </span>
        <span className="step-tools">
          <button type="button" aria-label="Move up" disabled={disabled || index === 0} onClick={() => onMove(-1)}>
            ↑
          </button>
          <button type="button" aria-label="Move down" disabled={disabled || index === count - 1} onClick={() => onMove(1)}>
            ↓
          </button>
          <button type="button" aria-label="Remove loop" disabled={disabled} onClick={onRemove}>
            ✕
          </button>
        </span>
      </div>
      <ol className="program program-nested">
        {step.body.length === 0 && <li className="program-empty">This loop is empty.</li>}
        {step.body.map((child, ci) =>
          child.kind === "repeat" ? null : (
            <li key={child.id} className={`step step-${child.kind}`}>
              <span className="step-name">{blockLabel(child.kind)}</span>
              <span className="step-tools">
                <button type="button" aria-label="Move up" disabled={disabled || ci === 0} onClick={() => onMoveChild(child.id, -1)}>
                  ↑
                </button>
                <button type="button" aria-label="Move down" disabled={disabled || ci === step.body.length - 1} onClick={() => onMoveChild(child.id, 1)}>
                  ↓
                </button>
                <button type="button" aria-label="Remove block" disabled={disabled} onClick={() => onRemoveChild(child.id)}>
                  ✕
                </button>
              </span>
            </li>
          ),
        )}
      </ol>
      <button type="button" className={target === step.id ? "text-btn is-on" : "text-btn"} disabled={disabled} onClick={onTarget}>
        {target === step.id ? "Adding inside this loop" : "Add blocks inside"}
      </button>
    </li>
  );
}
