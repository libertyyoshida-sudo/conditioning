// Demo animations: a generic character driven by motion data extracted from coach videos.
// Only joint positions are stored (data/motions.json); no video, face or background.
let motionsPromise = null;
function loadMotions() {
  motionsPromise ||= fetch(new URL('../data/motions.json', import.meta.url)).then((r) => r.json());
  return motionsPromise;
}

const C = {
  torso: '#1f3a5f', limbNear: '#3fd0b0', limbFar: '#2a9c84', head: '#ffe1c2', band: '#f08a24', eye: '#1d2433', shadow: 'rgba(31,58,95,.15)',
};

/** Returns an element that plays the motion `id` in a loop. */
export function motionPlayer(id, { width = 260 } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'motion';
  const canvas = document.createElement('canvas');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'motion-btn';
  btn.textContent = '❚❚';
  wrap.append(canvas, btn);
  let playing = true, raf = 0, clip = null, start = 0, pausedAt = 0;

  loadMotions().then((all) => {
    clip = all[id];
    if (!clip) return;
    if (clip.type === 'face') {
      clip.aspect = 1;
      clip.total = clip.seq.reduce((s, [, d]) => s + d, 0);
    }
    const dpr = window.devicePixelRatio || 1;
    const h = Math.round(Math.min(width / clip.aspect, width * 1.1, 300));
    const w = Math.round(h * clip.aspect);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    start = performance.now();
    loop();
  });

  function loop() {
    if (!wrap.isConnected && start && performance.now() - start > 1000) return; // stop when removed
    const t = playing ? performance.now() - start : pausedAt;
    if (clip.type === 'face') {
      drawFace(canvas, clip, ((t / 1000) % clip.total));
    } else {
      const pos = ((t / 1000) * clip.fps) % clip.frames.length;
      const i = Math.floor(pos), k = pos - i;
      const a = clip.frames[i], b = clip.frames[(i + 1) % clip.frames.length];
      const frame = a.map((v, j) => (v < 0 || b[j] < 0 ? v : v + (b[j] - v) * k));
      draw(canvas, clip, frame);
    }
    raf = requestAnimationFrame(loop);
  }
  btn.onclick = () => {
    if (playing) {
      pausedAt = performance.now() - start;
      playing = false;
      btn.textContent = '▶';
    } else {
      start = performance.now() - pausedAt;
      playing = true;
      btn.textContent = '❚❚';
    }
  };
  wrap.stop = () => cancelAnimationFrame(raf);
  return wrap;
}

function draw(canvas, clip, frame) {
  const ctx = canvas.getContext('2d');
  const w = parseFloat(canvas.style.width), h = parseFloat(canvas.style.height);
  ctx.clearRect(0, 0, w, h);
  const P = {};
  clip.pts.forEach((idx, i) => {
    const x = frame[i * 2], y = frame[i * 2 + 1];
    if (x >= 0) P[idx] = { x: (x / 1000) * w, y: (y / 1000) * h };
  });
  const unit = Math.max(w, h) / 100;
  // Size from torso length (stable in both front and side views)
  const torso = P[11] && P[12] && P[23] && P[24] ? dist(mid(P[11], P[12]), mid(P[23], P[24])) : 0;
  const sw = Math.max(torso * 0.75, P[11] && P[12] ? dist(P[11], P[12]) : 0, 12 * unit);
  const limbW = Math.max(4, sw * 0.2);

  // Props
  const props = clip.props || [];
  if (clip.ground != null) {
    const gy = (clip.ground / 1000) * h;
    ctx.strokeStyle = 'rgba(31,58,95,.18)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.04, gy + limbW * 0.5);
    ctx.lineTo(w * 0.96, gy + limbW * 0.5);
    ctx.stroke();
  }
  if (props.includes('chair') && P[23] && P[24]) {
    const hp = mid(P[23], P[24]);
    const gy = clip.ground != null ? (clip.ground / 1000) * h + limbW * 0.5 : hp.y + sw * 1.6;
    const seatY = hp.y + limbW * 0.75;
    const side = Math.abs(P[11]?.x - P[12]?.x) < sw * 0.5; // side view
    const x0 = side ? hp.x - sw * 0.55 : hp.x - sw * 0.75, x1 = side ? hp.x + sw * 0.75 : hp.x + sw * 0.75;
    ctx.fillStyle = '#c9b8a6';
    ctx.strokeStyle = '#a8927c';
    ctx.lineWidth = Math.max(3, limbW * 0.45);
    ctx.fillRect(x0, seatY, x1 - x0, limbW * 0.55);
    ctx.beginPath();
    ctx.moveTo(x0 + 4, seatY); ctx.lineTo(x0 + 4, gy);
    ctx.moveTo(x1 - 4, seatY); ctx.lineTo(x1 - 4, gy);
    if (side) { ctx.moveTo(x0 + 2, seatY); ctx.lineTo(x0 - sw * 0.1, seatY - sw * 1.25); }
    ctx.stroke();
  }
  if (props.includes('strap')) {
    const wr = [P[15], P[16]].filter(Boolean).sort((a, b) => a.y - b.y)[0];
    if (wr) {
      ctx.strokeStyle = '#9aa5b4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wr.x, 0); ctx.lineTo(wr.x, wr.y - limbW * 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(wr.x, wr.y - limbW * 0.2, limbW * 0.75, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.02, limbW * 0.6); ctx.lineTo(w * 0.98, limbW * 0.6);
      ctx.stroke();
    }
  }

  // Ground shadow under the lowest visible point
  const ys = Object.values(P).map((p) => p.y);
  const xs = Object.values(P).map((p) => p.x);
  if (ys.length) {
    ctx.fillStyle = C.shadow;
    ctx.beginPath();
    ctx.ellipse((Math.min(...xs) + Math.max(...xs)) / 2, Math.max(...ys) + limbW * 0.4, (Math.max(...xs) - Math.min(...xs)) / 2 + limbW, limbW * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const seg = (a, b, color, width = limbW) => {
    if (!P[a] || !P[b]) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(P[a].x, P[a].y);
    ctx.lineTo(P[b].x, P[b].y);
    ctx.stroke();
  };
  // Far side = the side whose shoulder is drawn behind; use left (odd) as far for a consistent look
  const limbs = (side, color) => {
    const [sh, el, wr, hip, kn, an, heel, toe] = side === 'L' ? [11, 13, 15, 23, 25, 27, 29, 31] : [12, 14, 16, 24, 26, 28, 30, 32];
    seg(hip, kn, color, limbW * 1.25);
    seg(kn, an, color, limbW * 1.1);
    seg(heel, toe, color, limbW * 0.8);
    seg(an, toe, color, limbW * 0.8);
    seg(sh, el, color);
    seg(el, wr, color, limbW * 0.9);
    if (P[wr]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(P[wr].x, P[wr].y, limbW * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  limbs('L', C.limbFar);

  // Torso
  if (P[11] && P[12] && P[23] && P[24]) {
    ctx.fillStyle = C.torso;
    ctx.strokeStyle = C.torso;
    ctx.lineWidth = limbW;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(P[11].x, P[11].y);
    ctx.lineTo(P[12].x, P[12].y);
    ctx.lineTo(P[24].x, P[24].y);
    ctx.lineTo(P[23].x, P[23].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    seg(11, 12, C.torso, limbW * 1.4);
  }

  // Head: centered between the ears (or near the nose), sized from the neck length
  let head = P[7] && P[8] ? mid(P[7], P[8]) : P[0] || P[7] || P[8] || null;
  if (!head && P[11] && P[12] && P[23] && P[24]) {
    // Face hidden (e.g. bending forward): extend the spine line beyond the shoulders
    const n = mid(P[11], P[12]), hp = mid(P[23], P[24]);
    const d = dist(n, hp) || 1;
    head = { x: n.x + ((n.x - hp.x) / d) * sw * 0.75, y: n.y + ((n.y - hp.y) / d) * sw * 0.75 };
  }
  if (head && P[11] && P[12]) {
    const neck = mid(P[11], P[12]);
    const r = clamp(dist(head, neck) * 0.55, sw * 0.38, sw * 0.55);
    ctx.strokeStyle = C.torso;
    ctx.lineWidth = limbW * 1.1;
    ctx.beginPath();
    ctx.moveTo(neck.x, neck.y);
    ctx.lineTo(head.x, head.y);
    ctx.stroke();
    ctx.fillStyle = C.head;
    ctx.beginPath();
    ctx.arc(head.x, head.y, r, 0, Math.PI * 2);
    ctx.fill();
    // Headband
    ctx.strokeStyle = C.band;
    ctx.lineWidth = r * 0.28;
    ctx.beginPath();
    ctx.arc(head.x, head.y, r * 0.86, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    // Simple eyes looking toward the nose
    if (P[0]) {
      const dx = P[0].x - head.x, dy = P[0].y - head.y;
      const d = Math.hypot(dx, dy) || 1;
      const look = { x: (dx / d) * r * 0.35, y: (dy / d) * r * 0.25 };
      const facingSide = Math.abs(dx) > r * 0.45;
      ctx.fillStyle = C.eye;
      const eyes = facingSide ? [0] : [-0.32, 0.32];
      for (const e of eyes) {
        ctx.beginPath();
        ctx.arc(head.x + look.x + e * r, head.y + look.y + r * 0.1, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  limbs('R', C.limbNear);
  if (props.includes('towel') && P[15] && P[16]) {
    ctx.strokeStyle = '#f08a24';
    ctx.lineWidth = limbW * 0.5;
    ctx.beginPath();
    const a = P[15], d = { x: (P[15].x - (P[13]?.x ?? a.x)), y: (P[15].y - (P[13]?.y ?? a.y)) };
    const n = Math.hypot(d.x, d.y) || 1;
    ctx.moveTo(a.x - (d.y / n) * sw * 0.9, a.y + (d.x / n) * sw * 0.9);
    ctx.lineTo(a.x + (d.y / n) * sw * 0.9, a.y - (d.x / n) * sw * 0.9);
    ctx.stroke();
  }
}

// ---------- Face workout renderer ----------
const VOWEL = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };
function drawFace(canvas, clip, t) {
  const ctx = canvas.getContext('2d');
  const w = parseFloat(canvas.style.width), h = parseFloat(canvas.style.height);
  ctx.clearRect(0, 0, w, h);
  let acc = 0, expr = 'rest', local = 0, dur = 1;
  for (const [e, d] of clip.seq) {
    if (t < acc + d) { expr = e; local = t - acc; dur = d; break; }
    acc += d;
  }
  const cx = w / 2, cy = h * 0.5, r = Math.min(w, h) * 0.36;
  const pop = Math.min(1, local / 0.25); // quick transition
  // Shoulders / arms
  ctx.fillStyle = C.torso;
  ctx.beginPath();
  ctx.ellipse(cx, h * 1.02, r * 1.25, r * 0.55, 0, Math.PI, 0);
  ctx.fill();
  if (clip.arms) {
    ctx.strokeStyle = C.limbNear;
    ctx.lineCap = 'round';
    ctx.lineWidth = r * 0.22;
    const up = expr === 'laugh' || expr === 'ha' ? 1 : 0.2;
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + sgn * r * 0.95, h * 0.9);
      ctx.lineTo(cx + sgn * r * (1.25 + 0.15 * up), h * (0.9 - 0.45 * up));
      ctx.lineTo(cx + sgn * r * (1.05 + 0.3 * up), h * (0.9 - 0.8 * up));
      ctx.stroke();
    }
  }
  // Head
  const puff = expr === 'puff' ? pop : 0, suck = expr === 'suck' ? pop : 0;
  ctx.fillStyle = C.head;
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * (1 + puff * 0.12 - suck * 0.06), r * 1.05, 0, 0, Math.PI * 2);
  ctx.fill();
  // Headband
  ctx.strokeStyle = C.band;
  ctx.lineWidth = r * 0.22;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.9, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  // Cheeks
  const smiley = ['smile', 'laugh', 'ha', 'i', 'e'].includes(expr);
  ctx.fillStyle = `rgba(255,120,120,${0.25 + (smiley ? 0.25 : 0) + puff * 0.3})`;
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + sgn * r * (0.55 + puff * 0.1), cy + r * 0.25, r * (0.16 + puff * 0.1), r * (0.1 + puff * 0.06), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Eyes
  ctx.strokeStyle = C.eye;
  ctx.fillStyle = C.eye;
  ctx.lineWidth = r * 0.07;
  for (const sgn of [-1, 1]) {
    const ex = cx + sgn * r * 0.35, ey = cy - r * 0.08;
    if (['smile', 'laugh', 'ha'].includes(expr)) {
      ctx.beginPath();
      ctx.arc(ex, ey + r * 0.05, r * 0.11, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(ex, ey, r * 0.075, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Mouth
  const my = cy + r * 0.45;
  ctx.fillStyle = '#7a2b2b';
  ctx.strokeStyle = '#7a2b2b';
  ctx.lineWidth = r * 0.06;
  const k = pop;
  const oval = (rx, ry) => { ctx.beginPath(); ctx.ellipse(cx, my, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); };
  switch (expr) {
    case 'a': oval(r * 0.26, r * 0.3 * k); break;
    case 'i': oval(r * 0.38, r * 0.08 * k + 2); break;
    case 'u': oval(r * 0.1, r * 0.1 * k + 2); break;
    case 'e': oval(r * 0.3, r * 0.15 * k); break;
    case 'o': oval(r * 0.17, r * 0.24 * k); break;
    case 'smile': case 'laugh': {
      ctx.beginPath();
      ctx.arc(cx, my - r * 0.12, r * 0.36, Math.PI * 0.15, Math.PI * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(cx - r * 0.25, my - r * 0.02, r * 0.5, r * 0.07);
      if (expr === 'laugh') {
        const bounce = Math.sin(local * 18) * r * 0.03;
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath(); ctx.ellipse(cx, my + r * 0.13 + bounce, r * 0.12, r * 0.06, 0, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'ha': oval(r * 0.22, r * 0.2 * Math.sin(Math.min(1, local / 0.3) * Math.PI)); break;
    case 'puff': case 'suck': case 'tongueL': case 'tongueR': case 'tongueU': case 'tongueD': {
      ctx.beginPath();
      ctx.moveTo(cx - r * (expr === 'suck' ? 0.08 : 0.14), my);
      ctx.lineTo(cx + r * (expr === 'suck' ? 0.08 : 0.14), my);
      ctx.stroke();
      if (expr.startsWith('tongue')) {
        const off = { tongueL: [-0.38, 0.1], tongueR: [0.38, 0.1], tongueU: [0, -0.12], tongueD: [0, 0.28] }[expr];
        ctx.fillStyle = 'rgba(255,140,140,.6)';
        ctx.beginPath(); ctx.ellipse(cx + off[0] * r, my + off[1] * r, r * 0.1, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(cx, my - r * 0.1, r * 0.18, Math.PI * 0.2, Math.PI * 0.8);
      ctx.stroke();
    }
  }
  // Big label for vowels / laugh
  const label = VOWEL[expr] || (expr === 'ha' ? 'ハッ' : expr === 'laugh' ? 'ワッハッハ！' : expr === 'smile' ? '😊' : null);
  if (label) {
    ctx.font = `900 ${Math.round(r * (label.length > 2 ? 0.34 : 0.5))}px sans-serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fff';
    ctx.strokeText(label, w - 8, 6);
    ctx.fillStyle = '#f08a24';
    ctx.fillText(label, w - 8, 6);
  }
}

const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
