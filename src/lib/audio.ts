let ctx: AudioContext | null = null;

function context() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

export function unlockAudio() {
  const c = context();
  if (c && c.state === "suspended") void c.resume();
}

function beep(freq: number, dur: number, type: OscillatorType, gain: number, when: number) {
  const c = context();
  if (!c) return;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(amp);
  amp.connect(c.destination);
  osc.start(when);
  osc.stop(when + dur + 0.02);
}

export type Cue = "tap" | "move" | "turn" | "star" | "bump" | "win";

export function playCue(cue: Cue, muted: boolean) {
  if (muted) return;
  const c = context();
  if (!c) return;
  const t = c.currentTime;
  if (cue === "tap") beep(520, 0.08, "triangle", 0.05, t);
  if (cue === "move") beep(392, 0.1, "sine", 0.06, t);
  if (cue === "turn") beep(330, 0.09, "triangle", 0.05, t);
  if (cue === "star") {
    beep(523, 0.1, "sine", 0.06, t);
    beep(659, 0.14, "sine", 0.06, t + 0.08);
  }
  if (cue === "bump") beep(180, 0.12, "square", 0.03, t);
  if (cue === "win") {
    beep(523, 0.12, "sine", 0.06, t);
    beep(659, 0.12, "sine", 0.06, t + 0.12);
    beep(784, 0.18, "sine", 0.07, t + 0.24);
  }
}
