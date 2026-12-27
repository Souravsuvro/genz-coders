"use client";

import { useParams } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PackPlay } from "@/components/PackPlay";
import { useSave } from "@/components/useSave";
import { hasClub } from "@/lib/academy";
import { ARCADE, packById } from "@/lib/pack";

export default function ArcadeDetailPage() {
  const params = useParams();
  const id = String(params?.id ?? "");
  const { save, toggleMute, writeError } = useSave();
  const card = packById(id);
  const club = hasClub(save);

  if (!card || card.kind !== "game") {
    return (
      <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
        <p>That game card is not here.</p>
      </Shell>
    );
  }

  const idx = ARCADE.findIndex((c) => c.id === card.id);
  const next = ARCADE.slice(idx + 1).find((c) => c.free || club) ?? null;

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <PackPlay card={card} club={club} listHref="/games" nextHref={next ? `/games/pack/${next.id}` : null} />
    </Shell>
  );
}
