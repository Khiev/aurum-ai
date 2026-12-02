import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateQuote } from '../src/quote.ts';
const now = Date.parse('2026-12-02T12:00:00Z');
const valid = { instrument: 'XAU/USD', source: 'SIMULATED', signal: 'WAIT', bid: 2000, ask: 2000.2, timestamp: new Date(now).toISOString() };
test('accepts valid simulated WAIT quote', () => assert.deepEqual(validateQuote(valid, now), valid));
for (const [name, value] of Object.entries({
  null: null, array: [], missing: {}, wrongInstrument: {...valid, instrument:'EUR/USD'},
  live: {...valid, source:'LIVE'}, buy: {...valid, signal:'BUY'}, zero: {...valid,bid:0},
  negative: {...valid,bid:-1}, equal: {...valid,ask:2000}, crossed: {...valid,ask:1999},
  nan: {...valid,bid:NaN}, infinity: {...valid,ask:Infinity}, numericString: {...valid,bid:'2000'},
  invalidTime: {...valid,timestamp:'invalid'}, numericTime: {...valid,timestamp:now},
  expired: {...valid,timestamp:new Date(now-15000).toISOString()},
  future: {...valid,timestamp:new Date(now+5001).toISOString()}
})) test('rejects '+name, () => assert.throws(() => validateQuote(value, now)));
test('accepts freshness boundaries', () => {
  validateQuote({...valid,timestamp:new Date(now-14999).toISOString()},now);
  validateQuote({...valid,timestamp:new Date(now+5000).toISOString()},now);
});
