"use client";

import { useParams } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PackPlay } from "@/components/PackPlay";
import { useSave } from "@/components/useSave";
import { hasClub } from "@/lib/academy";
import { PUZZLES, packById } from "@/lib/pack";

export default function PuzzleDetailPage() {
  const params = useParams();
  const id = String(params?.id ?? "");
  const { save, toggleMute, writeError } = useSave();
  const card = packById(id);
  const club = hasClub(save);

  if (!card || card.kind !== "puzzle") {
    return (
      <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
        <p>That puzzle is not here.</p>
      </Shell>
    );
  }

  const idx = PUZZLES.findIndex((c) => c.id === card.id);
  const next = PUZZLES.slice(idx + 1).find((c) => c.free || club) ?? null;

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <PackPlay card={card} club={club} listHref="/puzzles" nextHref={next ? `/puzzles/${next.id}` : null} />
    </Shell>
  );
}
