export type Tutorial = {
  id: string;
  title: string;
  ages: string;
  minutes: number;
  skill: string;
  summary: string;
  steps: { heading: string; body: string }[];
  tryNext: { label: string; href: string };
};

export const TUTORIALS: Tutorial[] = [
  {
    id: "what-is-a-program",
    title: "What is a program?",
    ages: "6–8",
    minutes: 5,
    skill: "Basics",
    summary: "A program is a list of steps a computer follows in order.",
    steps: [
      {
        heading: "Steps in a row",
        body: "When you tell a friend stand up, walk three steps, sit down, you gave them a program. Computers are the same: they only do what you list, in that order.",
      },
      {
        heading: "Order matters",
        body: "If you say collect the star before move forward, the critter collects nothing. Put the move first, then collect.",
      },
      {
        heading: "Try it",
        body: "Open First steps in Learn. Stack Move, Move, Move, Collect. Press Run and watch the star disappear.",
      },
    ],
    tryNext: { label: "Open First steps", href: "/learn" },
  },
  {
    id: "turns-and-facing",
    title: "Turns and facing",
    ages: "6–10",
    minutes: 6,
    skill: "Motion",
    summary: "Turning changes which way the next move goes.",
    steps: [
      {
        heading: "Four directions",
        body: "The critter faces up, right, down, or left. Move always goes the way it is facing.",
      },
      {
        heading: "Left and right",
        body: "Turn left spins counter-clockwise. Turn right spins clockwise. One turn is a quarter circle.",
      },
      {
        heading: "Corner trick",
        body: "To go around a corner: move to the corner, turn, then move again. That is how Turn the corner works.",
      },
    ],
    tryNext: { label: "Play Path Puzzle", href: "/games/path" },
  },
  {
    id: "repeat-loops",
    title: "Repeat means do it again",
    ages: "8–12",
    minutes: 8,
    skill: "Loops",
    summary: "A repeat block runs the same steps many times so you do not copy-paste.",
    steps: [
      {
        heading: "Why loops?",
        body: "Moving forward five times by hand is boring. Repeat 5 with one Move inside is shorter and easier to change.",
      },
      {
        heading: "Body of the loop",
        body: "Everything inside the repeat runs each time. Put only the steps that should happen again.",
      },
      {
        heading: "Club lessons",
        body: "Loop the meadow and other club missions use Repeat. Try them after you unlock the club, or practice the idea in Maze Runner.",
      },
    ],
    tryNext: { label: "Open Maze Runner", href: "/games/maze" },
  },
  {
    id: "debugging",
    title: "Finding bugs",
    ages: "7–12",
    minutes: 7,
    skill: "Debugging",
    summary: "A bug is a mistake in the steps. Coders fix bugs by reading the plan carefully.",
    steps: [
      {
        heading: "Read the goal",
        body: "Ask: what should happen? Walk to the star? Collect it? Turn first?",
      },
      {
        heading: "Compare to the program",
        body: "Check each line. Is a turn missing? Is collect too early? Does the path hit a wall?",
      },
      {
        heading: "Change one thing",
        body: "Fix one step, run again, and watch. Small changes are easier to understand.",
      },
    ],
    tryNext: { label: "Play Fix the Bug", href: "/games/bug" },
  },
  {
    id: "planning-paths",
    title: "Plan before you run",
    ages: "8–12",
    minutes: 8,
    skill: "Problem solving",
    summary: "Good coders think about the path before stacking blocks.",
    steps: [
      {
        heading: "See the grid",
        body: "Count how many steps up or across. Notice rocks and walls you must avoid.",
      },
      {
        heading: "Say it out loud",
        body: "Up two, right one, up one, collect. Saying the plan helps your brain check it.",
      },
      {
        heading: "Then code",
        body: "Only after the plan is clear should you stack blocks. That is problem solving.",
      },
    ],
    tryNext: { label: "Try a problem challenge", href: "/problems" },
  },
];

export function tutorialById(id: string): Tutorial | undefined {
  return TUTORIALS.find((t) => t.id === id);
}
