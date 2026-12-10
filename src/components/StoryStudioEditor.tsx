"use client";

import { useEffect, useRef, useState } from "react";
import { StoryStudioProjectBar, StoryStudioSceneControls } from "@/components/StoryStudioControls";
import { StoryStudioIntro, StoryStudioLearning } from "@/components/StoryStudioDecor";
import { StoryStudioProgram } from "@/components/StoryStudioProgram";
import { StoryStudioPreview } from "@/components/StoryStudioPreview";
import {
  createEmptyStory,
  createStoryStep,
  loadStoryProject,
  MAX_STORY_STEPS,
  MAX_SPEECH_LENGTH,
  saveStoryProject,
  type StoryBackdropId,
  type StoryCharacterId,
  type StoryActionId,
  type StoryProject,
  type StoryStep,
} from "@/lib/story-studio";

const STEP_DELAY = 560;

export function StoryStudioEditor() {
  const [project, setProject] = useState<StoryProject>(createEmptyStory);
  const [loaded, setLoaded] = useState(false);
  const [hasSavedStory, setHasSavedStory] = useState(false);
  const [running, setRunning] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [activeAction, setActiveAction] = useState<StoryActionId | null>(null);
  const [position, setPosition] = useState(0);
  const [speech, setSpeech] = useState("");
  const [message, setMessage] = useState("Choose a character and start building.");
  const [saveMessage, setSaveMessage] = useState("Checking for a saved story…");
  const runId = useRef(0);

  useEffect(() => {
    const saved = loadStoryProject();
    if (saved) {
      setProject(saved);
      setHasSavedStory(true);
      setSaveMessage("Saved story found on this device");
    }
    setLoaded(true);
  }, []);

  function stopPlayback() {
    runId.current += 1;
    setRunning(false);
    setActiveIndex(-1);
    setActiveAction(null);
  }

  function updateProject(next: StoryProject) {
    stopPlayback();
    setProject(next);
    setSpeech("");
    setSaveMessage(hasSavedStory ? "Unsaved changes" : "Not saved yet");
  }

  function addAction(action: StoryActionId) {
    if (project.steps.length >= MAX_STORY_STEPS) {
      setMessage("Eight blocks is a great first story. Remove one to make room for another!");
      return;
    }
    updateProject({ ...project, steps: [...project.steps, createStoryStep(action)] });
    setMessage(`${action[0].toUpperCase()}${action.slice(1)} block added. What comes next?`);
  }

  function moveStep(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= project.steps.length) return;
    const steps = [...project.steps];
    [steps[index], steps[nextIndex]] = [steps[nextIndex], steps[index]];
    updateProject({ ...project, steps });
    setMessage("Block moved. Your character will follow the new order.");
  }

  function changeSpeech(id: string, text: string) {
    const steps = project.steps.map((step) => step.id === id
      ? { ...step, text: text.slice(0, MAX_SPEECH_LENGTH) }
      : step);
    updateProject({ ...project, steps });
  }

  function saveStory() {
    if (!loaded) return;
    const success = saveStoryProject(project);
    setHasSavedStory(success || hasSavedStory);
    setSaveMessage(success ? "Story saved on this device" : "Could not save. Check this browser's storage settings.");
  }

  function changeTitle(title: string) {
    updateProject({ ...project, title });
  }

  function loadStory() {
    const saved = loadStoryProject();
    if (!saved) {
      setHasSavedStory(false);
      setSaveMessage("No saved story found on this device");
      return;
    }
    stopPlayback();
    setProject(saved);
    setSpeech("");
    setHasSavedStory(true);
    setSaveMessage("Loaded your saved story");
    setMessage("Your story is back. Change a block and run it again!");
  }

  async function runStory() {
    if (!loaded || running || !project.steps.length) return;
    const currentRun = ++runId.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRunning(true);
    setActiveIndex(-1);
    setPosition(0);
    setSpeech("");
    setMessage("Watch your instructions run from top to bottom.");

    for (let index = 0; index < project.steps.length; index += 1) {
      if (currentRun !== runId.current) return;
      const step = project.steps[index];
      setActiveIndex(index);
      setActiveAction(step.action);
      if (step.action === "walk") setPosition((current) => current >= 4 ? 0 : current + 1);
      if (step.action === "say") setSpeech(step.text ?? "");
      await new Promise((resolve) => window.setTimeout(resolve, prefersReducedMotion ? 100 : STEP_DELAY));
    }

    if (currentRun !== runId.current) return;
    setActiveIndex(-1);
    setActiveAction(null);
    setRunning(false);
    setMessage("Story complete! Change a block and see how the scene changes.");
  }

  function restartStory() {
    stopPlayback();
    setPosition(0);
    setSpeech("");
    setMessage("Stage reset. Press Run my story when you are ready.");
  }

  function changeCharacter(character: StoryCharacterId) {
    updateProject({ ...project, character });
  }

  function changeBackdrop(backdrop: StoryBackdropId) {
    updateProject({ ...project, backdrop });
  }

  return (
    <div className="story-studio">
      <StoryStudioIntro />

      <StoryStudioProjectBar
        project={project}
        loaded={loaded}
        running={running}
        hasSavedStory={hasSavedStory}
        saveMessage={saveMessage}
        onTitleChange={changeTitle}
        onSave={saveStory}
        onLoad={loadStory}
      />

      <div className="story-studio-layout">
        <StoryStudioPreview
          project={project}
          activeAction={activeAction}
          activeIndex={activeIndex}
          position={position}
          speech={speech}
          running={running}
          loaded={loaded}
          message={message}
          onRun={() => void runStory()}
          onReset={restartStory}
        />

        <div className="story-editor-tools">
          <StoryStudioSceneControls
            project={project}
            loaded={loaded}
            running={running}
            onCharacterChange={changeCharacter}
            onBackdropChange={changeBackdrop}
          />

          <StoryStudioProgram
            steps={project.steps}
            activeIndex={activeIndex}
            running={running || !loaded}
            onAdd={addAction}
            onMove={moveStep}
            onRemove={(index) => updateProject({ ...project, steps: project.steps.filter((_, stepIndex) => stepIndex !== index) })}
            onSay={changeSpeech}
          />
        </div>
      </div>

      <StoryStudioLearning />
    </div>
  );
}
