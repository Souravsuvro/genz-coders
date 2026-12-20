import { describe, expect, it } from "vitest";
import {
  MAX_SPEECH_LENGTH,
  MAX_STORY_STEPS,
  MAX_STORY_TITLE,
  STORY_VERSION,
  createEmptyStory,
  parseStoryProject,
} from "@/lib/story-studio";

const valid = () => ({ ...createEmptyStory(), steps: [{ id: "a", action: "say", text: "hi" }] });

describe("parseStoryProject", () => {
  it("round-trips a valid project", () => {
    expect(parseStoryProject(valid())).toEqual(valid());
  });

  it.each([null, undefined, "x", 3, [], {}])("rejects non-project value %j", (v) => {
    expect(parseStoryProject(v)).toBeNull();
  });

  it("rejects a different version", () => {
    expect(parseStoryProject({ ...valid(), version: STORY_VERSION + 1 })).toBeNull();
  });

  it("rejects unknown characters and backdrops", () => {
    expect(parseStoryProject({ ...valid(), character: "dragon" })).toBeNull();
    expect(parseStoryProject({ ...valid(), backdrop: "moon" })).toBeNull();
  });

  it("falls back to a default title when empty and truncates long ones", () => {
    expect(parseStoryProject({ ...valid(), title: "   " })?.title).toBe("My little story");
    expect(parseStoryProject({ ...valid(), title: "t".repeat(100) })?.title).toHaveLength(MAX_STORY_TITLE);
  });

  it("limits the number of steps", () => {
    const steps = Array.from({ length: 20 }, (_, i) => ({ id: `s${i}`, action: "say", text: "x" }));
    expect(parseStoryProject({ ...valid(), steps })?.steps).toHaveLength(MAX_STORY_STEPS);
  });

  it("drops steps with an unknown action or a missing id", () => {
    const steps = [
      { id: "ok", action: "say", text: "hi" },
      { id: "bad", action: "teleport" },
      { action: "say", text: "no id" },
    ];
    expect(parseStoryProject({ ...valid(), steps })?.steps.map((s) => s.id)).toEqual(["ok"]);
  });

  it("truncates speech text", () => {
    const steps = [{ id: "a", action: "say", text: "w".repeat(500) }];
    expect(parseStoryProject({ ...valid(), steps })?.steps[0].text).toHaveLength(MAX_SPEECH_LENGTH);
  });
});
