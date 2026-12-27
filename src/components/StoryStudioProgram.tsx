 import {
  MAX_STORY_STEPS,
  MAX_SPEECH_LENGTH,
  STORY_ACTIONS,
  type StoryActionId,
  type StoryStep,
} from "@/lib/story-studio";

export function StoryStudioProgram({
  steps,
  activeIndex,
  running,
  onAdd,
  onMove,
  onRemove,
  onSay,
}: {
  steps: StoryStep[];
  activeIndex: number;
  running: boolean;
  onAdd: (action: StoryActionId) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (index: number) => void;
  onSay: (id: string, text: string) => void;
}) {
  return (
    <section className="card-panel story-tools-panel">
      <div className="panel-head">
        <div><p className="kicker">Build your code</p><h2>Add story blocks</h2></div>
        <span className="story-block-count">{steps.length}/{MAX_STORY_STEPS}</span>
      </div>
      <div className="story-palette" role="group" aria-label="Add a story block">
        {STORY_ACTIONS.map((action) => (
          <button
            key={action.id}
            type="button"
            className={`story-action story-action--${action.color}`}
            onClick={() => onAdd(action.id)}
            disabled={running || steps.length >= MAX_STORY_STEPS}
            title={action.hint}
          >
            <span aria-hidden="true">{action.icon}</span> {action.label}
          </button>
        ))}
      </div>
      <ol className="story-program" aria-label="Your story code">
        {steps.map((step, index) => {
          const action = STORY_ACTIONS.find((option) => option.id === step.action)!;
          return (
            <li className={`story-program-step story-action--${action.color}${activeIndex === index ? " is-running" : ""}`} key={step.id}>
              <span className="story-step-number">{index + 1}</span>
              <div className="story-step-content">
                <strong>{action.icon} {action.label}</strong>
                {step.action === "say" && (
                  <label className="story-say-label">
                    <span className="sr-only">Words for step {index + 1}</span>
                    <input
                      type="text"
                      value={step.text ?? ""}
                      onChange={(event) => onSay(step.id, event.target.value.slice(0, MAX_SPEECH_LENGTH))}
                      maxLength={MAX_SPEECH_LENGTH}
                      disabled={running}
                      aria-label={`Words for step ${index + 1}`}
                    />
                  </label>
                )}
              </div>
              <div className="story-step-controls">
                <button type="button" onClick={() => onMove(index, -1)} disabled={running || index === 0} aria-label={`Move ${action.label} block up`}>↑</button>
                <button type="button" onClick={() => onMove(index, 1)} disabled={running || index === steps.length - 1} aria-label={`Move ${action.label} block down`}>↓</button>
                <button type="button" onClick={() => onRemove(index)} disabled={running} aria-label={`Remove ${action.label} block`}>×</button>
              </div>
            </li>
          );
        })}
        {!steps.length && <li className="story-program-empty">Pick a block above to write the first line of your story.</li>}
      </ol>
    </section>
  );
}
