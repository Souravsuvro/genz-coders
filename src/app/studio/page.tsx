"use client";

import { Shell } from "@/components/Shell";
import { StoryStudioEditor } from "@/components/StoryStudioEditor";
import { useSave } from "@/components/useSave";

export default function StudioPage() {
  const { save, toggleMute, writeError } = useSave();

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <StoryStudioEditor />
    </Shell>
  );
}
