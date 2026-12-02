export const MAX_AGE_MS = 15000;
export type Quote = { instrument: 'XAU/USD'; source: 'SIMULATED'; bid: number; ask: number; timestamp: string; signal: 'WAIT' };

export function validateQuote(value: unknown, now = Date.now()): Quote {
  if (typeof value !== 'object' || value === null) throw new Error('Invalid demo quote');
  const q = value as Record<string, unknown>;
  if (q.instrument !== 'XAU/USD' || q.source !== 'SIMULATED' || q.signal !== 'WAIT' ||
      typeof q.bid !== 'number' || typeof q.ask !== 'number' ||
      !Number.isFinite(q.bid) || !Number.isFinite(q.ask) || q.bid <= 0 || q.ask <= q.bid ||
      typeof q.timestamp !== 'string') throw new Error('Invalid demo quote');
  const age = now - Date.parse(q.timestamp);
  if (!Number.isFinite(age) || age >= MAX_AGE_MS || age < -5000) throw new Error('Invalid or stale demo quote');
  return { instrument: q.instrument, source: q.source, signal: q.signal, bid: q.bid, ask: q.ask, timestamp: q.timestamp };
}
