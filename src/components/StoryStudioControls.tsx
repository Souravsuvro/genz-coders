import {
  MAX_STORY_TITLE,
  STORY_BACKDROPS,
  STORY_CHARACTERS,
  type StoryProject,
  type StoryCharacterId,
  type StoryBackdropId,
} from "@/lib/story-studio";

export function StoryStudioProjectBar({
  project,
  loaded,
  running,
  hasSavedStory,
  saveMessage,
  onTitleChange,
  onSave,
  onLoad,
}: {
  project: StoryProject;
  loaded: boolean;
  running: boolean;
  hasSavedStory: boolean;
  saveMessage: string;
  onTitleChange: (title: string) => void;
  onSave: () => void;
  onLoad: () => void;
}) {
  return (
    <div className="story-project-bar card-panel">
      <label className="story-title-field">
        <span className="kicker">Story name</span>
        <input
          value={project.title}
          maxLength={MAX_STORY_TITLE}
          onChange={(event) => onTitleChange(event.target.value.slice(0, MAX_STORY_TITLE))}
          disabled={!loaded || running}
        />
      </label>
      <div className="story-save-actions">
        <button type="button" className="btn btn-teal" onClick={onSave} disabled={!loaded || running}>Save story</button>
        <button type="button" className="btn btn-quiet" onClick={onLoad} disabled={!loaded || running || !hasSavedStory}>Load saved</button>
        <p role="status" aria-live="polite">{saveMessage}</p>
      </div>
    </div>
  );
}

export function StoryStudioSceneControls({
  project,
  loaded,
  running,
  onCharacterChange,
  onBackdropChange,
}: {
  project: StoryProject;
  loaded: boolean;
  running: boolean;
  onCharacterChange: (character: StoryCharacterId) => void;
  onBackdropChange: (backdrop: StoryBackdropId) => void;
}) {
  const selectedCharacter = STORY_CHARACTERS.find((item) => item.id === project.character) ?? STORY_CHARACTERS[0];

  return (
    <>
      <section className="card-panel story-tools-panel">
        <div className="panel-head"><div><p className="kicker">Meet the main character</p><h2>Choose a pal</h2></div></div>
        <div className="story-choice-row" role="group" aria-label="Choose a story character">
          {STORY_CHARACTERS.map((character) => (
            <button key={character.id} type="button" className={project.character === character.id ? "story-character-choice is-on" : "story-character-choice"} aria-pressed={project.character === character.id} onClick={() => onCharacterChange(character.id)} disabled={!loaded || running}>
              <span aria-hidden="true">{character.emoji}</span><span>{character.label}</span>
            </button>
          ))}
        </div>
        <p className="story-helper">Today&apos;s star: {selectedCharacter.label}</p>
      </section>

      <section className="card-panel story-tools-panel">
        <div className="panel-head"><div><p className="kicker">Set the scene</p><h2>Choose a backdrop</h2></div></div>
        <div className="story-choice-row" role="group" aria-label="Choose a story backdrop">
          {STORY_BACKDROPS.map((backdrop) => (
            <button key={backdrop.id} type="button" className={project.backdrop === backdrop.id ? "story-backdrop-choice is-on" : "story-backdrop-choice"} aria-pressed={project.backdrop === backdrop.id} onClick={() => onBackdropChange(backdrop.id)} disabled={!loaded || running}>
              <span aria-hidden="true">{backdrop.emoji}</span><span>{backdrop.label}</span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
