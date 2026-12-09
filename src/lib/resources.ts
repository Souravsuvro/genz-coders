export type ResourceItem = {
  id: string;
  title: string;
  type: "video" | "printable";
  publisher: string;
  ageMin: number;
  ageMax: number;
  description: string;
  href: string;
  duration?: string;
  youtubeId?: string;
  attribution: string;
  access: string;
};

export const RESOURCES: ResourceItem[] = [
  {
    id: "scratch-start",
    title: "Getting started with Scratch",
    type: "video",
    publisher: "Scratch Team",
    ageMin: 8,
    ageMax: 12,
    duration: "1 min 42 sec",
    youtubeId: "9jTPZfhuVro",
    href: "https://www.youtube.com/watch?v=9jTPZfhuVro",
    description: "See how code can bring interactive stories, games and animations to life.",
    attribution: "Official Scratch Team tutorial on YouTube.",
    access: "Free to watch on YouTube.",
  },
  {
    id: "scratch-sprite",
    title: "Create a sprite with the Paint Editor",
    type: "video",
    publisher: "Scratch Team",
    ageMin: 8,
    ageMax: 12,
    duration: "2 min 16 sec",
    youtubeId: "9C_wblf4FIE",
    href: "https://www.youtube.com/watch?v=9C_wblf4FIE",
    description: "Watch a character take shape, then make one of your own in the creative challenge.",
    attribution: "Official Scratch Team tutorial on YouTube.",
    access: "Free to watch on YouTube.",
  },
  {
    id: "codeorg-unplugged",
    title: "Hour of Code unplugged activity pack",
    type: "printable",
    publisher: "Code.org",
    ageMin: 6,
    ageMax: 12,
    href: "https://code.org/files/Hour-of-Code-Unplugged-Activities.pdf",
    description: "Print and try movement, pattern and graph-paper programming activities away from a screen.",
    attribution: "Published by Code.org. Open the original PDF on the publisher's site.",
    access: "Free PDF from Code.org.",
  },
  {
    id: "scratch-sprite-guide",
    title: "Create an original sprite guide",
    type: "printable",
    publisher: "Scratch Foundation",
    ageMin: 8,
    ageMax: 12,
    href: "https://resources.scratch.mit.edu/www/guides/en/ScratchLearningResource_CreateOriginalSprite.pdf",
    description: "A printable guide to drawing a character, adding costumes and bringing a sprite into a project.",
    attribution: "Scratch Foundation, Creative Commons Attribution-ShareAlike 4.0 International.",
    access: "Free PDF from the Scratch Foundation.",
  },
];
