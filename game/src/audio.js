// Tiny WebAudio blips: find chime, thief fanfare, miss buzz. No assets.
let ctx = null;
function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
  o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + dur);
}
export const sfx = {
  find(combo) { tone(660 + combo * 60, 0, 0.16); tone(990 + combo * 60, 0.07, 0.2); },
  thief() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.16)); },
  miss() { tone(160, 0, 0.25, 'sawtooth', 0.07); },
  win() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.15)); },
  hint() { tone(1180, 0, 0.14, 'sine', 0.08); },
};
