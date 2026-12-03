// Job-alert chime. PLACEHOLDER: synthesized with the Web Audio API because there is no sound file yet.
// Swap in the team's real chime when it exists.

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };
type AudioSessionNavigator = Navigator & { audioSession?: { type: string } };

const NOTES = [
  { hz: 987.77, start: 0 }, // B5
  { hz: 1318.51, start: 0.16 }, // E6
];

let context: AudioContext | null = null;

function getContext() {
  if (context) return context;
  const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

/**
 * Browsers (iOS especially) only allow audio after the user taps. Call this from a tap/click;
 * the participant taps through setup long before the first alert, so the chime is ready by then.
 */
export function unlockChime() {
  const ctx = getContext();
  if (!ctx || ctx.state === "running") return;
  // iOS 16.4+: play even when the ring/silent switch is set to silent.
  const session = (navigator as AudioSessionNavigator).audioSession;
  if (session) session.type = "playback";
  void ctx.resume();
  // iOS only starts the audio output once something plays inside the gesture: play one silent sample.
  const silence = ctx.createBufferSource();
  silence.buffer = ctx.createBuffer(1, 1, 22050);
  silence.connect(ctx.destination);
  silence.start();
}

export function playChime() {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state !== "running") void ctx.resume();
  const t0 = ctx.currentTime + 0.02;
  for (const note of NOTES) {
    const start = t0 + note.start;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.35, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
    gain.connect(ctx.destination);
    for (const [multiple, level] of [[1, 1], [2, 0.25]]) {
      const osc = ctx.createOscillator();
      const partial = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = note.hz * multiple;
      partial.gain.value = level;
      osc.connect(partial).connect(gain);
      osc.start(start);
      osc.stop(start + 1.15);
    }
  }
}
