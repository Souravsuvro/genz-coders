import { MISSIONS, STARS_PER_CLEAR, type Mission, type MissionId } from "./missions";
export type { Mission, MissionId } from "./missions";
export { MISSIONS, STARS_PER_CLEAR } from "./missions";

export type CritterId = "fox" | "panda" | "nimbus" | "ember";
export type Dir = 0 | 1 | 2 | 3;
export type Action = "forward" | "left" | "right" | "collect";
export type PayMethod = "bkash" | "nagad" | "bank";

export type Step =
  | { id: string; kind: Action }
  | { id: string; kind: "repeat"; times: number; body: Step[] };

export type Star = { x: number; y: number };
export type Sim = {
  x: number;
  y: number;
  dir: Dir;
  stars: Star[];
  collected: number;
  message: string;
  success: boolean;
  bumped: boolean;
};

export type Receipt = {
  method: PayMethod;
  childName: string;
  parentPhone: string;
  trxId: string;
  note: string;
  createdAt: string;
};

export type Save = {
  critter: CritterId;
  name: string;
  stars: number;
  cleared: MissionId[];
  muted: boolean;
  receipt: Receipt | null;
};

export const PRICE_BDT = 499;
export const PAY_NUMBER = "01771963375";
export const BANK_NAME = "Eastern Bank PLC";
export const CLUB_DAYS = 30;

export const CRITTERS: { id: CritterId; name: string; trait: string }[] = [
  { id: "fox", name: "Blaze", trait: "Quick steps" },
  { id: "panda", name: "Bamboo", trait: "Calm planner" },
  { id: "nimbus", name: "Nimbus", trait: "Looks ahead" },
  { id: "ember", name: "Ember", trait: "Loves loops" },
];

const KEY = "genz-coders-save-v1";

export const DEFAULT_SAVE: Save = {
  critter: "fox",
  name: "",
  stars: 0,
  cleared: [],
  muted: false,
  receipt: null,
};

export function loadSave(): Save {
  if (typeof window === "undefined") return { ...DEFAULT_SAVE, cleared: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_SAVE, cleared: [] };
    const parsed = JSON.parse(raw) as Partial<Save>;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      cleared: Array.isArray(parsed.cleared) ? (parsed.cleared as MissionId[]) : [],
      receipt: parsed.receipt ?? null,
    };
  } catch {
    return { ...DEFAULT_SAVE, cleared: [] };
  }
}

export function writeSave(save: Save) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(save));
}

export function clubUntil(save: Save): Date | null {
  const id = save.receipt?.trxId?.trim() ?? "";
  if (id.length < 6 || !save.receipt) return null;
  const created = Date.parse(save.receipt.createdAt);
  if (!Number.isFinite(created)) return null;
  return new Date(created + CLUB_DAYS * 24 * 60 * 60 * 1000);
}

export function hasClub(save: Save) {
  const until = clubUntil(save);
  return !!until && until.getTime() > Date.now();
}

export function formatClubDate(date: Date) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function missionById(id: MissionId) {
  return MISSIONS.find((m) => m.id === id) ?? MISSIONS[0];
}

export function nextMissionId(id: MissionId): MissionId | null {
  const i = MISSIONS.findIndex((m) => m.id === id);
  if (i < 0 || i >= MISSIONS.length - 1) return null;
  return MISSIONS[i + 1].id;
}

export type ProgressStats = {
  total: number;
  done: number;
  pct: number;
  freeTotal: number;
  freeDone: number;
  clubTotal: number;
  clubDone: number;
  stars: number;
  maxStars: number;
};

export function progressStats(save: Save): ProgressStats {
  const valid = new Set(MISSIONS.map((m) => m.id));
  const cleared = save.cleared.filter((id) => valid.has(id));
  const free = MISSIONS.filter((m) => !m.club);
  const club = MISSIONS.filter((m) => m.club);
  const freeDone = free.filter((m) => cleared.includes(m.id)).length;
  const clubDone = club.filter((m) => cleared.includes(m.id)).length;
  const done = cleared.length;
  const total = MISSIONS.length;
  return {
    total,
    done,
    pct: total === 0 ? 0 : Math.round((done / total) * 100),
    freeTotal: free.length,
    freeDone,
    clubTotal: club.length,
    clubDone,
    stars: save.stars,
    maxStars: total * STARS_PER_CLEAR,
  };
}

export function freshSim(m: Mission): Sim {
  return {
    x: m.startX,
    y: m.startY,
    dir: m.startDir,
    stars: m.stars.map((s) => ({ ...s })),
    collected: 0,
    message: m.goal,
    success: false,
    bumped: false,
  };
}

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];

export function apply(sim: Sim, action: Action, cols: number, rows: number): Sim {
  if (sim.success) return sim;
  if (action === "left") {
    return { ...sim, dir: ((sim.dir + 3) % 4) as Dir, message: "Turned left.", bumped: false };
  }
  if (action === "right") {
    return { ...sim, dir: ((sim.dir + 1) % 4) as Dir, message: "Turned right.", bumped: false };
  }
  if (action === "forward") {
    const x = sim.x + DX[sim.dir];
    const y = sim.y + DY[sim.dir];
    if (x < 0 || y < 0 || x >= cols || y >= rows) {
      return { ...sim, message: "The meadow ends there. Turn and try another way.", bumped: true };
    }
    return { ...sim, x, y, message: "Moved forward.", bumped: false };
  }
  const hit = sim.stars.some((s) => s.x === sim.x && s.y === sim.y);
  if (!hit) {
    return { ...sim, message: "No star under your feet yet.", bumped: true };
  }
  const stars = sim.stars.filter((s) => !(s.x === sim.x && s.y === sim.y));
  const success = stars.length === 0;
  return {
    ...sim,
    stars,
    collected: sim.collected + 1,
    success,
    bumped: false,
    message: success ? "Every star is yours." : "Star collected. Keep going.",
  };
}

export function expand(steps: Step[], cap = 80): Action[] {
  const out: Action[] = [];
  const walk = (list: Step[]) => {
    for (const step of list) {
      if (out.length >= cap) return;
      if (step.kind === "repeat") {
        const times = Math.min(8, Math.max(1, step.times | 0));
        for (let i = 0; i < times; i++) walk(step.body);
      } else {
        out.push(step.kind);
      }
    }
  };
  walk(steps);
  return out;
}

let seq = 1;
export function nid() {
  seq += 1;
  return `b${seq}`;
}

export function blockLabel(kind: Action | "repeat") {
  if (kind === "forward") return "Move forward";
  if (kind === "left") return "Turn left";
  if (kind === "right") return "Turn right";
  if (kind === "collect") return "Collect star";
  return "Repeat";
}
