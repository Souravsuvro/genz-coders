export type Problem = {
  id: string;
  title: string;
  ages: string;
  difficulty: "easy" | "medium" | "hard";
  skill: string;
  prompt: string;
  hints: string[];
  solutionIdea: string;
  tryHref: string;
  tryLabel: string;
};

export const PROBLEMS: Problem[] = [
  {
    id: "p1-two-stars",
    title: "Two stars, one path",
    ages: "6–8",
    difficulty: "easy",
    skill: "Sequence",
    prompt: "The critter must collect two stars that sit on the same row. What order of moves and collects works without extra turns?",
    hints: [
      "Walk to the first star, collect, then keep walking to the second.",
      "You only need Move and Collect if they are already in a straight line.",
    ],
    solutionIdea: "Move until you are on star one → Collect → Move until star two → Collect.",
    tryHref: "/learn",
    tryLabel: "Practice in Learn",
  },
  {
    id: "p2-wrong-turn",
    title: "The wrong turn",
    ages: "7–10",
    difficulty: "easy",
    skill: "Debugging",
    prompt: "A program turns left when the star is to the right. What is the smallest change that fixes it?",
    hints: [
      "Only the turn is wrong.",
      "Left and right are opposites.",
    ],
    solutionIdea: "Replace Turn left with Turn right (or flip the turn once).",
    tryHref: "/games/bug",
    tryLabel: "Fix the Bug",
  },
  {
    id: "p3-around-wall",
    title: "Around the wall",
    ages: "8–12",
    difficulty: "medium",
    skill: "Planning",
    prompt: "A wall blocks the straight path to the exit. Plan a path that goes beside the wall, then back toward the goal.",
    hints: [
      "Draw the detour with your finger first.",
      "You will need at least two turns: one to leave the straight line, one to face the exit again.",
    ],
    solutionIdea: "Move up to the wall, turn, slide past, turn toward the exit, then finish.",
    tryHref: "/games/maze",
    tryLabel: "Maze Runner",
  },
  {
    id: "p4-repeat-lane",
    title: "Shorten with repeat",
    ages: "8–12",
    difficulty: "medium",
    skill: "Loops",
    prompt: "You need to move forward six times. How do you write that with a Repeat block instead of six separate Moves?",
    hints: [
      "Repeat counts how many times the inside runs.",
      "Put one Move inside Repeat 6.",
    ],
    solutionIdea: "Repeat 6 { Move forward }.",
    tryHref: "/learn",
    tryLabel: "Club loop lessons",
  },
  {
    id: "p5-score-goal",
    title: "Reach a score of 5",
    ages: "7–12",
    difficulty: "medium",
    skill: "Variables",
    prompt: "In Star Catch, each star adds 1 to your score. What do you need to do to reach 5?",
    hints: [
      "Score is a number that grows when something good happens.",
      "Catch five stars without missing too many if the game ends early.",
    ],
    solutionIdea: "Move under five falling stars so the score variable reaches 5.",
    tryHref: "/games/catch",
    tryLabel: "Star Catch",
  },
  {
    id: "p6-quiz-master",
    title: "Explain a loop",
    ages: "8–12",
    difficulty: "hard",
    skill: "Concepts",
    prompt: "In your own words: why is Repeat better than copying Move ten times?",
    hints: [
      "Think about changing the number of steps later.",
      "Think about mistakes and reading the program.",
    ],
    solutionIdea: "One number controls all steps; the program is shorter and easier to fix.",
    tryHref: "/games/quiz",
    tryLabel: "Code Quiz",
  },
];
