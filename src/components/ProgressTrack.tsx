"use client";

import { progressStats, type Save } from "@/lib/academy";

export function ProgressTrack({
  save,
  compact = false,
  writeError = null,
}: {
  save: Save;
  compact?: boolean;
  /** Soft message when the last save to localStorage failed */
  writeError?: string | null;
}) {
  let p;
  try {
    p = progressStats(save);
  } catch {
    p = progressStats(null);
  }

  const hasError = Boolean(p.error || writeError);
  const label = writeError ? writeError : p.error ? p.error : null;

  return (
    <div className={compact ? "progress-track is-compact" : "progress-track"} aria-label="Lesson progress">
      <div className="progress-meta">
        <span className="progress-label">{hasError ? "Progress" : `Lessons ${p.done} / ${p.total}`}</span>
        <span className="progress-pct">{hasError ? "—" : `${p.pct}%`}</span>
      </div>
      <div
        className="progress-bar"
        role="progressbar"
        aria-valuenow={hasError ? 0 : p.done}
        aria-valuemin={0}
        aria-valuemax={hasError ? 0 : p.total}
        aria-label={hasError ? "Progress temporarily unavailable" : `${p.done} of ${p.total} lessons cleared`}
      >
        <span className="progress-fill" style={{ width: hasError ? "0%" : `${p.pct}%` }} />
      </div>
      {!compact && !hasError && (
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
      {label && (
        <p className="progress-error" role="status">
          {label}. Your place on this device may not update until storage works again.
        </p>
      )}
    </div>
  );
}
