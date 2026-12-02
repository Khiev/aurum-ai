# Architecture — provisional v0.3

Status: IN_REVIEW. No code or infrastructure provisioned. Market provider and database deliberately unselected.

## Logical design
Broker feed (TBD) -> market data port -> normalization and candle aggregation -> deterministic technical/strategy engine -> analysis orchestration -> final deterministic risk veto -> signals/paper trading -> REST/WebSocket dashboard and optional notifications.

Proposed single Spring Boot modular monolith with React/TypeScript dashboard and Java quantitative logic. A separate adapter is conditional on selected provider. Persistence boundary remains logical until actual storage needs and owner database decision; do not build generic abstractions speculatively.

Modules: marketdata, technical, strategy, risk, analysis/agent, signal, papertrading, backtesting, notification, monitoring/security. Internal bounded events and durable job semantics are proposed; persistence implementation pending. No Redis, Kafka, Kubernetes, microservices or LangGraph initially.

## Data contracts to specify in GT-029
Quotes: instrument/provider, bid, ask, source UTC time, receipt UTC time, optional sequence. Candles: instrument, timeframe, open time, OHLC, completion flag, provenance. Analysis snapshot: immutable input references, data age, strategy version, context age. Signal: BUY/SELL/WAIT, rationale, entry/stop/targets if valid, risk assessment, quote reference, expiry. No provider-specific fields in core contracts unless justified.

## Six runtime roles
Supervisor coordinates snapshot; News and Macro use verified timestamped context and selective AI; Technical computes indicators deterministically; Critical challenges evidence; Risk performs final deterministic veto. Monitor ticks without AI; trigger meaningful events/candle closes, deduplicate jobs, bound concurrency and revalidate price immediately before publishing. Fail closed for required unavailable inputs. No live trading interface.

## Deployment and cost
Local first; cloud only after measured feasibility. Proposed allocations: AI USD 3, future hosting USD 6, reserve USD 1; not approved sub-budgets or verified prices. No paid subscriptions/purchases yet. Local availability depends on PC and network. Market data, licensing, storage and host compatibility remain blockers. Use environment/secret storage, least privilege, no live broker credentials. Review public visibility before sensitive artifacts.

## Review
A2/A9 conceptual recommendation: minimize services and avoid unnecessary adapters. A5/A7 require real data fixtures, cost-aware execution and replay. A8 requires secret isolation, restart recovery and budget verification. Final architecture approval and GT-029 contracts remain pending.
