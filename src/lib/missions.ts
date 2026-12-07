export type Dir = 0 | 1 | 2 | 3;
export type Star = { x: number; y: number };
export type MissionId =
  | "m1" | "m2" | "m3" | "m4" | "m5" | "m6" | "m7" | "m8"
  | "m9" | "m10" | "m11" | "m12" | "m13" | "m14" | "m15" | "m16";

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

export const STARS_PER_CLEAR = 3;

export const MISSIONS: Mission[] = [
  {
    id: "m1",
    title: "First steps",
    level: "Ages 6–8",
    blurb: "Walk in a straight line and pick up one star.",
    goal: "Stand on the star, then collect it.",
    cols: 5, rows: 5, startX: 2, startY: 4, startDir: 0,
    stars: [{ x: 2, y: 1 }],
    loops: false, club: false,
    hint: "Three moves forward, then Collect star.",
  },
  {
    id: "m3",
    title: "Turn the corner",
    level: "Ages 6–8",
    blurb: "The star is not straight ahead. Turn, then walk.",
    goal: "Turn once, walk to the star, collect it.",
    cols: 5, rows: 5, startX: 1, startY: 4, startDir: 0,
    stars: [{ x: 3, y: 2 }],
    loops: false, club: false,
    hint: "Move forward ×2, Turn right, Move forward ×2, Collect star.",
  },
  {
    id: "m4",
    title: "Two star trail",
    level: "Ages 8–10",
    blurb: "Collect both stars. Order matters — plan the path first.",
    goal: "Collect every star on the path.",
    cols: 6, rows: 5, startX: 0, startY: 4, startDir: 1,
    stars: [{ x: 2, y: 4 }, { x: 2, y: 1 }],
    loops: false, club: false,
    hint: "Move forward ×2, Collect, Turn left, Move forward ×3, Collect.",
  },
  {
    id: "m7",
    title: "Around the rock",
    level: "Ages 6–8",
    blurb: "Go past the open space, turn, and pick up the star.",
    goal: "Reach the star with two turns.",
    cols: 5, rows: 5, startX: 0, startY: 4, startDir: 0,
    stars: [{ x: 4, y: 2 }],
    loops: false, club: false,
    hint: "Move ×2, Turn right, Move ×4, Turn left, Move ×2, Collect.",
  },
  {
    id: "m8",
    title: "Mirror stars",
    level: "Ages 8–10",
    blurb: "Two stars on opposite sides. Visit both.",
    goal: "Collect both stars.",
    cols: 7, rows: 5, startX: 3, startY: 4, startDir: 0,
    stars: [{ x: 1, y: 2 }, { x: 5, y: 2 }],
    loops: false, club: false,
    hint: "Move ×2, Turn left, Move ×2, Collect, Turn right ×2, Move ×4, Collect.",
  },
  {
    id: "m9",
    title: "L-path",
    level: "Ages 8–10",
    blurb: "An L-shaped walk with three stars.",
    goal: "Collect all three stars.",
    cols: 6, rows: 6, startX: 0, startY: 5, startDir: 0,
    stars: [{ x: 0, y: 2 }, { x: 0, y: 0 }, { x: 3, y: 0 }],
    loops: false, club: false,
    hint: "Move ×3, Collect, Move ×2, Collect, Turn right, Move ×3, Collect.",
  },
  {
    id: "m2",
    title: "Loop the meadow",
    level: "Ages 8–12",
    blurb: "Three stars. A loop is shorter than tapping Move again and again.",
    goal: "Collect every star. Repeat blocks count.",
    cols: 6, rows: 5, startX: 0, startY: 4, startDir: 1,
    stars: [{ x: 3, y: 4 }, { x: 3, y: 1 }, { x: 5, y: 1 }],
    loops: true, club: true,
    hint: "Repeat Move 3×, Collect, Turn left, Repeat Move 3×, Collect, Turn right, Repeat Move 2×, Collect.",
  },
  {
    id: "m5",
    title: "Zigzag meadow",
    level: "Ages 8–12",
    blurb: "Four stars in a zigzag. Use Repeat for the long stretches.",
    goal: "Collect all four stars.",
    cols: 7, rows: 5, startX: 0, startY: 4, startDir: 1,
    stars: [{ x: 2, y: 4 }, { x: 2, y: 1 }, { x: 5, y: 1 }, { x: 5, y: 4 }],
    loops: true, club: true,
    hint: "Repeat Move 2×, Collect, Turn left, Repeat Move 3×, Collect, Turn right, Repeat Move 3×, Collect, Turn right, Repeat Move 3×, Collect.",
  },
  {
    id: "m6",
    title: "Box path",
    level: "Ages 10–12",
    blurb: "Four corner stars. One Repeat pattern can walk a whole side.",
    goal: "Collect every corner star.",
    cols: 5, rows: 5, startX: 0, startY: 4, startDir: 0,
    stars: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }, { x: 0, y: 4 }],
    loops: true, club: true,
    hint: "For each side: Repeat Move 4×, Collect, Turn right — four times.",
  },
  {
    id: "m10",
    title: "Three corners",
    level: "Ages 8–12",
    blurb: "Three corner stars. Plan turns carefully.",
    goal: "Collect all three corners.",
    cols: 5, rows: 5, startX: 0, startY: 4, startDir: 0,
    stars: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }],
    loops: true, club: true,
    hint: "Repeat Move 4×, Collect, Turn right, Repeat Move 4×, Collect, Turn right, Repeat Move 4×, Collect.",
  },
  {
    id: "m11",
    title: "Long road",
    level: "Ages 8–12",
    blurb: "One long line of stars. Repeat makes it short to write.",
    goal: "Collect every star on the road.",
    cols: 8, rows: 3, startX: 0, startY: 1, startDir: 1,
    stars: [{ x: 2, y: 1 }, { x: 4, y: 1 }, { x: 6, y: 1 }, { x: 7, y: 1 }],
    loops: true, club: true,
    hint: "Move ×2, Collect, four times (adjust last step for the final star).",
  },
  {
    id: "m12",
    title: "Snake path",
    level: "Ages 10–12",
    blurb: "Slide across rows like a snake. Loops help each row.",
    goal: "Collect the stars on each row.",
    cols: 6, rows: 4, startX: 0, startY: 3, startDir: 1,
    stars: [{ x: 2, y: 3 }, { x: 5, y: 3 }, { x: 5, y: 1 }, { x: 2, y: 1 }],
    loops: true, club: true,
    hint: "Repeat Move 2×, Collect, Repeat Move 3×, Collect, Turn left, Move ×2, Turn left, Repeat Move 3×, Collect, Repeat Move 3×, Collect.",
  },
  {
    id: "m13",
    title: "Diamond tips",
    level: "Ages 10–12",
    blurb: "Stars at the tips of a diamond shape.",
    goal: "Collect all four tip stars.",
    cols: 7, rows: 7, startX: 3, startY: 6, startDir: 0,
    stars: [{ x: 3, y: 3 }, { x: 6, y: 3 }, { x: 3, y: 0 }, { x: 0, y: 3 }],
    loops: true, club: true,
    hint: "Move ×3, Collect, Turn right, Move ×3, Collect, Turn left, Move ×3, Collect, Turn left, Move ×3, Collect.",
  },
  {
    id: "m14",
    title: "Ladder up",
    level: "Ages 10–12",
    blurb: "Climb a ladder of stars — short hops and turns.",
    goal: "Collect every ladder star.",
    cols: 5, rows: 7, startX: 0, startY: 6, startDir: 0,
    stars: [{ x: 0, y: 4 }, { x: 2, y: 4 }, { x: 2, y: 2 }, { x: 4, y: 2 }, { x: 4, y: 0 }],
    loops: true, club: true,
    hint: "Move ×2, Collect, Turn right, Move ×2, Collect, Turn left, Move ×2, Collect, Turn right, Move ×2, Collect, Turn left, Move ×2, Collect.",
  },
  {
    id: "m15",
    title: "Star garden",
    level: "Ages 10–12",
    blurb: "Five stars scattered in a garden. Plan the shortest path.",
    goal: "Collect all five stars.",
    cols: 7, rows: 6, startX: 0, startY: 5, startDir: 1,
    stars: [{ x: 1, y: 5 }, { x: 3, y: 3 }, { x: 5, y: 5 }, { x: 5, y: 1 }, { x: 1, y: 1 }],
    loops: true, club: true,
    hint: "Move, Collect, then plan a path through the remaining four — use turns and short repeats.",
  },
  {
    id: "m16",
    title: "Grand tour",
    level: "Ages 10–12",
    blurb: "The big finish — six stars around the meadow edge.",
    goal: "Collect every star on the tour.",
    cols: 7, rows: 6, startX: 0, startY: 5, startDir: 0,
    stars: [{ x: 0, y: 2 }, { x: 0, y: 0 }, { x: 3, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 3 }, { x: 6, y: 5 }],
    loops: true, club: true,
    hint: "Follow the edge: up, across the top, down the right side — collect each star as you land on it.",
  },
];
