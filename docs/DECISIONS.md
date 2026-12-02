# Architecture decision register

Status distinctions: owner-approved constraints, conceptual recommendations and pending selections. No conceptual recommendation authorizes implementation.

| ID | Decision | Status |
|---|---|---|
| ADR-001 | Modular monolith | Conceptually accepted |
| ADR-002 | Broker-backed market data preferred | Conditional; provider on hold |
| ADR-003 | Java quantitative engine initially | Proposed/ conceptually accepted |
| ADR-004 | Database and persistence technology | ON HOLD; supersedes PostgreSQL selection |
| ADR-005 | Event-driven analysis | Conceptually accepted |
| ADR-006 | Deterministic risk veto | Conceptually accepted |
| ADR-007 | Lightweight orchestration | Conceptually accepted |
| ADR-008 | Paper trading only | Owner approved |
| ADR-009 | Docker Compose portability | Conditional |
| ADR-010 | Specific market provider | ON HOLD |
| ADR-011 | USD 10/month budget | Owner approved |
| ADR-012 | Local-first hybrid deployment | Owner approved |
| ADR-013 | Selective budget-limited AI | Proposed |
| ADR-014 | Incremental MVP releases | Proposed |
| ADR-015 | AI-independent core technical engine | Conceptually accepted |
| ADR-016 | Khiev/aurum-ai shared repository | Owner provided; access verified |
| ADR-017 | Monorepo and short-lived branches | Proposed; initial docs bootstrap on main only |
| ADR-018 | Documentation-only GT-030 | Owner approved |

Database and market data research/selection remain paused; do not infer approval from earlier candidate lists. Avoid speculative abstractions. Repository visibility currently public; private recommended but no settings changes authorized.
