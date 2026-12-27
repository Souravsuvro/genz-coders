export type Ages = "6–8" | "8–10" | "10–12";
export type CardKind = "puzzle" | "game" | "lesson";
export type PackCard = {
  id: string;
  kind: CardKind;
  n: number;
  free: boolean;
  ages: Ages;
  title: string;
  prompt: string;
  scene: string[];
  choices: string[];
  answer: number;
};

const PUZZLE_BANK = [
  ["Odd snack", "Which snack does not belong?", ["🍕","🍕","🥭","🍕"], ["Mango","Pizza","Wrap"]],
  ["Next hop", "What comes next in the path?", ["🦊","➡️","🦊","➡️"], ["Fox","Mango","Star"]],
  ["Star count", "How many stars are showing?", ["⭐","⭐","⭐"], ["3","2","4"]],
  ["Thief door", "The thief hid behind the different door.", ["🚪","🚪","🪟","🚪"], ["Window","Door","Star"]],
  ["Goal count", "Which score matches the balls?", ["⚽","⚽"], ["2","1","3"]],
  ["Cartoon path", "What should the pal do next?", ["🦊","🪨","⭐"], ["Turn around the rock","Take a nap","Hide the star"]],
  ["Missing bite", "Which food completes the plate?", ["🍕","🥭","🍕","🥭"], ["Pizza","Boba","Star"]],
  ["Mirror bugs", "Which mark is the odd one?", ["🐛","🐛","🦋","🐛"], ["Butterfly","Bug","Star"]],
  ["Court steps", "How many hops to the basket?", ["🦊","⬜","⬜","🏀"], ["3","1","5"]],
  ["Funny echo", "What sound comes next?", ["👏","🔔","👏","🔔"], ["Clap","Bell","Star"]],
] as const;

const GAME_BANK = [
  ["Catch the firefly", "Tap the jar that holds the light.", ["🫙","✨","🫙"], ["Middle jar","Left jar","Right jar"]],
  ["Thief prints", "The thief left the trail that does not match.", ["🐾","🌼","🐾","🐾"], ["The flower","The paws","A star"]],
  ["Penalty count", "How many goals went in?", ["⚽","⚽","⚽"], ["3","2","4"]],
  ["Cartoon mix-up", "Which step fixes the silly picnic program?", ["Hop","Nap","Hop"], ["Swap nap for hop","Add another nap","Hide the food"]],
  ["Relay order", "Which order gets the baton home?", ["1","2","3"], ["1 then 2 then 3","3 then 1","Only 2"]],
  ["Odd kit", "Which kit is not for the match?", ["👕","👕","🎩","👕"], ["The hat","The shirt","The ball"]],
  ["Snack heist", "The thief took the food that appears once.", ["🥭","🥭","🌯"], ["Wrap","Mango","Pizza"]],
  ["Loop lap", "The loop hops three times. Where do you finish?", ["Hop","Hop","Hop","⭐"], ["On the star","On the first hop","You never stop"]],
  ["Cheer pattern", "What clap comes next?", ["👏","👏","🙌","👏","👏"], ["Cheer","Clap","Star"]],
  ["Clean path", "Which way avoids the mud?", ["🌧️","➡️","🌼"], ["Right toward the flower","Into the rain","Back home"]],
] as const;

const LESSON_BANK = [
  ["One step", "A program is a list of steps a pal follows from top to bottom.", ["🦊","1️⃣","2️⃣"], ["Order matters","Order is optional","Skip the list"]],
  ["A turn", "Turn before you hop if the star is not straight ahead.", ["🦊","↩️","⭐"], ["Turn, then hop","Hop into the rock","Close your eyes"]],
  ["A loop", "Repeat does the same steps again, then stops.", ["🔁","🦊","🛑"], ["Repeat, then stop","Repeat forever","Never repeat"]],
  ["A bug", "A bug is one wrong step. Swap that step and run again.", ["🐛","🔀","🦊"], ["Swap the wrong step","Add ten naps","Erase the star"]],
  ["A plan", "Look at the whole path before you press run.", ["🗺️","👀","▶️"], ["Plan, then run","Run, then look","Guess every time"]],
  ["A count", "Counting is how a number starts: one, two, three.", ["⭐","⭐","⭐"], ["Count the stars","Ignore the stars","Count forever"]],
  ["A choice", "If one door looks different, that is the branch you check.", ["🚪","🪟","🚪"], ["Check the different door","Open every door twice","Walk away"]],
  ["Fair share", "A loop can hand each friend the same snack.", ["🍕","🍕","🍕"], ["Share with a loop","Give one friend everything","Hide the plate"]],
  ["A stop", "Every loop needs an end or the pal never rests.", ["🔁","🛑","😴"], ["Give the loop an end","Leave it running","Delete the pal"]],
  ["A helper", "Helping is still a program: wait, act, thank.", ["⏳","🤝","🙏"], ["Wait, act, thank","Shout, grab, leave","Skip the friend"]],
] as const;

function spin(choices: readonly string[], shift: number) {
  return [0, 1, 2].map((idx) => choices[(idx - shift + 3) % 3]);
}

function ageFor(i: number): Ages {
  if (i < 34) return "6–8";
  if (i < 67) return "8–10";
  return "10–12";
}

function build(
  kind: CardKind,
  bank: readonly (readonly [string, string, readonly string[], readonly string[]])[],
  prefix: string,
): PackCard[] {
  return Array.from({ length: 100 }, (_, i) => {
    const b = bank[i % bank.length];
    const shift = i % 3;
    const n = String(i + 1).padStart(3, "0");
    return {
      id: prefix + n,
      kind,
      n: i + 1,
      free: i < 20,
      ages: ageFor(i),
      title: `${b[0]} ${i + 1}`,
      prompt: b[1],
      scene: [...b[2]],
      choices: spin(b[3], shift),
      answer: shift,
    };
  });
}

export const PUZZLES = build("puzzle", PUZZLE_BANK, "p");
export const ARCADE = build("game", GAME_BANK, "g");
export const LESSONS = build("lesson", LESSON_BANK, "l");
export const PACK: PackCard[] = [...PUZZLES, ...ARCADE, ...LESSONS];

export function packById(id: string) {
  return PACK.find((c) => c.id === id);
}
