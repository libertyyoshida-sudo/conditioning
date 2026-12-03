import { earnEntry } from './points.js';
// Local-only storage (localStorage). Nothing leaves the device.
const KEY = 'cond.data.v1';

const empty = () => ({
  checkins: {}, // date -> {sleepHours, sleepQuality, fatigue, mood, pains[], painLevel, performance, note, score, at}
  posture: [], // [{id, at, view:'front'|'side', metrics, score, thumb}]
  sessions: {}, // date -> [exerciseId]
  metrics: {}, // date -> {weight, steps, restingHr, sleepHours, hrv}
  ba: [], // [{id, date, before, after, sport}]  subjective 0-100 before/after a routine
  profile: { sport: null },
  who5: {}, // date -> {answers[5], score}
  points: [], // ledger: [{id, at, kind:'earn'|'give_out'|'give_in'|'grant'|'redeem', reason, ref, delta, counterparty, message}]
  lingo: {}, // date -> ['lang:phraseId']
  recovery: {}, // date -> ['rest'|'move'|...]
  marketCodes: [], // [{code, offerId, title, provider, howToUse, at}]
});

let data = load();

function load() {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return empty();
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    // Storage full: drop oldest posture thumbnails and retry once
    for (const p of data.posture.slice(0, -4)) p.thumb = null;
    localStorage.setItem(KEY, JSON.stringify(data));
  }
}

export const store = {
  get: () => data,
  saveCheckin(date, c) {
    data.checkins[date] = c;
    persist();
  },
  addPosture(p) {
    data.posture.push(p);
    persist();
  },
  deletePosture(id) {
    data.posture = data.posture.filter((p) => p.id !== id);
    persist();
  },
  toggleSession(date, id) {
    const list = (data.sessions[date] ||= []);
    const i = list.indexOf(id);
    if (i === -1) list.push(id);
    else list.splice(i, 1);
    persist();
  },
  saveMetrics(date, m) {
    data.metrics[date] = { ...(data.metrics[date] || {}), ...m };
    persist();
  },
  mergeMetrics(byDate) {
    for (const [d, m] of Object.entries(byDate)) {
      // Manual entries win over imported ones
      data.metrics[d] = { ...m, ...(data.metrics[d] || {}) };
    }
    persist();
  },
  addBA(entry) {
    data.ba.push(entry);
    persist();
  },
  updateBA(id, patch) {
    const e = data.ba.find((x) => x.id === id);
    if (e) Object.assign(e, patch);
    persist();
  },
  deleteBA(id) {
    data.ba = data.ba.filter((x) => x.id !== id);
    persist();
  },
  saveWho5(date, w) {
    data.who5 = { ...(data.who5 || {}), [date]: w };
    persist();
  },
  /** Earn points for a healthy action; returns the points added (0 if already earned or capped). */
  earn(reason, ref) {
    const e = earnEntry(data.points || [], reason, ref);
    if (!e) return 0;
    (data.points ||= []).push(e);
    persist();
    return e.delta;
  },
  addPointsEntry(e) {
    (data.points ||= []).push(e);
    persist();
  },
  toggleRecovery(date, id) {
    const l = ((data.recovery ||= {})[date] ||= []);
    const i = l.indexOf(id);
    if (i === -1) l.push(id); else l.splice(i, 1);
    persist();
  },
  addMarketCode(c) {
    (data.marketCodes ||= []).unshift(c);
    persist();
  },
  saveLingo(date, key) {
    const l = ((data.lingo ||= {})[date] ||= []);
    if (!l.includes(key)) l.push(key);
    persist();
  },
  setProfile(p) {
    data.profile = { ...data.profile, ...p };
    persist();
  },
  reset() {
    data = empty();
    persist();
  },
};
