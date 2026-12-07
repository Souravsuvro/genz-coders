"use client";

import { Shell } from "@/components/Shell";
import { LearnSession } from "@/components/LearnSession";
import { useSave } from "@/components/useSave";
import { CRITTERS } from "@/lib/academy";

export default function LearnPage() {
  const { save, setSave, toggleMute, writeError, ready } = useSave();
  const critterName = CRITTERS.find((c) => c.id === save.critter)?.name ?? "Critter";

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <div className="name-row">
        <label htmlFor="critter-name">Critter name</label>
        <input
          id="critter-name"
          maxLength={16}
          placeholder={critterName}
          value={save.name}
          onChange={(e) => setSave({ ...save, name: e.target.value })}
        />
      </div>
      {ready ? <LearnSession save={save} setSave={setSave} /> : <p className="muted">Loading your lessons…</p>}
    </Shell>
  );
}
