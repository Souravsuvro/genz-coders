"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULT_SAVE, loadSave, writeSave, type Save } from "@/lib/academy";

export function useSave() {
  const [save, setSaveState] = useState<Save>(DEFAULT_SAVE);
  const [ready, setReady] = useState(false);
  const readyRef = useRef(false);

  useEffect(() => {
    setSaveState(loadSave());
    readyRef.current = true;
    setReady(true);
  }, []);

  function setSave(next: Save) {
    setSaveState(next);
    if (readyRef.current) writeSave(next);
  }

  function toggleMute() {
    setSave({ ...save, muted: !save.muted });
  }

  return { save, setSave, ready, toggleMute };
}
