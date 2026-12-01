import test from 'node:test';
import assert from 'node:assert/strict';
import {
  conditionScore, presenteeismLoss, frontMetrics, sideMetrics, postureScore, metricLevel,
  parseHealthExport, streak, teamAggregate, baSummary, LM,
} from '../js/logic.js';
import { recommend, EXERCISES } from '../js/exercises.js';
import { SPORTS } from '../js/sports.js';

function body(over = {}) {
  const lm = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 1 }));
  // front view: person's left on image right
  Object.assign(lm[LM.lShoulder], { x: 0.6, y: 0.3 });
  Object.assign(lm[LM.rShoulder], { x: 0.4, y: 0.3 });
  Object.assign(lm[LM.lHip], { x: 0.56, y: 0.55 });
  Object.assign(lm[LM.rHip], { x: 0.44, y: 0.55 });
  Object.assign(lm[LM.lKnee], { x: 0.56, y: 0.72 });
  Object.assign(lm[LM.rKnee], { x: 0.44, y: 0.72 });
  Object.assign(lm[LM.lAnkle], { x: 0.56, y: 0.9 });
  Object.assign(lm[LM.rAnkle], { x: 0.44, y: 0.9 });
  Object.assign(lm[LM.lEar], { x: 0.53, y: 0.15 });
  Object.assign(lm[LM.rEar], { x: 0.47, y: 0.15 });
  for (const [i, p] of Object.entries(over)) Object.assign(lm[i], p);
  return lm;
}

test('condition score: best and worst', () => {
  const best = conditionScore({ sleepHours: 8, sleepQuality: 5, fatigue: 1, mood: 5, pains: [] });
  const worst = conditionScore({ sleepHours: 3, sleepQuality: 1, fatigue: 5, mood: 1, pains: ['lowback', 'neck'], painLevel: 5 });
  assert.equal(best, 100);
  assert.ok(worst < 15, `worst=${worst}`);
});

test('presenteeism loss', () => {
  assert.equal(presenteeismLoss(10), 0);
  assert.equal(presenteeismLoss(6), 40);
  assert.equal(presenteeismLoss(''), null);
});

test('front metrics: aligned body is ~0 and scores 100', () => {
  const m = frontMetrics(body());
  assert.equal(m.shoulderTilt, 0);
  assert.equal(m.pelvisTilt, 0);
  assert.equal(m.kneeL, 0);
  assert.equal(postureScore(m), 100);
});

test('front metrics: left shoulder higher is positive; bow legs positive', () => {
  const m = frontMetrics(body({ [LM.lShoulder]: { y: 0.28 }, [LM.lKnee]: { x: 0.6 }, [LM.rKnee]: { x: 0.40 } }));
  assert.ok(m.shoulderTilt > 3);
  assert.ok(m.kneeL > 5, `kneeL=${m.kneeL}`);
  assert.ok(m.kneeR > 5, `kneeR=${m.kneeR}`);
  const x = frontMetrics(body({ [LM.lKnee]: { x: 0.52 }, [LM.rKnee]: { x: 0.48 } }));
  assert.ok(x.kneeL < 0 && x.kneeR < 0, 'knock knees negative');
});

test('side metrics: forward head', () => {
  const lm = body({ [LM.lEar]: { x: 0.6, y: 0.15 }, [LM.lShoulder]: { x: 0.5, y: 0.3 }, [LM.lHip]: { x: 0.5, y: 0.55 }, [LM.lKnee]: { x: 0.5, y: 0.72 }, [LM.lAnkle]: { x: 0.5, y: 0.9 } });
  for (const i of [LM.rEar, LM.rShoulder, LM.rHip]) lm[i].visibility = 0.1;
  const m = sideMetrics(lm);
  assert.ok(m.headForward > 30, `head=${m.headForward}`);
  assert.equal(m.trunkLean, 0);
  assert.equal(metricLevel('headForward', m.headForward), 'warn');
});

test('apple health export parsing', async () => {
  const xml = `<?xml version="1.0"?><HealthData>
<Record type="HKQuantityTypeIdentifierStepCount" unit="count" startDate="2026-11-30 08:00:00 +0900" endDate="2026-11-30 08:10:00 +0900" value="1200"/>
<Record type="HKQuantityTypeIdentifierStepCount" unit="count" startDate="2026-11-30 12:00:00 +0900" endDate="2026-11-30 12:10:00 +0900" value="800"/>
<Record type="HKQuantityTypeIdentifierBodyMass" unit="kg" startDate="2026-11-30 07:00:00 +0900" endDate="2026-11-30 07:00:00 +0900" value="70.25"/>
<Record type="HKCategoryTypeIdentifierSleepAnalysis" startDate="2026-11-29 23:30:00 +0900" endDate="2026-11-30 06:30:00 +0900" value="HKCategoryValueSleepAnalysisAsleepCore"/>
<Record type="HKCategoryTypeIdentifierSleepAnalysis" startDate="2026-11-29 23:00:00 +0900" endDate="2026-11-30 07:00:00 +0900" value="HKCategoryValueSleepAnalysisInBed"/>
<Record type="HKQuantityTypeIdentifierRestingHeartRate" unit="count/min" startDate="2026-11-30 09:00:00 +0900" endDate="2026-11-30 09:00:00 +0900" value="58"/>
</HealthData>`;
  // feed in awkward chunk sizes to test boundary handling
  const chunks = (async function* () { for (let i = 0; i < xml.length; i += 37) yield xml.slice(i, i + 37); })();
  const out = await parseHealthExport(chunks, { now: new Date('2026-12-01T00:00:00Z') });
  assert.deepEqual(out['2026-11-30'], { steps: 2000, weight: 70.3, restingHr: 58, sleepHours: 7 });
});

test('streak', () => {
  assert.equal(streak(['2026-11-29', '2026-11-30', '2026-12-01'], '2026-12-01'), 3);
  assert.equal(streak(['2026-11-29', '2026-11-30'], '2026-12-01'), 2);
  assert.equal(streak(['2026-11-28'], '2026-12-01'), 0);
});

test('team aggregate hides small groups', () => {
  assert.equal(teamAggregate([{ score: 1 }, { score: 2 }]).hidden, true);
  const a = teamAggregate(Array.from({ length: 5 }, (_, i) => ({ score: 60 + i, presenteeism: 20, checkedIn: i < 4, pains: i ? ['lowback'] : [] })));
  assert.equal(a.score, 62);
  assert.equal(a.participation, 80);
  assert.deepEqual(a.pains[0], ['lowback', 80]);
});

test('before/after summary', () => {
  const s = baSummary([{ before: 40, after: 80 }, { before: 50, after: 60 }, { before: 60, after: 55 }, { before: 50, after: null }]);
  assert.equal(s.n, 3);
  assert.equal(s.improvedPct, 67);
  assert.equal(s.maxGain, 40);
  assert.equal(baSummary([]), null);
});

test('recommendations and sport routines reference real exercises', () => {
  const ids = new Set(EXERCISES.map((e) => e.id));
  for (const sp of SPORTS) for (const id of sp.routine) assert.ok(ids.has(id), `${sp.id}:${id}`);
  const r = recommend({ pains: ['lowback'] });
  assert.equal(r.length, 4);
  assert.ok(r.every((e) => e.targets.includes('lowback')));
  assert.equal(recommend({}).length, 4);
});

import { who5Score, who5Band, absenteeismDays, productivityLoss, meanOf } from '../js/logic.js';
import { SCENES } from '../js/exercises.js';

test('WHO-5', () => {
  assert.equal(who5Score([5, 5, 5, 5, 5]), 100);
  assert.equal(who5Score([3, 3, 2, 2, 3]), 52);
  assert.equal(who5Score([3, 3, null, 2, 3]), null);
  assert.equal(who5Band(52), 'good');
  assert.equal(who5Band(40), 'care');
  assert.equal(who5Band(20), 'low');
});

test('absenteeism and productivity loss', () => {
  const c = { a: { absence: 'absent', presenteeism: 20 }, b: { absence: 'late', presenteeism: 40 }, c: { absence: 'none' } };
  assert.equal(absenteeismDays(c, ['a', 'b', 'c', 'x']), 1.5);
  assert.equal(meanOf(c, ['a', 'b', 'c'], 'presenteeism'), 30);
  const l = productivityLoss({ n: 10, presenteeismPct: 20, absentDaysPerMonth: 0.5, salary: 4_900_000, workDays: 245 });
  assert.equal(l.presenteeism, 9_800_000);
  assert.equal(l.absenteeism, 1_200_000);
});

test('every exercise has a scene and both languages', () => {
  for (const e of EXERCISES) {
    assert.ok(e.scenes?.length && e.scenes.every((s) => SCENES.includes(s)), e.id);
    assert.ok(e.ja.name && e.en.name && e.ja.steps && e.en.steps, e.id);
  }
  assert.ok(EXERCISES.filter((e) => e.scenes.includes('train')).length >= 4);
  assert.ok(EXERCISES.filter((e) => e.scenes.includes('face')).length >= 4);
});
