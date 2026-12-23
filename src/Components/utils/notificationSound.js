// FILE: src/Components/utils/notificationSound.js   synthesized tones (Web Audio)   no audio assets needed
const TONES = {
  info: [
    [740, 0.0, 0.12],
    [988, 0.1, 0.14],
  ],
  success: [
    [660, 0.0, 0.1],
    [880, 0.09, 0.1],
    [1175, 0.18, 0.18],
  ],
  warning: [
    [523, 0.0, 0.16],
    [523, 0.2, 0.16],
  ],
  error: [
    [330, 0.0, 0.2],
    [247, 0.18, 0.28],
  ],
  change: [
    [880, 0.0, 0.1],
    [698, 0.1, 0.1],
    [880, 0.2, 0.16],
  ],
};
let ctx;
export function playNotificationSound(type = "info", volume = 0.18) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    (TONES[type] || TONES.info).forEach(([freq, at, dur]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + at;
      o.type = type === "error" ? "triangle" : "sine";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(volume, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    });
  } catch {
    /* audio not available */
  }
}
