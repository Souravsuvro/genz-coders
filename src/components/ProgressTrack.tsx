"use client";

import { progressStats, type Save } from "@/lib/academy";

export function ProgressTrack({ save, compact = false }: { save: Save; compact?: boolean }) {
  const p = progressStats(save);

  return (
    <div className={compact ? "progress-track is-compact" : "progress-track"} aria-label="Lesson progress">
      <div className="progress-meta">
        <span className="progress-label">
          Lessons {p.done} / {p.total}
        </span>
        <span className="progress-pct">{p.pct}%</span>
      </div>
      <div
        className="progress-bar"
        role="progressbar"
        aria-valuenow={p.done}
        aria-valuemin={0}
        aria-valuemax={p.total}
        aria-label={`${p.done} of ${p.total} lessons cleared`}
      >
        <span className="progress-fill" style={{ width: `${p.pct}%` }} />
      </div>
      {!compact && (
        <div className="progress-split">
          <span>
            Free {p.freeDone}/{p.freeTotal}
          </span>
          <span>
            Club {p.clubDone}/{p.clubTotal}
          </span>
          <span>
            ★ {p.stars}/{p.maxStars}
          </span>
        </div>
      )}
    </div>
  );
}
