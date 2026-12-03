// Tiny synthesized sounds: no audio files, just the Web Audio oscillator.
// Everything is guarded, so a browser without audio still plays silently.
let context = null;

function audio() {
  if (context === null) {
    try {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      context = new AudioContext();
    } catch {
      return null;
    }
  }
  if (context.state === 'suspended') context.resume().catch(() => {});
  return context;
}

function tone(frequency, seconds, type, volume, when = 0) {
  const ctx = audio();
  if (ctx === null) return;
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, ctx.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + seconds);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(ctx.currentTime + when);
    oscillator.stop(ctx.currentTime + when + seconds);
  } catch {
    // Sound is garnish: never let it break the game.
  }
}

export const sounds = {
  /** A soft pop as each letter joins the traced word. */
  pick() {
    tone(520, 0.07, 'sine', 0.08);
  },
  /** A bright two-note chime when a word scores. */
  score(chain) {
    tone(660, 0.1, 'triangle', 0.12);
    tone(880 + chain * 60, 0.16, 'triangle', 0.12, 0.08);
  },
  /** A dull buzz when a guess is not a word. */
  wrong() {
    tone(160, 0.18, 'sawtooth', 0.05);
  },
  /** A rising arpeggio on level-up. */
  level() {
    tone(523, 0.1, 'triangle', 0.1);
    tone(659, 0.1, 'triangle', 0.1, 0.09);
    tone(784, 0.18, 'triangle', 0.1, 0.18);
  },
  /** The final whistle when time runs out. */
  over() {
    tone(392, 0.25, 'triangle', 0.1);
    tone(311, 0.4, 'triangle', 0.1, 0.22);
  },
};
