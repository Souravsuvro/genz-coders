import type { CritterId, Mission, Sim } from "@/lib/academy";
import { CritterMark } from "@/components/Critter";

const TURNS = ["up", "right", "down", "left"] as const;

export function Stage({
  mission,
  sim,
  critter,
  critterName,
  trail,
  stepLabel,
}: {
  mission: Mission;
  sim: Sim;
  critter: CritterId;
  critterName: string;
  trail: string[];
  stepLabel: string;
}) {
  const cells = mission.cols * mission.rows;
  return (
    <div className="stage-wrap">
      <div
        className="stage-grid"
        style={{
          gridTemplateColumns: `repeat(${mission.cols}, minmax(0, 1fr))`,
          aspectRatio: `${mission.cols} / ${mission.rows}`,
        }}
      >
        {Array.from({ length: cells }, (_, i) => {
          const x = i % mission.cols;
          const y = Math.floor(i / mission.cols);
          const key = `${x},${y}`;
          const star = sim.stars.some((s) => s.x === x && s.y === y);
          const here = sim.x === x && sim.y === y;
          const walked = trail.includes(key);
          return (
            <div key={i} className={(x + y) % 2 === 0 ? "cell cell-a" : "cell cell-b"}>
              {walked && !here && <span className="cell-trail" />}
              {star && <span className="cell-star" aria-label="Star" />}
              {here && (
                <span className={`pawn pawn-${TURNS[sim.dir]} ${sim.bumped ? "pawn-bump" : ""}`}>
                  <CritterMark id={critter} size="md" />
                </span>
              )}
            </div>
          );
        })}
      </div>
      <p className="stage-caption">
        <strong>{critterName}</strong>
        <span>
          {sim.message}
          {stepLabel ? ` · ${stepLabel}` : ""}
        </span>
      </p>
    </div>
  );
}
