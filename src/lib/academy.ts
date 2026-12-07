export type CritterId = "fox" | "panda" | "nimbus" | "ember";
export type Dir = 0 | 1 | 2 | 3;
export type Action = "forward" | "left" | "right" | "collect";
export type PayMethod = "bkash" | "nagad" | "bank";

export type Step =
  | { id: string; kind: Action }
  | { id: string; kind: "repeat"; times: number; body: Step[] };

export type Star = { x: number; y: number };
export type MissionId = "m1" | "m2";

export type Mission = {
  id: MissionId;
  title: string;
  level: string;
  blurb: string;
  goal: string;
  cols: number;
  rows: number;
  startX: number;
  startY: number;
  startDir: Dir;
  stars: Star[];
  loops: boolean;
  club: boolean;
  hint: string;
};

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

export const MISSIONS: Mission[] = [
  {
    id: "m1",
    title: "First steps",
    level: "Ages 6–8",
    blurb: "Walk in a straight line and pick up one star.",
    goal: "Stand on the star, then collect it.",
    cols: 5,
    rows: 5,
    startX: 2,
    startY: 4,
    startDir: 0,
    stars: [{ x: 2, y: 1 }],
    loops: false,
    club: false,
    hint: "Three moves forward, then Collect star.",
  },
  {
    id: "m2",
    title: "Loop the meadow",
    level: "Ages 8–12",
    blurb: "Three stars. A loop is shorter than tapping Move again and again.",
    goal: "Collect every star. Repeat blocks count.",
    cols: 6,
    rows: 5,
    startX: 0,
    startY: 4,
    startDir: 1,
    stars: [
      { x: 3, y: 4 },
      { x: 3, y: 1 },
      { x: 5, y: 1 },
    ],
    loops: true,
    club: true,
    hint: "Repeat Move 3 times, collect, turn left, repeat Move 3 times, collect, turn right, repeat Move 2 times, collect.",
  },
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
      cleared: Array.isArray(parsed.cleared) ? parsed.cleared : [],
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

export function expand(steps: Step[], cap = 48): Action[] {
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
