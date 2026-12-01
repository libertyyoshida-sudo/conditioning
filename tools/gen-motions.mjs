// Generates demo animations for exercises without a reference video.
// A simple 2D stick-figure rig is posed with keyframes and sampled at 10 fps
// into the same format as the video-extracted clips (MediaPipe landmark ids).
//
//   node tools/gen-motions.mjs   -> writes data/motions.json (video clips + generated)
//
// Angle convention (degrees): 0 = segment points down, 90 = points forward
// (side view: +x / front view: outward), 180 = up. Torso `t` is lean from vertical.
import fs from 'node:fs';

const FPS = 10;
const L = { torso: 0.3, head: 0.11, ua: 0.15, fa: 0.14, th: 0.22, sh: 0.22, foot: 0.07 };
const KEEP = [0, 7, 8, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32];
const rad = (d) => (d * Math.PI) / 180;
const dir = (a) => ({ x: Math.sin(rad(a)), y: Math.cos(rad(a)) });
const add = (p, v, k) => ({ x: p.x + v.x * k, y: p.y + v.y * k });

const BASE = {
  t: 0, n: 0, rot: 0, sh: 0, sx: 0, hx: 0, lls: 1, rls: 1, // lls/rls: shin foreshortening
  la1: 6, la2: 8, ra1: 6, ra2: 8, ll1: 0, ll2: 0, rl1: 0, rl2: 0, lf: 90, rf: 90,
};

/** Pose -> landmark points (y down). view: 's' side (facing +x) or 'f' front. */
function rig(p, view) {
  const P = {};
  const hip = { x: p.hx, y: 0 };
  const u = dir(180 - p.t); // hip -> shoulder
  const perp = { x: -u.y, y: u.x }; // toward image right (person's left in front view)
  const front = view === 'f';
  const sw = front ? 0.1 * Math.cos(rad(p.rot)) : 0.03;
  const hw = front ? 0.07 : 0.03;
  let sc = add(hip, u, L.torso);
  sc = add(sc, u, p.sh * 0.035); // shrug
  sc = { x: sc.x + p.sx * 0.03, y: sc.y };
  P[11] = add(sc, perp, sw);
  P[12] = add(sc, perp, -sw);
  if (!front) [P[11], P[12]] = [add(sc, perp, -sw), add(sc, perp, sw)];
  P[23] = { x: hip.x + (front ? hw : -0.0), y: hip.y };
  P[24] = { x: hip.x - (front ? hw : -0.0), y: hip.y };
  if (!front) { P[23] = { x: hip.x - hw, y: hip.y }; P[24] = { x: hip.x + hw, y: hip.y }; }
  // Head
  const ha = 180 - p.t - p.n;
  const hc = add(sc, dir(ha), L.head);
  if (front) {
    const hp = dir(ha - 90);
    P[7] = add(hc, hp, 0.035 * Math.cos(rad(p.rot)));
    P[8] = add(hc, hp, -0.035 * Math.cos(rad(p.rot)));
    P[0] = add(add(hc, hp, 0.03 * Math.sin(rad(p.rot))), dir(ha), -0.012);
  } else {
    const fwd = dir(ha - 90);
    P[7] = add(hc, fwd, -0.006);
    P[8] = add(hc, fwd, -0.004);
    P[0] = add(add(hc, fwd, 0.045), dir(ha), -0.01);
  }
  // Limbs. Front view: right side angles are mirrored (outward = -x).
  const d = (a, side) => (front && side === 'R' ? { x: -Math.sin(rad(a)), y: Math.cos(rad(a)) } : dir(a));
  for (const [side, s, e, w, hp, k, an, he, to] of [['L', 11, 13, 15, 23, 25, 27, 29, 31], ['R', 12, 14, 16, 24, 26, 28, 30, 32]]) {
    const c = side === 'L' ? 'l' : 'r';
    P[e] = add(P[s], d(p[`${c}a1`], side), L.ua);
    P[w] = add(P[e], d(p[`${c}a2`], side), L.fa);
    P[k] = add(P[hp], d(p[`${c}l1`], side), L.th);
    P[an] = add(P[k], d(p[`${c}l2`], side), L.sh * p[`${c}ls`]);
    const fd = d(p[`${c}f`], side);
    P[to] = add(P[an], fd, L.foot);
    P[he] = add(P[an], fd, -0.02);
  }
  return P;
}

const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

/**
 * clip: { view, props, kf: [[pose, seconds], ...] }
 * Each keyframe's seconds = time to move into it from the previous one (loops).
 * A pose with `hold` stays still for that many extra seconds.
 */
function build(clip) {
  const kfs = clip.kf.map(([pose, sec]) => [{ ...BASE, ...clip.base, ...pose }, sec]);
  const frames = [];
  for (let i = 0; i < kfs.length; i++) {
    const [to, sec] = kfs[i];
    const from = kfs[(i - 1 + kfs.length) % kfs.length][0];
    const n = Math.max(1, Math.round(sec * FPS));
    for (let f = 1; f <= n; f++) {
      const k = ease(f / n);
      const p = {};
      for (const key of Object.keys(BASE)) p[key] = from[key] + (to[key] - from[key]) * k;
      frames.push(rig(p, clip.view));
    }
    for (let f = 0; f < Math.round((to.hold || 0) * FPS); f++) frames.push(rig(to, clip.view));
  }
  // Ground: lowest point of each frame stands on y = 0 (feet, or body when lying)
  const ground = clip.ground ?? 'auto';
  for (const P of frames) {
    const maxY = Math.max(...Object.values(P).map((q) => q.y));
    const off = ground === 'auto' ? -maxY : 0;
    for (const q of Object.values(P)) q.y += off;
  }
  // Normalize to bbox (same as video clips)
  const all = frames.flatMap((P) => Object.values(P));
  let x0 = Math.min(...all.map((q) => q.x)), x1 = Math.max(...all.map((q) => q.x));
  let y0 = Math.min(...all.map((q) => q.y)), y1 = Math.max(...all.map((q) => q.y));
  const pad = 0.12 * Math.max(x1 - x0, y1 - y0);
  x0 -= pad; x1 += pad; y0 -= pad * 1.4; y1 += pad * 0.6;
  // keep a sensible aspect for very wide/tall clips
  const bw = x1 - x0, bh = y1 - y0;
  return {
    fps: FPS,
    aspect: Math.round((bw / bh) * 1000) / 1000,
    pts: KEEP,
    props: clip.props || [],
    ground: Math.round(((0 - y0) / bh) * 1000),
    frames: frames.map((P) => KEEP.flatMap((i) => [Math.round(((P[i].x - x0) / bw) * 1000), Math.round(((P[i].y - y0) / bh) * 1000)])),
  };
}

// ---------- Base poses ----------
const sitS = { ll1: 90, rl1: 90, ll2: 0, rl2: 0 }; // on a chair, side view
const supineS = { t: 90, la1: 270, la2: 270, ra1: 270, ra2: 270, lf: 200, rf: 200 }; // lying on back, head to +x
const kneesUp = { ll1: 210, ll2: 8, rl1: 210, rl2: 8, lf: 100, rf: 100 };
const quadS = { t: 90, la1: 0, la2: 0, ra1: 0, ra2: 0, ll1: 0, ll2: -90, rl1: 0, rl2: -90, lf: -90, rf: -90 };
const walkA = { ll1: 25, ll2: 5, rl1: -20, rl2: -45, la1: -25, la2: -10, ra1: 25, ra2: 45, lf: 100, rf: 60 };
const walkB = { ll1: -20, ll2: -45, rl1: 25, rl2: 5, la1: 25, la2: 45, ra1: -25, ra2: -10, lf: 60, rf: 100 };
const mirrorLR = (p) => {
  const o = { ...p };
  for (const [a, b] of [['la1', 'ra1'], ['la2', 'ra2'], ['ll1', 'rl1'], ['ll2', 'rl2'], ['lf', 'rf']]) {
    if (a in p || b in p) [o[a], o[b]] = [p[b] ?? BASE[b], p[a] ?? BASE[a]];
  }
  if ('t' in p) o.t = -p.t;
  if ('n' in p) o.n = -p.n;
  if ('rot' in p) o.rot = -p.rot;
  return o;
};

// ---------- Clips ----------
const C = {
  breath: { view: 's', base: { ...supineS, ...kneesUp, ll1: 180, ll2: 270, rl1: 180, rl2: 270, la1: 250, la2: 265, ra1: 250, ra2: 265 },
    kf: [[{ t: 90 }, 0.5], [{ t: 85, la1: 243, ra1: 243, hold: 0.6 }, 4], [{ t: 90 }, 6]] },
  chinTuck: { view: 's', props: ['chair'], base: sitS,
    kf: [[{ n: 18, sx: 0.4 }, 1], [{ n: -6, sx: -0.3, hold: 3 }, 1.2], [{ n: 18, sx: 0.4 }, 1.2]] },
  wallAngel: { view: 'f',
    kf: [[{ la1: 75, la2: 165, ra1: 75, ra2: 165, hold: 0.4 }, 1], [{ la1: 150, la2: 155, ra1: 150, ra2: 155, hold: 0.4 }, 2], [{ la1: 75, la2: 165, ra1: 75, ra2: 165 }, 2]] },
  openBook: { view: 's', base: { t: 90, ll1: 0, ll2: -90, rl1: 0, rl2: -90, lf: -90, rf: -90, la1: 0, la2: 0, ra1: 0, ra2: 0 },
    kf: [[{ ra1: 0, ra2: 0, n: 0, hold: 0.5 }, 1], [{ ra1: 170, ra2: 170, n: -60, hold: 1.5 }, 2.5], [{ ra1: 0, ra2: 0, n: 0 }, 2]] },
  catCow: { view: 's', base: quadS,
    kf: [[{ t: 96, n: 45, sh: 1, hold: 1 }, 2], [{ t: 84, n: -40, sh: -0.5, hold: 1 }, 2]] },
  hipFlexor: { view: 's', base: { ll1: 90, ll2: 0, rl1: -20, rl2: -90, rf: -90, la1: -15, la2: 40, ra1: -15, ra2: 40 },
    kf: [[{ hx: 0, ll1: 90, rl1: -15, t: 0 }, 1], [{ hx: 0.06, ll1: 70, ll2: -15, rl1: -40, t: -4, hold: 3 }, 2], [{ hx: 0, ll1: 90, ll2: 0, rl1: -15, t: 0 }, 1.5]] },
  glutebridge: { view: 's', base: { ...supineS, ...kneesUp },
    kf: [[{ t: 90, hold: 0.5 }, 1], [{ t: 118, ll1: 245, ll2: -5, rl1: 245, rl2: -5, la1: 255, ra1: 255, hold: 2 }, 1.5], [{ t: 90, ...kneesUp, la1: 270, ra1: 270 }, 2]] },
  deadBug: { view: 's', base: { ...supineS, la1: 180, la2: 180, ra1: 180, ra2: 180, ll1: 180, ll2: 270, rl1: 180, rl2: 270, lf: 270, rf: 270 },
    kf: [[{ hold: 0.4 }, 1], [{ la1: 110, la2: 110, rl1: 255, rl2: 255, hold: 0.6 }, 1.8], [{ la1: 180, la2: 180, rl1: 180, rl2: 270 }, 1.5],
      [{ ra1: 110, ra2: 110, ll1: 255, ll2: 255, hold: 0.6 }, 1.8], [{ ra1: 180, ra2: 180, ll1: 180, ll2: 270 }, 1.5]] },
  clamshell: { view: 's', base: { t: 90, ll1: -60, ll2: -95, rl1: -60, rl2: -95, lf: -90, rf: -90, la1: 90, la2: 150, ra1: 30, ra2: 70 },
    kf: [[{ rl1: -60, rl2: -95, hold: 0.3 }, 1], [{ rl1: -135, rl2: -50, hold: 1 }, 1.2], [{ rl1: -60, rl2: -95 }, 1.2]] },
  calfRaise: { view: 's',
    kf: [[{ lf: 90, rf: 90, hold: 0.4 }, 1], [{ lf: 40, rf: 40, hold: 2 }, 1], [{ lf: 90, rf: 90 }, 1.4]] },
  scapSqueeze: { view: 's', props: ['chair'], base: { ...sitS, la1: 0, la2: 90, ra1: 0, ra2: 90 },
    kf: [[{ hold: 0.5 }, 1], [{ la1: -28, ra1: -28, t: -4, n: -3, hold: 5 }, 1.2], [{ la1: 0, ra1: 0, t: 0, n: 0 }, 1.2]] },
  wristEye: { view: 's',
    kf: [[{ la1: 90, la2: 90, ra1: 60, ra2: 110, hold: 0.4 }, 1.2], [{ la1: 90, la2: 92, ra1: 55, ra2: 118, n: 5, hold: 3 }, 1], [{ la1: 90, la2: 90, ra1: 60, ra2: 110, n: -10, hold: 2 }, 1], [{ la1: 6, la2: 8, ra1: 6, ra2: 8, n: -12, hold: 2 }, 1.5]] },
  singleLegBalance: { view: 's', base: { la1: 40, la2: 40, ra1: 40, ra2: 40 },
    kf: [[{ rl1: 0, rl2: 0, hold: 0.4 }, 1], [{ rl1: 85, rl2: 0, ll1: 3, ll2: -6, t: -2, hold: 1.5 }, 1], [{ rl1: 85, ll1: 3, ll2: -6, t: 3, la1: 55, hold: 1 }, 1], [{ rl1: 0, rl2: 0, ll1: 0, ll2: 0, t: 0 }, 1]] },
  ytw: { view: 'f',
    kf: [[{ la1: 150, la2: 150, ra1: 150, ra2: 150, hold: 1.5 }, 1.2], [{ la1: 90, la2: 90, ra1: 90, ra2: 90, hold: 1.5 }, 1.2], [{ la1: 70, la2: 160, ra1: 70, ra2: 160, hold: 1.5 }, 1.2], [{}, 1.2]] },
  squat: { view: 's',
    kf: [[{ hold: 0.4 }, 1], [{ t: 38, ll1: 85, ll2: -28, rl1: 85, rl2: -28, la1: 85, la2: 85, ra1: 85, ra2: 85, n: -20, hold: 0.6 }, 1.6], [{}, 1.4]] },
  doorPec: { view: 's', base: { ra1: -90, ra2: 180, la1: 6, la2: 8 },
    kf: [[{ hx: 0, ll1: 0, rl1: 0, hold: 0.5 }, 1], [{ hx: 0.06, ll1: 25, ll2: 0, rl1: -8, ra1: -105, t: 3, hold: 3 }, 1.5], [{ hx: 0, ll1: 0, rl1: 0, ra1: -90, t: 0 }, 1.5]] },
  chairThoracic: { view: 's', props: ['chair'], base: { ...sitS, la1: 150, la2: -80, ra1: 150, ra2: -80 },
    kf: [[{ hold: 0.6 }, 1], [{ t: -22, n: -12, la1: 165, ra1: 165, hold: 2.5 }, 1.8], [{ t: 0, n: 0, la1: 150, ra1: 150 }, 1.5]] },
  backClasp: { view: 's', base: { la1: -20, la2: -10, ra1: -20, ra2: -10 },
    kf: [[{ hold: 0.4 }, 1], [{ la1: -50, la2: -45, ra1: -50, ra2: -45, t: -6, n: -8, hold: 3 }, 1.5], [{}, 1.5]] },
  crossBody: { view: 'f',
    kf: [[{ ra1: -80, ra2: -85, la1: -30, la2: -120, hold: 2.5 }, 1.2], [{}, 1], [{ la1: -80, la2: -85, ra1: -30, ra2: -120, hold: 2.5 }, 1.2], [{}, 1]] },
  towelShoulder: { view: 's', props: ['towel'],
    kf: [[{ la1: 20, la2: 20, ra1: 20, ra2: 20 }, 1], [{ la1: 100, la2: 100, ra1: 100, ra2: 100 }, 1.2], [{ la1: 180, la2: 180, ra1: 180, ra2: 180 }, 1.2],
      [{ la1: 235, la2: 235, ra1: 235, ra2: 235, t: -3, hold: 0.4 }, 1.2], [{ la1: 180, la2: 180, ra1: 180, ra2: 180, t: 0 }, 1.2], [{ la1: 20, la2: 20, ra1: 20, ra2: 20 }, 1.5]] },
  shoulderRoll: { view: 's',
    kf: [[{ sh: 1.2, hold: 0.4 }, 1], [{ sh: -0.3 }, 0.4], [{ sh: 1.2, hold: 0.4 }, 1], [{ sh: -0.3 }, 0.4],
      [{ sh: 0.6, sx: 0.6 }, 0.5], [{ sh: 1.2, sx: 0 }, 0.5], [{ sh: 0.6, sx: -0.8 }, 0.5], [{ sh: -0.2, sx: 0 }, 0.5],
      [{ sh: 0.6, sx: 0.6 }, 0.5], [{ sh: 1.2, sx: 0 }, 0.5], [{ sh: 0.6, sx: -0.8 }, 0.5], [{ sh: 0, sx: 0 }, 0.5]] },
  neckSide: { view: 'f', props: ['chair'], base: { ll1: -5, rl1: 5, ll2: 0, rl2: 0 },
    kf: [[{ n: -28, la1: 155, la2: 250, ra1: 10, ra2: 5, hold: 2.5 }, 1.5], [{}, 1.2], [{ n: 28, ra1: 155, ra2: 250, la1: 10, la2: 5, hold: 2.5 }, 1.5], [{}, 1.2]] },
  figure4: { view: 's', props: ['chair'], base: { ...sitS, rl1: 86, rl2: -90, rls: 0.3, rf: 20, la1: 20, la2: 60, ra1: 30, ra2: 70 },
    kf: [[{ t: 0, hold: 0.6 }, 1], [{ t: 32, n: -10, la1: 40, ra1: 50, hold: 2.5 }, 1.6], [{ t: 0, n: 0, la1: 20, ra1: 30 }, 1.4]] },
  standBackExt: { view: 's', base: { la1: -25, la2: 35, ra1: -25, ra2: 35 },
    kf: [[{ hold: 0.4 }, 1], [{ t: -22, n: -12, hx: 0.04, ll1: 8, rl1: 8, hold: 1 }, 1.2], [{}, 1.2]] },
  trainCore: { view: 'f', props: ['strap'], base: { ra1: 170, ra2: 178, ll1: 7, rl1: 7 },
    kf: [[{ t: 0, hold: 0.5 }, 1], [{ t: 4, la1: 12 }, 1.5], [{ t: -4, la1: 4 }, 2], [{ t: 0 }, 1.5]] },
  trainCalf: { view: 's', props: ['strap'], base: { ra1: 172, ra2: 178 },
    kf: [[{ lf: 90, rf: 90, hold: 0.3 }, 1], [{ lf: 40, rf: 40, hold: 2 }, 1], [{ lf: 90, rf: 90 }, 1.4]] },
  trainPosture: { view: 's', base: { la1: 15, la2: 120, ra1: 15, ra2: 120 },
    kf: [[{ n: 35, sx: 0.6, t: 4, hold: 1.5 }, 1], [{ n: -4, sx: -0.2, t: 0, la1: 50, la2: 160, ra1: 50, ra2: 160, hold: 3 }, 1.6], [{ n: 35, sx: 0.6, t: 4, la1: 15, la2: 120, ra1: 15, ra2: 120 }, 1.4]] },
  walkPosture: { view: 's', base: { t: -1 },
    kf: [[{ ...walkA, la1: -40, ra1: 20 }, 0.6], [{ ll1: 0, rl1: 0, ll2: 0, rl2: -10, la1: 0, ra1: 0, la2: 10, ra2: 10 }, 0.3], [{ ...walkB, la1: 20, ra1: -40 }, 0.3], [{ ll1: 0, rl1: 0, ll2: -10, rl2: 0, la1: 0, ra1: 0, la2: 10, ra2: 10 }, 0.3], [{ ...walkA, la1: -40, ra1: 20 }, 0.3]] },
  walkInterval: { view: 's', base: { t: 6 },
    kf: [[{ ...walkA, ll1: 32, rl1: -28, la1: -40, la2: -90 + 180, ra1: 40, ra2: 120 }, 0.4], [{ ...walkB, ll1: -28, rl1: 32, la1: 40, la2: 120, ra1: -40, ra2: 90 }, 0.4]] },
  walkBreath: { view: 's',
    kf: [[walkA, 0.6], [{ ll1: 0, rl1: 0, ll2: 0, rl2: -10, la1: 0, ra1: 0 }, 0.4], [{ ...walkB, n: -3 }, 0.4], [{ ll1: 0, rl1: 0, ll2: -10, rl2: 0, la1: 0, ra1: 0 }, 0.4], [walkA, 0.4]] },
};

// Face clips: sequence of expressions (rendered by the face renderer)
const FACE = {
  faceAiueo: { type: 'face', seq: [['a', 1.2], ['i', 1.2], ['u', 1.2], ['e', 1.2], ['o', 1.2], ['rest', 0.8]], label: true },
  smileHold: { type: 'face', seq: [['rest', 1], ['smile', 3], ['rest', 0.8], ['smile', 3]] },
  cheekPuff: { type: 'face', seq: [['rest', 0.6], ['puff', 2], ['suck', 2], ['tongueL', 0.6], ['tongueU', 0.6], ['tongueR', 0.6], ['tongueD', 0.6]] },
  laughBreath: { type: 'face', seq: [['ha', 0.35], ['rest', 0.25], ['ha', 0.35], ['rest', 0.25], ['ha', 0.35], ['rest', 0.25], ['laugh', 2.2], ['rest', 0.8]], arms: true },
};

const out = JSON.parse(fs.readFileSync(new URL('../data/motions-video.json', import.meta.url)));
for (const [id, clip] of Object.entries(C)) out[id] = build(clip);
for (const [id, f] of Object.entries(FACE)) out[id] = { ...f, fps: FPS };
fs.writeFileSync(new URL('../data/motions.json', import.meta.url), JSON.stringify(out));
console.log(Object.keys(out).length, 'clips', Math.round(JSON.stringify(out).length / 1024), 'KB');
