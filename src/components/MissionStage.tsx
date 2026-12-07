"use client";

import { GRID_SIZE, type Mission1State, type Direction } from "@/lib/mission1";

const DIR_ROTATION: Record<Direction, string> = {
  0: "0deg",
  1: "90deg",
  2: "180deg",
  3: "-90deg",
};

interface Props {
  state: Mission1State;
  critterEmoji: string;
  critterName: string;
}

export default function MissionStage({ state, critterEmoji, critterName }: Props) {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100">
      <div
        className="relative mx-auto my-4 aspect-square w-full max-w-[320px] sm:max-w-[360px]"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          gap: "2px",
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isStar = state.starPositions.some((s) => s.x === x && s.y === y);
          const isCritter = state.x === x && state.y === y;
          const isPath = (x + y) % 2 === 0;

          return (
            <div
              key={i}
              className={`relative flex items-center justify-center rounded-lg transition-colors ${
                isPath ? "bg-emerald-200/60" : "bg-emerald-100/40"
              }`}
            >
              {isStar && (
                <span className="absolute text-2xl sm:text-3xl animate-pulse drop-shadow">
                  ⭐
                </span>
              )}
              {isCritter && (
                <div
                  className="absolute flex flex-col items-center transition-all duration-300 ease-out"
                  style={{
                    transform: `rotate(${DIR_ROTATION[state.dir]})`,
                  }}
                >
                  <span className="text-3xl sm:text-4xl drop-shadow-md select-none">
                    {critterEmoji}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mx-4 mb-4 rounded-2xl bg-white/80 px-4 py-3 text-center backdrop-blur">
        <p className="font-semibold text-slate-700">{state.message}</p>
        <div className="mt-1 flex items-center justify-center gap-3 text-sm text-slate-500">
          <span>{critterName}</span>
          <span>·</span>
          <span>Stars: {state.starsCollected}</span>
        </div>
      </div>

      {state.success && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-violet-600/90 backdrop-blur-sm">
          <div className="text-center text-white">
            <div className="text-6xl">🎉</div>
            <h3 className="mt-2 font-display text-3xl font-bold">Mission Complete!</h3>
            <p className="mt-1 text-violet-100">You earned 3 stars</p>
          </div>
        </div>
      )}
    </div>
  );
}
