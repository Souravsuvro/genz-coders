export type Act = "hop" | "left" | "right" | "share";

export type MakerChallenge = {
  id: string;
  ages: "6–8" | "8–10" | "10–12";
  title: string;
  goal: string;
  star: { r: number; c: number };
  broken?: Act[];
  hint: string;
};

export const ACTS: { id: Act; label: string }[] = [
  { id: "hop", label: "Hop" },
  { id: "left", label: "Turn left" },
  { id: "right", label: "Turn right" },
  { id: "share", label: "Share a snack" },
];

export const CHALLENGES: MakerChallenge[] = [
  { id: "mango-lane", ages: "6–8", title: "Mango lane", goal: "Hop to the mango.", star: { r: 1, c: 2 }, hint: "Three hops. No turns." },
  { id: "puddle-skip", ages: "6–8", title: "Puddle skip", goal: "Reach the star without stepping off the grass.", star: { r: 2, c: 2 }, hint: "Two hops is enough." },
  { id: "wrap-corner", ages: "8–10", title: "Wrap corner", goal: "Turn, then hop to the wrap.", star: { r: 2, c: 4 }, hint: "Two hops, turn right, two hops." },
  { id: "fix-picnic", ages: "8–10", title: "Fix the picnic", goal: "The program turns too soon. Repair it.", star: { r: 1, c: 2 }, broken: ["hop", "left", "hop"], hint: "Swap the turn for a hop." },
  { id: "share-loop", ages: "10–12", title: "Share loop", goal: "Hop three times, then share.", star: { r: 1, c: 2 }, hint: "Use “Hop ×3”, then Share." },
  { id: "scout-turn", ages: "10–12", title: "Scout turn", goal: "Face east, then hop to the edge star.", star: { r: 4, c: 4 }, hint: "Turn right once, then hop twice." },
];

export type Pose = { r: number; c: number; dir: 0 | 1 | 2 | 3; shared: boolean };

const DIRS = [
  { r: -1, c: 0 },
  { r: 0, c: 1 },
  { r: 1, c: 0 },
  { r: 0, c: -1 },
] as const;

export function startPose(): Pose {
  return { r: 4, c: 2, dir: 0, shared: false };
}

export function stepPose(pose: Pose, act: Act): Pose {
  if (act === "left") return { ...pose, dir: ((pose.dir + 3) % 4) as Pose["dir"] };
  if (act === "right") return { ...pose, dir: ((pose.dir + 1) % 4) as Pose["dir"] };
  if (act === "share") return { ...pose, shared: true };
  const d = DIRS[pose.dir];
  const r = pose.r + d.r;
  const c = pose.c + d.c;
  if (r < 0 || r > 4 || c < 0 || c > 4) return pose;
  return { ...pose, r, c };
}

export function runProgram(program: Act[]): Pose[] {
  const frames = [startPose()];
  let pose = startPose();
  for (const act of program) {
    pose = stepPose(pose, act);
    frames.push(pose);
  }
  return frames;
}

export function reached(pose: Pose, challenge: MakerChallenge) {
  return pose.r === challenge.star.r && pose.c === challenge.star.c;
}
