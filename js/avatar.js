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
    const dpr = window.devicePixelRatio || 1;
    const h = Math.round(Math.min(width / clip.aspect, width * 1.25));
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
    const f = Math.floor((t / 1000) * clip.fps) % clip.frames.length;
    draw(canvas, clip, clip.frames[f]);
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
}

const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
