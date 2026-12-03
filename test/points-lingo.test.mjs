import { test } from 'node:test';
import assert from 'node:assert/strict';
import { earnEntry, giveEntry, redeemEntry, balance, monthStats, RULES, DAILY_CAP } from '../js/points.js';
import { LINGO, LINGO_LANGS, CATS, NUMBERS, targetLang } from '../js/lingo.js';

const T = Date.parse('2026-12-02T09:00:00Z');

test('earn is idempotent per reason+ref', () => {
  const l = [];
  const e = earnEntry(l, 'checkin', '2026-12-02', T);
  assert.equal(e.delta, RULES.checkin);
  l.push(e);
  assert.equal(earnEntry(l, 'checkin', '2026-12-02', T), null);
  assert.equal(earnEntry(l, 'unknown', 'x', T), null);
});

test('daily cap limits earnings', () => {
  const l = [];
  for (let i = 0; i < 40; i++) { const e = earnEntry(l, 'posture', `p${i}`, T); if (e) l.push(e); }
  assert.equal(balance(l), DAILY_CAP);
  const next = earnEntry(l, 'checkin', 'next', T + 864e5);
  assert.equal(next.delta, RULES.checkin);
});

test('give validates recipient, amount, message and balance', () => {
  const l = [{ at: T, kind: 'grant', delta: 30 }];
  assert.equal(giveEntry(l, { to: '', amount: 5, message: 'hi' }).error, 'to');
  assert.equal(giveEntry(l, { to: 'A', amount: 0, message: 'hi' }).error, 'amount');
  assert.equal(giveEntry(l, { to: 'A', amount: 5, message: '  ' }).error, 'message');
  assert.equal(giveEntry(l, { to: 'A', amount: 50, message: 'hi' }).error, 'balance');
  const r = giveEntry(l, { to: 'A', amount: 10, message: 'thanks' }, T);
  assert.equal(r.entry.delta, -10);
  l.push(r.entry);
  assert.equal(balance(l), 20);
  assert.equal(monthStats(l, T).given, 10);
});

test('redeem needs enough balance', () => {
  const l = [{ at: T, kind: 'grant', delta: 100 }];
  assert.equal(redeemEntry(l, { id: 'x', cost: 150 }).error, 'balance');
  assert.equal(redeemEntry(l, { id: 'x', cost: 100 }).entry.delta, -100);
});

test('every phrase has all languages, romanization for non-Latin scripts', () => {
  for (const p of LINGO) {
    assert.ok(CATS.includes(p.cat), p.id);
    for (const l of LINGO_LANGS) assert.ok(p.t[l], `${p.id}.${l}`);
    for (const l of ['ja', 'zh', 'ko', 'ne', 'bn', 'ar', 'my']) assert.ok(p.r[l], `${p.id} romanization ${l}`);
  }
  assert.equal(NUMBERS.length, 10);
  assert.equal(new Set(LINGO.map((p) => p.id)).size, LINGO.length);
});

test('target language differs from UI language', () => {
  assert.equal(targetLang({}, 'ja'), 'en');
  assert.equal(targetLang({}, 'en'), 'ja');
  assert.equal(targetLang({ learn: ['ja', 'vi'] }, 'ja'), 'vi');
  assert.equal(targetLang({ lingoLang: 'ko', learn: ['vi'] }, 'ja'), 'ko');
});
