export function StoryStudioIntro() {
  return (
    <div className="story-studio-intro">
      <div>
        <p className="pill-tag">Creative coding · Ages 6–12</p>
        <h1>Story Studio</h1>
        <p className="lede">Choose a pal, write a tiny script, and bring your own story to life.</p>
      </div>
      <p className="story-privacy">Your creation stays in this browser. Nothing is shared publicly.</p>
    </div>
  );
}

export function StoryStudioLearning() {
  return (
    <section className="story-learning card-panel">
      <div><p className="kicker">A tiny coding idea</p><h2>Order makes the story</h2></div>
      <p>Your character follows one instruction at a time. Move a block up or down, then run the story again to compare.</p>
      <p className="story-next-step">Start with <strong>Walk → Say → Jump</strong>. You have made a scene with a beginning, a line, and an action.</p>
    </section>
  );
}
