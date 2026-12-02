// Wellness points (local mirror of the backend rules in conditioning-backend: api.award / points_give / points_redeem).
export const RULES = { checkin: 5, session: 2, posture: 10, who5: 10, event: 20, lingo: 1 };
export const DAILY_CAP = 50;
export const MAX_GIVE = 100;
const dayOf = (ts) => new Date(ts).toISOString().slice(0, 10);

export const balance = (ledger) => ledger.reduce((s, e) => s + e.delta, 0);

/** Returns the earn entry to append (or null): idempotent per reason+ref, capped per day. */
export function earnEntry(ledger, reason, ref, now = Date.now(), rules = RULES, cap = DAILY_CAP) {
  const amt = rules[reason] || 0;
  if (amt <= 0) return null;
  if (ledger.some((e) => e.kind === 'earn' && e.reason === reason && e.ref === ref)) return null;
  const today = dayOf(now);
  const earnedToday = ledger.filter((e) => e.kind === 'earn' && dayOf(e.at) === today).reduce((s, e) => s + e.delta, 0);
  const d = Math.min(amt, cap - earnedToday);
  return d > 0 ? { id: `${now}-${Math.random().toString(36).slice(2, 8)}`, at: now, kind: 'earn', reason, ref, delta: d } : null;
}

/** Validates a give and returns the entry, or {error}. */
export function giveEntry(ledger, { to, amount, message }, now = Date.now(), max = MAX_GIVE) {
  const msg = String(message || '').trim();
  if (!to) return { error: 'to' };
  if (!Number.isInteger(amount) || amount < 1 || amount > max) return { error: 'amount' };
  if (!msg || msg.length > 200) return { error: 'message' };
  if (balance(ledger) < amount) return { error: 'balance' };
  return { entry: { id: `${now}-g`, at: now, kind: 'give_out', reason: 'give', delta: -amount, counterparty: to, message: msg } };
}

export function redeemEntry(ledger, reward, now = Date.now()) {
  if (balance(ledger) < reward.cost) return { error: 'balance' };
  return { entry: { id: `${now}-r`, at: now, kind: 'redeem', reason: 'reward', ref: reward.id, delta: -reward.cost, message: reward.title } };
}

export function monthStats(ledger, now = Date.now()) {
  const m = new Date(now).toISOString().slice(0, 7);
  const cur = ledger.filter((e) => new Date(e.at).toISOString().slice(0, 7) === m);
  const sum = (f) => cur.filter(f).reduce((s, e) => s + e.delta, 0);
  return { earned: sum((e) => e.kind === 'earn' || e.kind === 'grant'), received: sum((e) => e.kind === 'give_in'), given: -sum((e) => e.kind === 'give_out'), redeemed: -sum((e) => e.kind === 'redeem') };
}
