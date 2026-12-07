"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_SAVE,
  loadSave,
  writeSave,
  type Save,
  type WriteSaveResult,
} from "@/lib/academy";

function messageForWrite(result: WriteSaveResult): string | null {
  if (result.ok) return null;
  if (result.reason === "quota") return "This browser is out of storage space";
  if (result.reason === "blocked") return "This browser blocked saving progress";
  if (result.reason === "ssr") return null;
  return "Could not save progress";
}

export function useSave() {
  const [save, setSaveState] = useState<Save>({ ...DEFAULT_SAVE, cleared: [] });
  const [ready, setReady] = useState(false);
  const [writeError, setWriteError] = useState<string | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    try {
      setSaveState(loadSave());
    } catch {
      setSaveState({ ...DEFAULT_SAVE, cleared: [] });
      setWriteError("Could not read saved progress");
    }
    readyRef.current = true;
    setReady(true);
  }, []);

  function setSave(next: Save) {
    setSaveState(next);
    if (!readyRef.current) return;
    try {
      const result = writeSave(next);
      setWriteError(messageForWrite(result));
    } catch {
      setWriteError("Could not save progress");
    }
  }

  function toggleMute() {
    setSave({ ...save, muted: !save.muted });
  }

  function clearWriteError() {
    setWriteError(null);
  }

  return { save, setSave, ready, toggleMute, writeError, clearWriteError };
}
