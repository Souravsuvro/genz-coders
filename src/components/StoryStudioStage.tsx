import {
  STORY_BACKDROPS,
  STORY_CHARACTERS,
  STORY_ACTIONS,
  type StoryActionId,
  type StoryBackdropId,
  type StoryCharacterId,
} from "@/lib/story-studio";

export function StoryStudioStage({
  character,
  backdrop,
  action,
  position,
  speech,
  activeStep,
}: {
  character: StoryCharacterId;
  backdrop: StoryBackdropId;
  action: StoryActionId | null;
  position: number;
  speech: string;
  activeStep: number;
}) {
  const selectedCharacter = STORY_CHARACTERS.find((item) => item.id === character) ?? STORY_CHARACTERS[0];
  const selectedBackdrop = STORY_BACKDROPS.find((item) => item.id === backdrop) ?? STORY_BACKDROPS[0];
  const selectedAction = STORY_ACTIONS.find((item) => item.id === action);
  const positionClass = Math.min(4, Math.max(0, position));

  return (
    <div className="story-stage-wrap">
      <div className="story-stage-heading">
        <div>
          <p className="kicker">Your story stage</p>
          <h2>{selectedBackdrop.label}</h2>
        </div>
        <span className="story-stage-step">{activeStep >= 0 ? `Step ${activeStep + 1}` : "Ready"}</span>
      </div>
      <div className={`story-stage story-stage--${backdrop}`}>
        <div className="story-sky-detail" aria-hidden="true">{selectedBackdrop.emoji}</div>
        {speech && <div className="story-speech" aria-live="polite">{speech}</div>}
        <div
          key={`${activeStep}-${action ?? "ready"}`}
          className={`story-actor story-actor--${positionClass}${action ? ` story-actor--${action}` : ""}`}
          role="img"
          aria-label={`${selectedCharacter.label}${selectedAction ? ` performing ${selectedAction.label}` : " ready on the stage"}`}
        >
          {selectedCharacter.emoji}
        </div>
        <p className="story-stage-caption">{selectedAction ? `Now: ${selectedAction.label}` : "Make a story, one block at a time."}</p>
      </div>
      <p className="story-stage-note">Your story is saved only in this browser when you choose Save story.</p>
    </div>
  );
}
