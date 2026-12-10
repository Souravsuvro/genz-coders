export const STORY_STORAGE_KEY = "genz-coders:story-studio:v1";
export const STORY_VERSION = 1;
export const MAX_STORY_STEPS = 8;
export const MAX_STORY_TITLE = 36;
export const MAX_SPEECH_LENGTH = 80;

export const STORY_CHARACTERS = [
  { id: "fox", label: "Fox", emoji: "🦊" },
  { id: "cat", label: "Cat", emoji: "🐱" },
  { id: "frog", label: "Frog", emoji: "🐸" },
  { id: "robot", label: "Robot", emoji: "🤖" },
] as const;

export const STORY_BACKDROPS = [
  { id: "meadow", label: "Sunny meadow", emoji: "🌼" },
  { id: "ocean", label: "Coral cove", emoji: "🐚" },
  { id: "space", label: "Moon base", emoji: "🌙" },
] as const;

export const STORY_ACTIONS = [
  { id: "walk", label: "Walk", icon: "➜", color: "teal", hint: "Take a step across the stage." },
  { id: "jump", label: "Jump", icon: "↟", color: "gold", hint: "Bounce into the air." },
  { id: "spin", label: "Spin", icon: "⟳", color: "violet", hint: "Turn all the way around." },
  { id: "say", label: "Say", icon: "💬", color: "coral", hint: "Share a line with the audience." },
  { id: "glow", label: "Glow", icon: "✦", color: "blue", hint: "Light up for a moment." },
] as const;

export type StoryCharacterId = (typeof STORY_CHARACTERS)[number]["id"];
export type StoryBackdropId = (typeof STORY_BACKDROPS)[number]["id"];
export type StoryActionId = (typeof STORY_ACTIONS)[number]["id"];

export type StoryStep = {
  id: string;
  action: StoryActionId;
  text?: string;
};

export type StoryProject = {
  version: typeof STORY_VERSION;
  title: string;
  character: StoryCharacterId;
  backdrop: StoryBackdropId;
  steps: StoryStep[];
};

export function createEmptyStory(): StoryProject {
  return {
    version: STORY_VERSION,
    title: "My little story",
    character: "fox",
    backdrop: "meadow",
    steps: [],
  };
}

export function createStoryStep(action: StoryActionId): StoryStep {
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return {
    id,
    action,
    ...(action === "say" ? { text: "Hello, world!" } : {}),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isChoice<T extends readonly { id: string }[]>(value: unknown, options: T): value is T[number]["id"] {
  return typeof value === "string" && options.some((option) => option.id === value);
}

export function parseStoryProject(value: unknown): StoryProject | null {
  if (!isRecord(value) || value.version !== STORY_VERSION || !Array.isArray(value.steps)) return null;
  if (!isChoice(value.character, STORY_CHARACTERS) || !isChoice(value.backdrop, STORY_BACKDROPS)) return null;

  const title = typeof value.title === "string" ? value.title.trim().slice(0, MAX_STORY_TITLE) : "";
  const steps = value.steps.slice(0, MAX_STORY_STEPS).flatMap((step): StoryStep[] => {
    if (!isRecord(step) || !isChoice(step.action, STORY_ACTIONS)) return [];
    const id = typeof step.id === "string" && step.id.length <= 100 ? step.id : "";
    if (!id) return [];
    if (step.action !== "say") return [{ id, action: step.action }];
    const text = typeof step.text === "string" ? step.text.trim().slice(0, MAX_SPEECH_LENGTH) : "";
    return [{ id, action: "say", text }];
  });

  return {
    version: STORY_VERSION,
    title: title || "My little story",
    character: value.character,
    backdrop: value.backdrop,
    steps,
  };
}

export function loadStoryProject(): StoryProject | null {
  try {
    const raw = window.localStorage.getItem(STORY_STORAGE_KEY);
    if (!raw) return null;
    return parseStoryProject(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveStoryProject(project: StoryProject): boolean {
  try {
    const safeProject = parseStoryProject(project);
    if (!safeProject) return false;
    window.localStorage.setItem(STORY_STORAGE_KEY, JSON.stringify(safeProject));
    return true;
  } catch {
    return false;
  }
}
