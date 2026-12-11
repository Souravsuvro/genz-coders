export type GameId =
  | "pattern"
  | "bug"
  | "path"
  | "creature-lab"
  | "story-studio"
  | "quiz"
  | "maze"
  | "catch";

export type GameMeta = {
  id: GameId;
  title: string;
  skill: string;
  ages: string;
  blurb: string;
  emoji: string;
  href: string;
  free: true;
};

export const GAMES: GameMeta[] = [
  {
    id: "pattern",
    title: "Pattern Echo",
    skill: "Sequences",
    ages: "6–10",
    blurb: "Watch the lights, then tap the same order. Builds memory for step-by-step code.",
    emoji: "🌈",
    href: "/games/pattern",
    free: true,
  },
  {
    id: "bug",
    title: "Fix the Bug",
    skill: "Debugging",
    ages: "7–12",
    blurb: "A tiny program is wrong. Pick the block that fixes it — just like real coders.",
    emoji: "🐛",
    href: "/games/bug",
    free: true,
  },
  {
    id: "path",
    title: "Path Puzzle",
    skill: "Planning",
    ages: "6–12",
    blurb: "Put the steps in the right order so the critter reaches the star.",
    emoji: "🗺️",
    href: "/games/path",
    free: true,
  },
  {
    id: "quiz",
    title: "Code Quiz",
    skill: "Concepts",
    ages: "7–12",
    blurb: "Short questions about loops, order, bugs, and planning. Learn by choosing.",
    emoji: "❓",
    href: "/games/quiz",
    free: true,
  },
  {
    id: "maze",
    title: "Maze Runner",
    skill: "Problem solving",
    ages: "8–12",
    blurb: "Steer around walls to the exit. Plan the path before you run.",
    emoji: "🧩",
    href: "/games/maze",
    free: true,
  },
  {
    id: "catch",
    title: "Star Catch",
    skill: "Variables & timing",
    ages: "7–12",
    blurb: "Move under falling stars and grow your score. Practice counting and reaction.",
    emoji: "⭐",
    href: "/games/catch",
    free: true,
  },
  {
    id: "creature-lab",
    title: "Code a Creature Dance",
    skill: "Creative coding",
    ages: "6–12",
    blurb: "Choose a character, build an action sequence, then run your tiny dance program.",
    emoji: "🪩",
    href: "/games/creature-lab",
    free: true,
  },
  {
    id: "story-studio",
    title: "Story Studio",
    skill: "Creative coding",
    ages: "6–12",
    blurb: "Choose a character and scene, arrange simple code blocks, and bring a little story to life.",
    emoji: "🎬",
    href: "/studio",
    free: true,
  },
];

export function gameById(id: string): GameMeta | undefined {
  return GAMES.find((g) => g.id === id);
}
