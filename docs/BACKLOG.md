# Prioritized backlog

Baseline GT-P003 plus GT-030. A1 owns coordination; dependencies are task IDs. Global implementation lock overrides every implementation task. P0 mandatory, P1 important, P2 enhancement, P3 future.

| ID | Task | Owner | Priority | Status | Dependencies / acceptance |
|---|---|---|---|---|---|
| GT-001 | Architecture review | A2/A9 | P0 | IN_REVIEW | Reviewed ADRs and owner approval |
| GT-002 | Market provider evaluation | A2/A5/A8/A9 | P0 | BLOCKED | Owner releases hold; verified feed/cost |
| GT-003 | Project foundation | A3/A8 | P0 | BLOCKED | 001,027; authorized reproducible startup |
| GT-004 | Storage design/migrations | A3 | P0 | BLOCKED | 003,028; integrity tests |
| GT-005 | Market adapter | A3/A5 | P0 | BACKLOG | 002,003; verified quote ingestion |
| GT-006 | Candles/gap recovery | A5 | P0 | BACKLOG | 005; OHLC/recovery fixtures |
| GT-007 | REST/WebSocket | A3 | P0 | BACKLOG | 006; API contract tests |
| GT-008 | Live dashboard | A4 | P0 | BACKLOG | 007; live chart/freshness |
| GT-009 | Indicators | A5 | P0 | BACKLOG | 006; independent fixtures |
| GT-010 | Structure/strategy | A5 | P0 | BACKLOG | 009; explainable replay |
| GT-011 | Risk/sizing | A3/A5 | P0 | BACKLOG | 005,010; deterministic veto tests |
| GT-012 | Agent orchestration | A6 | P0 | BACKLOG | 010,011; traceable bounded workflow |
| GT-013 | Agent dashboard | A4 | P0 | BACKLOG | 012; truthful status |
| GT-014 | AI usage monitoring | A3/A6 | P0 | BACKLOG | 012,023; reconciled usage |
| GT-015 | News/macro | A6 | P1 | BACKLOG | 012; provenance/freshness |
| GT-016 | Telegram alerts | A3 | P1 | BACKLOG | 012; deduplicated delivery |
| GT-017 | Backtesting | A5/A7 | P0 | BACKLOG | 010,011; no look-ahead, costs |
| GT-018 | Paper trading | A3/A5 | P0 | BACKLOG | 011,010; simulated fills only |
| GT-019 | Security/resilience/tests | A7/A8 | P0 | BACKLOG | MVP tasks; evidence of passing gates |
| GT-020 | Local deployment/docs | A1/A8 | P0 | BACKLOG | 019; reproducible release |
| GT-021 | Performance analytics | A4/A5 | P2 | BACKLOG | 018; reconciled metrics |
| GT-022 | Distributed architecture review | A2 | P3 | BACKLOG | 020; measured justification |
| GT-023 | Budget and spending limits | A1/A6/A8 | P0 | READY | Cost assumptions and cap design |
| GT-024 | Hybrid feasibility | A2/A8 | P1 | READY | Planning only; verified host/data cost before purchase |
| GT-025 | Restart/offline recovery | A3/A7 | P0 | BACKLOG | 005,006; restart tests |
| GT-026 | AI degraded-mode tests | A6/A7 | P0 | BACKLOG | 012,014; exhaustion/failure tests |
| GT-027 | GitHub assessment | A1/A8 | P0 | COMPLETED | Repo access, empty branches verified before bootstrap |
| GT-028 | Database selection | A2/A3 | P0 | BLOCKED | Owner releases hold; documented decision |
| GT-029 | Provider-independent contracts | A2/A9 | P0 | READY | Architecture specifications only; no code |
| GT-030 | Documentation bootstrap | A1/A2/A7/A8/A9 | P0 | COMPLETED | Eight Markdown files committed and read-back verified |
| GT-031 | Project management setup | A1/A7/A8/A9 | P0 | BLOCKED | 027,030; 30 original issues and labels verified; native board/milestones unavailable; automatic run unverified |

Next: GT-029, planning only; no provider/database evaluation until released. GT-030: all eight initial Markdown files committed and read back on main.

## Issue tracking
Each GT-001 through GT-031 maps to the corresponding issue number #1 through #31. [Issues](https://github.com/Khiev/aurum-ai/issues) mirror approved task status using status, priority, agent and milestone labels. Preserve task IDs; reconcile conflicts rather than overwrite concurrent edits. Native Projects and native Milestones are not configured; phase labels are the fallback.
