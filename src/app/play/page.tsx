"use client";

import Link from "next/link";
import { useState } from "react";

const CRITTERS = [
  { id: "fox", emoji: "🦊", name: "Blaze", color: "from-orange-400 to-amber-500" },
  { id: "panda", emoji: "🐼", name: "Bamboo", color: "from-slate-600 to-slate-800" },
  { id: "unicorn", emoji: "🦄", name: "Sparkle", color: "from-pink-400 to-purple-500" },
  { id: "dragon", emoji: "🐉", name: "Ember", color: "from-emerald-400 to-teal-500" },
];

export default function PlayPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);

  if (started) {
    return (
      <div className="flex min-h-screen flex-col bg-sky-50">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <Link href="/" className="font-display text-lg font-bold text-violet-700">
            ← GENZ CODERS
          </Link>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
              ★ 0 Stars
            </span>
            <span className="text-2xl">
              {CRITTERS.find((c) => c.id === selected)?.emoji}
            </span>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-4 sm:p-6 lg:flex-row">
          {/* Stage */}
          <div className="flex flex-1 flex-col rounded-3xl bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-800">
                Mission 1: First Steps
              </h2>
              <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">
                Easy
              </span>
            </div>
            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-sky-200 to-emerald-100">
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                <div className="text-6xl drop-shadow-lg">
                  {CRITTERS.find((c) => c.id === selected)?.emoji}
                </div>
                <p className="mt-2 font-semibold text-slate-700">
                  {name || CRITTERS.find((c) => c.id === selected)?.name}
                </p>
              </div>
              <div className="absolute right-8 top-8 text-4xl">⭐</div>
              <div className="absolute left-12 top-16 text-3xl opacity-70">🌳</div>
              <div className="absolute bottom-20 right-16 text-3xl opacity-70">🌸</div>
            </div>
            <p className="mt-4 text-center text-slate-600">
              Use the blocks below to move your Critter to the star!
            </p>
          </div>

          {/* Blocks area (placeholder) */}
          <div className="w-full rounded-3xl bg-white p-4 shadow-xl lg:w-80">
            <h3 className="mb-3 font-display text-lg font-bold text-slate-800">
              Coding Blocks
            </h3>
            <div className="space-y-3">
              <div className="cursor-grab rounded-xl bg-blue-500 px-4 py-3 text-center font-bold text-white shadow-md active:cursor-grabbing">
                Move Forward
              </div>
              <div className="cursor-grab rounded-xl bg-purple-500 px-4 py-3 text-center font-bold text-white shadow-md active:cursor-grabbing">
                Turn Left
              </div>
              <div className="cursor-grab rounded-xl bg-purple-500 px-4 py-3 text-center font-bold text-white shadow-md active:cursor-grabbing">
                Turn Right
              </div>
              <div className="cursor-grab rounded-xl bg-amber-500 px-4 py-3 text-center font-bold text-white shadow-md active:cursor-grabbing">
                Collect Star
              </div>
            </div>
            <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center text-slate-400">
              Drop blocks here
            </div>
            <button className="btn-primary mt-6 w-full">
              ▶ Run Code
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-playful px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="mb-4 inline-block font-display text-sm font-semibold text-violet-600 hover:underline"
          >
            ← Back to home
          </Link>
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Choose Your Critter
          </h1>
          <p className="mt-2 text-slate-600">
            Who will join you on your coding adventure?
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {CRITTERS.map((critter) => (
            <button
              key={critter.id}
              onClick={() => setSelected(critter.id)}
              className={`card flex flex-col items-center gap-2 p-5 transition-all ${
                selected === critter.id
                  ? "ring-4 ring-violet-400 scale-105"
                  : "hover:scale-105"
              }`}
            >
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${critter.color} text-4xl shadow-lg`}
              >
                {critter.emoji}
              </div>
              <span className="font-display text-lg font-bold text-slate-800">
                {critter.name}
              </span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Give your Critter a name (optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  CRITTERS.find((c) => c.id === selected)?.name || "My Critter"
                }
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg outline-none focus:border-violet-400"
                maxLength={12}
              />
            </div>
            <button
              onClick={() => setStarted(true)}
              className="btn-primary w-full text-xl"
            >
              Start Adventure! 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
