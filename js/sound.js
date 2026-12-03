// Sound: generative background music per conditioning type and the celebration chime, made with the
// Web Audio API on the device (no audio files, no licensing, works offline).
const MOOD_OF = {
  calm: ['breath', 'walkBreath', 'laughBreath', 'wristEye', 'faceAiueo', 'smileHold', 'cheekPuff', 'neckSide', 'chinTuck'],
  active: ['glutebridge', 'deadBug', 'clamshell', 'calfRaise', 'squat', 'inchworm', 'lungeTwist', 'singleLegBalance', 'trainCore', 'trainCalf', 'walkInterval'],
};
export const MOODS = ['calm', 'stretch', 'active'];
/** calm = breathing / relaxing, stretch = mobility / posture, active = strength / core / balance. */
export function moodFor(id) {
  for (const [m, ids] of Object.entries(MOOD_OF)) if (ids.includes(id)) return m;
  return 'stretch';
}

let ctx = null, master = null, timer = 0, playing = null, step = 0, nextAt = 0, vol = 0.4;
function ac() {
  if (!ctx) {
    const C = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    master = ctx.createGain();
    master.gain.value = vol;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export function setVolume(v) {
  vol = Math.max(0, Math.min(1, v));
  if (master) master.gain.setTargetAtTime(vol, ctx.currentTime, 0.05);
}
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
function tone(t, midi, dur, { type = 'sine', gain = 0.2, attack = 0.02, release = 0.3, cutoff = 0, dest = null } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.value = hz(midi);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + attack);
  g.gain.setTargetAtTime(0, t + Math.max(attack, dur - release), release / 3);
  let out = o;
  if (cutoff) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff; o.connect(f); out = f; }
  out.connect(g);
  g.connect(dest || master);
  o.start(t);
  o.stop(t + dur + release);
}
function noise(t, dur, gain, hp = 6000) {
  const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = b; f.type = 'highpass'; f.frequency.value = hp; g.gain.value = gain;
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}
function kick(t, gain = 0.5) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(140, t);
  o.frequency.exponentialRampToValueAtTime(45, t + 0.18);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.3);
}

// Chord loops (MIDI root + intervals) and a pentatonic scale for melodies.
const PROG = {
  calm: [[48, [0, 7, 11, 16]], [45, [0, 7, 10, 15]], [41, [0, 7, 11, 16]], [43, [0, 7, 9, 14]]],
  stretch: [[48, [0, 4, 7, 11]], [43, [0, 4, 7, 10]], [45, [0, 3, 7, 10]], [41, [0, 4, 7, 11]]],
  active: [[45, [0, 3, 7]], [41, [0, 4, 7]], [48, [0, 4, 7]], [43, [0, 4, 7]]],
};
const PENTA = [0, 2, 4, 7, 9];
const BPM = { calm: 60, stretch: 84, active: 116 };

function schedule(mood, t, i) {
  const beat = 60 / BPM[mood];
  const bar = Math.floor(i / 8) % 4; // 8 eighth-notes per bar
  const [root, iv] = PROG[mood][bar];
  const e = i % 8;
  if (mood === 'calm') {
    if (e === 0) iv.forEach((x) => tone(t, root + 12 + x, beat * 4, { type: 'triangle', gain: 0.045, attack: 1.2, release: 1.5, cutoff: 1400 }));
    if (e % 4 === 2 && Math.random() < 0.6) tone(t, 72 + PENTA[Math.floor(Math.random() * 5)], 1.6, { gain: 0.05, attack: 0.01, release: 1.4 });
  } else if (mood === 'stretch') {
    if (e === 0) { tone(t, root, beat * 4, { type: 'sine', gain: 0.12, attack: 0.05, release: 0.6 }); kick(t, 0.25); }
    const arp = [0, 1, 2, 3, 2, 1, 2, 3];
    tone(t, root + 24 + iv[arp[e] % iv.length], beat * 0.45, { type: 'triangle', gain: 0.06, attack: 0.01, release: 0.25, cutoff: 2500 });
    if (e === 4) iv.forEach((x) => tone(t, root + 12 + x, beat * 2, { type: 'sine', gain: 0.025, attack: 0.3, release: 0.8 }));
  } else {
    if (e % 2 === 0) kick(t, 0.5);
    noise(t, 0.05, e % 2 ? 0.08 : 0.04);
    if (e === 2 || e === 6) noise(t, 0.12, 0.06, 1800);
    tone(t, root - 12 + (e % 2 ? 12 : 0), beat * 0.4, { type: 'sawtooth', gain: 0.07, attack: 0.005, release: 0.12, cutoff: 600 });
    if (e % 2 === 0) tone(t, root + 24 + iv[(e / 2) % iv.length], beat * 0.3, { type: 'square', gain: 0.03, attack: 0.005, release: 0.15, cutoff: 3000 });
  }
}

/** Start background music for a mood (calm / stretch / active). */
export function startBgm(mood = 'stretch') {
  if (!ac()) return false;
  if (playing === mood) return true;
  stopBgm();
  playing = mood;
  step = 0;
  nextAt = ctx.currentTime + 0.1;
  const eighth = 60 / BPM[mood] / 2;
  timer = setInterval(() => {
    while (nextAt < ctx.currentTime + 0.25) { schedule(mood, nextAt, step++); nextAt += eighth; }
  }, 60);
  return true;
}
export function stopBgm() {
  clearInterval(timer);
  timer = 0;
  playing = null;
  if (master && ctx) { // quick fade so already scheduled notes do not cut off harshly
    const g = master;
    g.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination);
    setTimeout(() => g.disconnect(), 800);
  }
}
export const bgmPlaying = () => playing;

/** Short celebration chime. */
export function chime() {
  if (!ac()) return;
  const t = ctx.currentTime + 0.02;
  [72, 76, 79, 84].forEach((m, i) => tone(t + i * 0.09, m, 0.5, { type: 'triangle', gain: 0.12, attack: 0.005, release: 0.4, dest: ctx.destination }));
}
/** Call inside a click handler so iOS allows audio afterwards. */
export function unlockAudio() { ac(); }

/** Hamamatsu-festival style intro: accelerating taiko hits and a short trumpet (rappa) call. */
export function festival() {
  if (!ac()) return;
  const t0 = ctx.currentTime + 0.02, out = ctx.destination;
  const taiko = (t, g) => {
    const o = ctx.createOscillator(), gg = ctx.createGain();
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.25);
    gg.gain.setValueAtTime(g, t); gg.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    o.connect(gg); gg.connect(out); o.start(t); o.stop(t + 0.45);
  };
  [0, 0.16, 0.3, 0.42, 0.5].forEach((d, i) => taiko(t0 + d, 0.55 + i * 0.08));
  // trumpet: sawtooth through a bright filter, "pa-pa-paa"
  [[72, 0.08], [72, 0.08], [79, 0.3]].reduce((t, [m, dur]) => {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 2600;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.015); g.gain.setTargetAtTime(0, t + dur, 0.05);
    o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.3);
    return t + dur + 0.04;
  }, t0 + 0.05);
}
