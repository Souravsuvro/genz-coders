export type Story = { id: string; pack: string; title: string; lines: string[] };
export type Snack = { id: string; title: string; sequence: string[]; unlockAfter: string | null };

export const PACKS = [
  { id: "open", title: "Open Meadow", unlockAfter: null as string | null },
  { id: "snack", title: "Snack Side", unlockAfter: "open" },
  { id: "night", title: "Night Bounce", unlockAfter: "snack" },
];

export const STORIES: Story[] = [
  { id: "mango", pack: "open", title: "Almost Lost the Mango", lines: ["Blaze Fox carried a mango cube.", "A rock blocked the path.", "One turn, then one hop, and the mango stayed cool.", "Change one step — not the whole day."] },
  { id: "third", pack: "open", title: "Hot, Cold, or Meadow?", lines: ["Bamboo was offered hot soup or cold juice.", "Bamboo invented meadow tea instead.", "A third path is often the kind one.", "Code is full of third paths."] },
  { id: "star", pack: "open", title: "I Want a Star", lines: ["Pip asked the sky for a star.", "Wishes did not move it.", "Hop, hop, collect did.", "Funny voices are fine. Clear steps are required."] },
  { id: "fair", pack: "snack", title: "Fair Toppings", lines: ["One pizza, three friends.", "Grabbing first made frowns.", "Loop: slice, share, thank.", "Fair loops keep the party friendly."] },
  { id: "pearl", pack: "snack", title: "Pearl Count", lines: ["Bubble Beet shouted random numbers.", "The cup spilled.", "Start at zero, add one, stop at six.", "Counting is a loop with a stop."] },
  { id: "race", pack: "snack", title: "Wrap Race", lines: ["Leaf Wrap raced Mango Spark.", "Running wild missed the trees.", "Arrows won: forward, left, forward.", "A plan can beat a sprint."] },
  { id: "hush", pack: "night", title: "The Quiet Bounce", lines: ["The party was loud.", "Ember practiced hops at home.", "A tiny rhythm became a walk-out tune.", "Quiet reps still count."] },
  { id: "map", pack: "night", title: "Star Map", lines: ["Nimbus wanted three stars.", "Guessing failed twice.", "A written path worked once.", "Write the map before you walk it."] },
  { id: "fog", pack: "night", title: "Fog Bridge", lines: ["Fog hid the next meadow.", "Blaze wanted a blind jump.", "Bamboo cleared one sunlit step at a time.", "Progress is a path, not a leap."] },
];

export const SNACKS: Snack[] = [
  { id: "s1", title: "Party plate", sequence: ["pizza", "mango", "pizza"], unlockAfter: null },
  { id: "s2", title: "Sweet heat", sequence: ["mango", "mango", "boba"], unlockAfter: "s1" },
  { id: "s3", title: "On the go", sequence: ["wrap", "boba", "wrap"], unlockAfter: "s2" },
  { id: "s4", title: "Brunch mix", sequence: ["pizza", "boba", "mango", "wrap"], unlockAfter: "s3" },
  { id: "s5", title: "Pearl loop", sequence: ["boba", "boba", "boba", "mango"], unlockAfter: "s4" },
  { id: "s6", title: "Picnic boss", sequence: ["wrap", "pizza", "mango", "boba", "wrap"], unlockAfter: "s5" },
];

export const ITEMS = [
  { id: "pizza", emoji: "🍕", label: "Pizza" },
  { id: "mango", emoji: "🥭", label: "Mango" },
  { id: "wrap", emoji: "🌯", label: "Wrap" },
  { id: "boba", emoji: "🧋", label: "Boba" },
];

export const HELPS = [
  { id: "line", who: "Pip", need: "The lunch line is chaos.", ok: "Wait, pick, thank — a tiny real-life program.", bad: "Shouting is not a plan." },
  { id: "lost", who: "Blaze", need: "A friend is stuck between rocks.", ok: "Draw arrows: left, forward, right.", bad: "Random hops waste energy." },
  { id: "hw", who: "Nimbus", need: "Three problems feel endless.", ok: "Repeat: read, try, check — then stop.", bad: "Skipping is an exit, not a loop." },
];

export function packStories(pack: string) {
  return STORIES.filter((s) => s.pack === pack);
}

export function packOpen(pack: string, done: string[]) {
  const row = PACKS.find((p) => p.id === pack);
  if (!row?.unlockAfter) return true;
  return packStories(row.unlockAfter).every((s) => done.includes(`story:${s.id}`));
}

export function snackOpen(level: Snack, done: string[]) {
  return !level.unlockAfter || done.includes(`snack:${level.unlockAfter}`);
}
