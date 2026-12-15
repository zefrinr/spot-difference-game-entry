// Tiny WebAudio synth: every sound in Twin Lanterns is generated, no files.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function soundFound(combo) {
  const base = 523 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.26, 'triangle', 0.18);
  tone(base * 2, 0.14, 0.3, 'sine', 0.12);
}

export function soundWrong() {
  tone(196, 0, 0.2, 'square', 0.07);
  tone(155, 0.09, 0.26, 'square', 0.07);
}

export function soundHint() {
  tone(880, 0, 0.18, 'sine', 0.12);
  tone(1174, 0.1, 0.24, 'sine', 0.12);
}

export function soundClick() { tone(660, 0, 0.08, 'triangle', 0.08); }

export function soundWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.18));
}

export function soundLose() {
  [392, 349, 311, 261].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.14));
}
