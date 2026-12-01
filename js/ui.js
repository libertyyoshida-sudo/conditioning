// Small DOM + SVG chart helpers.
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

const NS = 'http://www.w3.org/2000/svg';
function s(tag, attrs = {}, text) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text != null) el.textContent = text;
  return el;
}

/** Line chart. points: [{x:label, y:number|null}] */
export function lineChart(points, { min, max, height = 140, color = 'var(--accent)', unit = '' } = {}) {
  const W = 320, H = height, P = { l: 30, r: 10, t: 12, b: 22 };
  const ys = points.map((p) => p.y).filter((v) => v != null);
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img' });
  if (!ys.length) return svg;
  const lo = min ?? Math.floor(Math.min(...ys) * 0.95);
  const hi = max ?? Math.ceil(Math.max(...ys) * 1.05);
  const span = hi - lo || 1;
  const x = (i) => P.l + (i * (W - P.l - P.r)) / Math.max(1, points.length - 1);
  const y = (v) => P.t + (1 - (v - lo) / span) * (H - P.t - P.b);
  for (const g of [lo, (lo + hi) / 2, hi]) {
    svg.append(s('line', { x1: P.l, x2: W - P.r, y1: y(g), y2: y(g), class: 'grid' }));
    svg.append(s('text', { x: P.l - 4, y: y(g) + 3, class: 'axis', 'text-anchor': 'end' }, fmt(g)));
  }
  let d = '';
  points.forEach((p, i) => {
    if (p.y == null) return;
    d += `${d ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`;
  });
  svg.append(s('path', { d, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  points.forEach((p, i) => {
    if (p.y == null) return;
    const c = s('circle', { cx: x(i), cy: y(p.y), r: 3, fill: color });
    c.append(s('title', {}, `${p.x}: ${fmt(p.y)}${unit}`));
    svg.append(c);
  });
  const step = Math.ceil(points.length / 5);
  points.forEach((p, i) => {
    const last = points.length - 1;
    if (i !== last && (i % step || last - i < step * 0.7)) return;
    svg.append(s('text', { x: x(i), y: H - 6, class: 'axis', 'text-anchor': 'middle' }, p.x.slice(5).replace('-', '/')));
  });
  return svg;
}

/** Grouped before/after bars. groups: [{label, before, after}] */
export function baBars(groups, { height = 200, labels = ['Before', 'After'] } = {}) {
  const W = 320, H = height, P = { l: 8, r: 8, t: 34, b: 24 };
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img' });
  const gw = (W - P.l - P.r) / groups.length;
  const bw = Math.min(28, gw / 3);
  const y = (v) => P.t + (1 - v / 100) * (H - P.t - P.b);
  svg.append(s('rect', { x: P.l, y: 6, width: 10, height: 10, fill: 'var(--before)' }));
  svg.append(s('text', { x: P.l + 14, y: 15, class: 'axis' }, labels[0]));
  svg.append(s('rect', { x: P.l + 70, y: 6, width: 10, height: 10, fill: 'var(--navy)' }));
  svg.append(s('text', { x: P.l + 84, y: 15, class: 'axis' }, labels[1]));
  groups.forEach((g, i) => {
    const cx = P.l + gw * i + gw / 2;
    for (const [v, dx, fill, cls] of [[g.before, -bw, 'var(--before)', 'axis'], [g.after, 0, 'var(--navy)', 'axis strong']]) {
      svg.append(s('rect', { x: cx + dx, y: y(v), width: bw - 2, height: H - P.b - y(v), fill, rx: 2 }));
      svg.append(s('text', { x: cx + dx + bw / 2 - 1, y: y(v) - 4, class: cls, 'text-anchor': 'middle' }, Math.round(v)));
    }
    svg.append(s('text', { x: cx, y: H - 6, class: 'axis strong', 'text-anchor': 'middle' }, g.label));
  });
  svg.append(s('line', { x1: P.l, x2: W - P.r, y1: H - P.b, y2: H - P.b, class: 'grid' }));
  return svg;
}

function fmt(v) {
  return Math.abs(v) >= 100 ? Math.round(v).toLocaleString() : Math.round(v * 10) / 10;
}

export function toast(msg) {
  const el = h('div', { class: 'toast' }, msg);
  document.body.append(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 1800);
}
