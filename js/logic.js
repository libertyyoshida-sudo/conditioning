// Pure functions: scoring, geometry, Apple Health parsing, aggregation.
// No DOM access here so it can be unit-tested with Node.

/** Daily condition score (0-100) from a morning check-in. */
export function conditionScore(c) {
  // sleepHours: ideal 7-9h
  const h = Number(c.sleepHours ?? 7);
  let sleepH = h >= 7 && h <= 9 ? 1 : h < 7 ? Math.max(0, 1 - (7 - h) / 4) : Math.max(0, 1 - (h - 9) / 4);
  const q = (v) => (clamp(Number(v ?? 3), 1, 5) - 1) / 4; // 1..5 -> 0..1
  const sleepQ = q(c.sleepQuality);
  const energy = 1 - q(c.fatigue); // fatigue 5 = very tired
  const mood = q(c.mood);
  const painCount = (c.pains || []).length;
  const painLevel = painCount === 0 ? 0 : q(c.painLevel ?? 3);
  const pain = 1 - Math.min(1, painLevel * (0.6 + 0.2 * Math.min(painCount, 2)));
  const score =
    sleepH * 15 + sleepQ * 20 + energy * 25 + mood * 20 + pain * 20;
  return Math.round(clamp(score, 0, 100));
}

export function scoreBand(score) {
  if (score >= 80) return 'good';
  if (score >= 60) return 'ok';
  if (score >= 40) return 'care';
  return 'rest';
}

/**
 * Presenteeism (simplified, WHO-HPQ style): user rates today's work
 * performance 0-10 where 10 = their best. Loss % = (10 - x) * 10.
 */
export function presenteeismLoss(performance) {
  if (performance === undefined || performance === null || performance === '') return null;
  return Math.round((10 - clamp(Number(performance), 0, 10)) * 10);
}

export function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

// ---------- Geometry for pose landmarks (normalized image coords) ----------
// MediaPipe Pose landmark indices
export const LM = {
  nose: 0, lEar: 7, rEar: 8, lShoulder: 11, rShoulder: 12,
  lHip: 23, rHip: 24, lKnee: 25, rKnee: 26, lAnkle: 27, rAnkle: 28,
};

const deg = (r) => (r * 180) / Math.PI;

/** Tilt of the line a->b against horizontal, degrees, in (-90, 90]. Positive = b higher than a on screen. */
export function tiltDeg(a, b, aspect = 1) {
  const dx = (b.x - a.x) * aspect;
  const dy = (a.y - b.y); // screen y grows downwards
  let t = deg(Math.atan2(dy, dx));
  if (t > 90) t -= 180;
  if (t <= -90) t += 180;
  return t;
}

/** Interior angle at b formed by a-b-c, degrees (0..180). */
export function jointAngle(a, b, c, aspect = 1) {
  const v1 = { x: (a.x - b.x) * aspect, y: a.y - b.y };
  const v2 = { x: (c.x - b.x) * aspect, y: c.y - b.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const n = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
  if (!n) return 0;
  return deg(Math.acos(clamp(dot / n, -1, 1)));
}

/** Signed frontal-plane knee deviation: >0 = knee outward (O-leg/varus), <0 = inward (X-leg/valgus). */
export function kneeDeviation(hip, knee, ankle, side, aspect = 1) {
  const dev = 180 - jointAngle(hip, knee, ankle, aspect);
  // Is the knee lateral to the hip-ankle line?
  const t = (knee.y - hip.y) / ((ankle.y - hip.y) || 1e-6);
  const lineX = hip.x + (ankle.x - hip.x) * t;
  // In a front-facing photo the person's left side is on image right (x larger).
  const outward = side === 'left' ? knee.x > lineX : knee.x < lineX;
  return round1(outward ? dev : -dev);
}

/** Metrics from a front-view pose. */
export function frontMetrics(lm, aspect = 1) {
  const p = (i) => lm[i];
  const shoulderTilt = tiltDeg(p(LM.rShoulder), p(LM.lShoulder), aspect);
  const pelvisTilt = tiltDeg(p(LM.rHip), p(LM.lHip), aspect);
  const kneeL = kneeDeviation(p(LM.lHip), p(LM.lKnee), p(LM.lAnkle), 'left', aspect);
  const kneeR = kneeDeviation(p(LM.rHip), p(LM.rKnee), p(LM.rAnkle), 'right', aspect);
  return {
    shoulderTilt: round1(shoulderTilt),
    pelvisTilt: round1(pelvisTilt),
    kneeL, kneeR,
  };
}

/** Metrics from a side-view pose. Uses whichever side is more visible. */
export function sideMetrics(lm, aspect = 1) {
  const vis = (i) => lm[i].visibility ?? 1;
  const left = vis(LM.lEar) + vis(LM.lShoulder) + vis(LM.lHip) >= vis(LM.rEar) + vis(LM.rShoulder) + vis(LM.rHip);
  const ear = lm[left ? LM.lEar : LM.rEar];
  const sh = lm[left ? LM.lShoulder : LM.rShoulder];
  const hip = lm[left ? LM.lHip : LM.rHip];
  const knee = lm[left ? LM.lKnee : LM.rKnee];
  const ankle = lm[left ? LM.lAnkle : LM.rAnkle];
  // Forward head: angle of shoulder->ear line from vertical (0 = ear directly above shoulder)
  const headForward = Math.abs(deg(Math.atan2((ear.x - sh.x) * aspect, sh.y - ear.y)));
  // Trunk lean: hip->shoulder line from vertical
  const trunkLean = Math.abs(deg(Math.atan2((sh.x - hip.x) * aspect, hip.y - sh.y)));
  const kneeAngle = jointAngle(hip, knee, ankle, aspect);
  return {
    headForward: round1(headForward),
    trunkLean: round1(trunkLean),
    kneeExt: round1(180 - kneeAngle),
  };
}

/** Simple 0-100 posture score; each metric has a tolerance where it starts to cost points. */
export const POSTURE_RULES = {
  shoulderTilt: { ok: 1.5, bad: 6 },
  pelvisTilt: { ok: 1.5, bad: 6 },
  kneeL: { ok: 3, bad: 12 },
  kneeR: { ok: 3, bad: 12 },
  headForward: { ok: 10, bad: 35 },
  trunkLean: { ok: 4, bad: 15 },
  kneeExt: { ok: 5, bad: 20 },
};

export function metricLevel(key, value) {
  const r = POSTURE_RULES[key];
  if (!r || value == null) return 'na';
  const v = Math.abs(value);
  if (v <= r.ok) return 'good';
  if (v >= r.bad) return 'bad';
  return 'warn';
}

export function postureScore(metrics) {
  const keys = Object.keys(metrics).filter((k) => POSTURE_RULES[k] && metrics[k] != null);
  if (!keys.length) return null;
  let total = 0;
  for (const k of keys) {
    const r = POSTURE_RULES[k];
    const v = Math.abs(metrics[k]);
    total += v <= r.ok ? 1 : v >= r.bad ? 0 : 1 - (v - r.ok) / (r.bad - r.ok);
  }
  return Math.round((total / keys.length) * 100);
}

function round1(v) {
  return Math.round(v * 10) / 10 + 0; // +0 normalizes -0
}

// ---------- Apple Health export.xml parsing ----------
const HK = {
  HKQuantityTypeIdentifierStepCount: 'steps',
  HKQuantityTypeIdentifierBodyMass: 'weight',
  HKQuantityTypeIdentifierRestingHeartRate: 'restingHr',
  HKQuantityTypeIdentifierHeartRateVariabilitySDNN: 'hrv',
  HKCategoryTypeIdentifierSleepAnalysis: 'sleep',
};

const attr = (s, name) => {
  const m = s.match(new RegExp(`\\b${name}="([^"]*)"`));
  return m ? m[1] : null;
};

/** Parse an iterable of text chunks from export.xml; returns { 'YYYY-MM-DD': {steps, weight, restingHr, hrv, sleep} } */
export async function parseHealthExport(chunks, { sinceDays = 180, now = new Date() } = {}) {
  const since = new Date(now.getTime() - sinceDays * 864e5).toISOString().slice(0, 10);
  const acc = {}; // date -> {steps:sum, weight:last, restingHr:[...], hrv:[...], sleep:minutes}
  let buf = '';
  const handle = (rec) => {
    const type = HK[attr(rec, 'type')];
    if (!type) return;
    const start = attr(rec, 'startDate');
    if (!start) return;
    const end = attr(rec, 'endDate') || start;
    // Sleep is attributed to the day it ends (wake-up day)
    const day = (type === 'sleep' ? end : start).slice(0, 10);
    if (day < since) return;
    const d = (acc[day] ||= {});
    if (type === 'sleep') {
      const v = attr(rec, 'value') || '';
      if (!/Asleep/.test(v)) return; // ignore InBed / Awake
      const mins = (toDate(end) - toDate(start)) / 6e4;
      if (mins > 0) d.sleep = (d.sleep || 0) + mins;
      return;
    }
    const val = parseFloat(attr(rec, 'value'));
    if (Number.isNaN(val)) return;
    if (type === 'steps') d.steps = (d.steps || 0) + val;
    else if (type === 'weight') {
      const unit = attr(rec, 'unit');
      d.weight = unit === 'lb' ? val * 0.453592 : val;
    } else (d[type] ||= []).push(val);
  };
  for await (const chunk of chunks) {
    buf += chunk;
    let i;
    while ((i = buf.indexOf('<Record ')) !== -1) {
      const j = buf.indexOf('>', i);
      if (j === -1) break;
      handle(buf.slice(i, j + 1));
      buf = buf.slice(j + 1);
    }
    // keep only a possible partial tag at the end
    if (buf.length > 4096 && buf.indexOf('<Record ') === -1) buf = buf.slice(-16);
  }
  const out = {};
  for (const [day, d] of Object.entries(acc)) {
    const r = {};
    if (d.steps != null) r.steps = Math.round(d.steps);
    if (d.weight != null) r.weight = Math.round(d.weight * 10) / 10;
    if (d.restingHr) r.restingHr = Math.round(avg(d.restingHr));
    if (d.hrv) r.hrv = Math.round(avg(d.hrv));
    if (d.sleep != null) r.sleepHours = Math.round((d.sleep / 60) * 10) / 10;
    if (Object.keys(r).length) out[day] = r;
  }
  return out;
}

function toDate(s) {
  // "2024-01-02 07:10:00 +0900" -> Date
  const m = s.match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) ([+-]\d{2})(\d{2})$/);
  return m ? new Date(`${m[1]}T${m[2]}${m[3]}:${m[4]}`) : new Date(s);
}

export function avg(a) {
  return a.reduce((s, x) => s + x, 0) / a.length;
}

/** Consecutive-day streak ending today (or yesterday if today not done yet). */
export function streak(dates, today) {
  const set = new Set(dates);
  let d = new Date(today + 'T00:00:00');
  if (!set.has(today)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(isoDate(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function isoDate(d) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

/** Anonymized team aggregate; hides groups smaller than minGroup to protect privacy. */
export function teamAggregate(members, minGroup = 5) {
  if (members.length < minGroup) return { hidden: true, n: members.length };
  const pick = (k) => members.map((m) => m[k]).filter((v) => v != null);
  const mean = (k) => {
    const v = pick(k);
    return v.length ? Math.round(avg(v) * 10) / 10 : null;
  };
  const painCounts = {};
  for (const m of members) for (const p of m.pains || []) painCounts[p] = (painCounts[p] || 0) + 1;
  return {
    hidden: false,
    n: members.length,
    score: mean('score'),
    presenteeism: mean('presenteeism'),
    posture: mean('posture'),
    who5: mean('who5'),
    absentDays: mean('absentDays'),
    participation: Math.round((members.filter((m) => m.checkedIn).length / members.length) * 100),
    pains: Object.entries(painCounts).sort((a, b) => b[1] - a[1]).map(([k, c]) => [k, Math.round((c / members.length) * 100)]),
  };
}

/** Before/After summary like a workshop report. Entries missing either value are excluded. */
export function baSummary(entries) {
  const done = entries.filter((e) => e.before != null && e.after != null);
  if (!done.length) return null;
  const r1 = (v) => Math.round(v * 10) / 10;
  const before = r1(avg(done.map((e) => e.before)));
  const after = r1(avg(done.map((e) => e.after)));
  const gains = done.map((e) => e.after - e.before);
  const best = done.reduce((b, e) => (e.after - e.before > b.after - b.before ? e : b), done[0]);
  return {
    n: done.length,
    improved: done.filter((e) => e.after > e.before).length,
    improvedPct: Math.round((done.filter((e) => e.after > e.before).length / done.length) * 100),
    before, after, gain: r1(after - before),
    maxGain: Math.max(...gains),
    best: { before: best.before, after: best.after },
  };
}

// ---------- Wellbeing & absenteeism ----------
/** WHO-5 Well-Being Index: 5 items rated 0-5 → 0-100 (≤50 = low wellbeing, ≤28 = consider screening). */
export function who5Score(answers) {
  if (!answers || answers.length !== 5 || answers.some((a) => a == null)) return null;
  return answers.reduce((s, a) => s + clamp(Number(a), 0, 5), 0) * 4;
}
export function who5Band(score) {
  if (score == null) return 'na';
  if (score > 50) return 'good';
  if (score > 28) return 'care';
  return 'low';
}

export const ABSENCE_DAYS = { none: 0, late: 0.5, absent: 1 };

/** Health-related absence days over the given dates (late/early leave = 0.5, sick day = 1). */
export function absenteeismDays(checkins, dates) {
  return dates.reduce((s, d) => s + (ABSENCE_DAYS[checkins[d]?.absence] || 0), 0);
}

/** Mean of a numeric field across check-ins on the given dates. */
export function meanOf(checkins, dates, key) {
  const v = dates.map((d) => checkins[d]?.[key]).filter((x) => x != null);
  return v.length ? Math.round(avg(v) * 10) / 10 : null;
}

/**
 * Yearly productivity loss estimate (yen) for a group.
 * presenteeismPct: avg loss %, absentDaysPerMonth: avg per person, salary: yearly per person.
 */
export function productivityLoss({ n, presenteeismPct, absentDaysPerMonth, salary = 5_000_000, workDays = 245 }) {
  const pres = (presenteeismPct / 100) * salary * n;
  const abs = absentDaysPerMonth * 12 * (salary / workDays) * n;
  return { presenteeism: Math.round(pres), absenteeism: Math.round(abs), total: Math.round(pres + abs) };
}
