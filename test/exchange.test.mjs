import test from 'node:test';
import assert from 'node:assert/strict';
import { matchBuddies, relayBoard, phraseOfDay, PHRASES, LANG_CODES, flag } from '../js/exchange.js';
import { SPORTS } from '../js/sports.js';
import { MORE, SPORT_NAMES } from '../js/i18n-more.js';

test('buddies are ranked by language exchange and shared sports', () => {
  const r = matchBuddies({ speak: ['ja'], learn: ['pt'], sports: ['soccer'] });
  assert.equal(r[0].name, 'Lucas');
  assert.deepEqual(r[0].teach, ['pt']);
  assert.deepEqual(r[0].common, ['soccer']);
  assert.equal(matchBuddies({ speak: [], learn: [], sports: [] }).length, 0);
});
test('relay adds my points to my country and sorts', () => {
  const b = relayBoard('PE', 1000);
  assert.equal(b[0].country, 'PE');
  assert.equal(b[0].pts, 1064);
});
test('every phrase covers every language', () => {
  for (const p of PHRASES) for (const l of LANG_CODES) assert.ok(p[l], l);
  assert.ok(PHRASES.includes(phraseOfDay(new Date('2026-12-01'))));
  assert.equal(flag('JP'), '🇯🇵');
});
test('every language names every sport and has the core keys', () => {
  for (const [l, names] of Object.entries(SPORT_NAMES)) for (const s of SPORTS) assert.ok(names[s.id], `${l} ${s.id}`);
  const keys = Object.keys(MORE.pt);
  for (const [l, d] of Object.entries(MORE)) assert.deepEqual(Object.keys(d).sort(), [...keys].sort(), l);
});
