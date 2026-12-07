export type CritterId = "fox" | "panda" | "unicorn" | "dragon";

export interface Progress {
  critterId: CritterId | null;
  critterName: string;
  stars: number;
  completedMissions: string[];
  currentMission: string;
}

const STORAGE_KEY = "genz-coders-progress-v1";

export const DEFAULT_PROGRESS: Progress = {
  critterId: null,
  critterName: "",
  stars: 0,
  completedMissions: [],
  currentMission: "mission-1",
};

export function loadProgress(): Progress {
  if (typeof window === "undefined") return { ...DEFAULT_PROGRESS };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: Progress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function awardStars(current: Progress, amount: number): Progress {
  const next = { ...current, stars: current.stars + amount };
  saveProgress(next);
  return next;
}

export function completeMission(current: Progress, missionId: string): Progress {
  if (current.completedMissions.includes(missionId)) return current;
  const next = {
    ...current,
    completedMissions: [...current.completedMissions, missionId],
    stars: current.stars + 3,
  };
  saveProgress(next);
  return next;
}
