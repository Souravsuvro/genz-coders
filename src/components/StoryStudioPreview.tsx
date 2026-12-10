import { StoryStudioStage } from "@/components/StoryStudioStage";
import type { StoryActionId, StoryProject } from "@/lib/story-studio";

export function StoryStudioPreview({
  project,
  activeAction,
  activeIndex,
  position,
  speech,
  running,
  loaded,
  message,
  onRun,
  onReset,
}: {
  project: StoryProject;
  activeAction: StoryActionId | null;
  activeIndex: number;
  position: number;
  speech: string;
  running: boolean;
  loaded: boolean;
  message: string;
  onRun: () => void;
  onReset: () => void;
}) {
  return (
    <section className="card-panel story-preview-panel" aria-label="Story preview">
      <StoryStudioStage
        character={project.character}
        backdrop={project.backdrop}
        action={activeAction}
        position={position}
        speech={speech}
        activeStep={activeIndex}
      />
      <div className="story-playback-row">
        <button type="button" className="btn btn-gold" onClick={onRun} disabled={!loaded || !project.steps.length || running}>
          {running ? "Running your story…" : "▶ Run my story"}
        </button>
        <button type="button" className="btn btn-quiet" onClick={onReset} disabled={!loaded}>Reset stage</button>
        <span className="story-run-status" role="status" aria-live="polite">{message}</span>
      </div>
    </section>
  );
}
