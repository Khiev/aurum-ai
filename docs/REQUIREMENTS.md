# Requirements

Baseline 2026-12-02. Owner-approved constraints: hybrid deployment (local first), USD 10/month recurring target, paper trading, provider and database on hold. No implementation authorized.

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | Verified real-time XAU/USD bid/ask | P0 |
| FR-002 | M1/M5/M15/H1/H4/D1 candles | P0 |
| FR-003 | Live candlestick dashboard and freshness | P0 |
| FR-004 | Deterministic technical indicators | P0 |
| FR-005 | Market structure | P0 |
| FR-006 | BUY/SELL/WAIT analysis | P0 |
| FR-007 | Entry zone, stop and targets | P0 |
| FR-008 | Position sizing and risk veto | P0 |
| FR-009 | Six logical trading analysis roles | P0 |
| FR-010 | Agent status and audit history | P0 |
| FR-011 | Geopolitical/news context | P1 |
| FR-012 | Macro and central-bank context | P1 |
| FR-013 | Telegram notifications | P1 |
| FR-014 | Historical backtesting | P0 |
| FR-015 | Paper trading | P0 |
| FR-016 | AI cost and latency monitoring | P0 |
| FR-017 | Performance analytics | P2 |
| FR-018 | Multiple instruments | P3 |
| FR-019 | Live orders | Excluded; separate approval |

## Acceptance gates (proposed targets, not measured)
- Reconcile prices with selected broker; detect stale active-session quotes within proposed 5s, tuned to feed cadence; block invalid signals and recover gaps after disconnect.
- Verify OHLC/timeframes, UTC timestamps, duplicate/out-of-order handling and deterministic indicator fixtures.
- Proposed p95 latency: UI propagation <1s from backend receipt, technical <500ms, AI <15s; benchmark before acceptance.
- Risk uses actual contract size, currency, spread, commission, slippage, account equity, sizing increments and fresh quote; no bypass; record evidence, strategy version and expiry.
- Backtests avoid look-ahead, include realistic costs and distinguish simulated from live results; paper engine cannot submit live orders.
- AI outputs schema validated and grounded in timestamped sources; handle timeout, invalid output and exhaustion safely. AI-dependent signals WAIT; chart and technical engine remain operational.
- Enforce conservative budget reservation/reconciliation; verify total recurring costs before cloud purchase. No secrets in repository; authentication, recovery and repeatable deployment verified.
- No profitability guarantee. Tests and security review must actually execute before release.
