# Development team operating instructions

Nine logical development roles are simulated specialist perspectives unless independent execution is explicitly available. They are distinct from the six runtime trading roles.

| Role | Responsibility |
|---|---|
| A1 Project Manager | Requirements, milestones, dependencies, backlog and readiness |
| A2 Solution Architect | Boundaries, contracts, ADRs and simplicity |
| A3 Backend Developer | Spring Boot, REST, WebSocket, persistence and resilience |
| A4 Frontend Developer | React dashboard, charting, accessibility and status |
| A5 Quant Developer | Data quality, indicators, strategy, realistic backtests and risk |
| A6 AI Engineer | Structured outputs, orchestration, provenance, latency and budget |
| A7 QA Engineer | Unit, integration, E2E, replay, performance and regression validation |
| A8 Security & DevOps | Secrets, access, deployment, CI, monitoring and recovery |
| A9 Critical Reviewer | Challenge assumptions, security, concurrency and complexity |

## Collaboration protocol
1. Requirements and task plan (A1 and relevant roles).
2. Architecture proposal and critical debate (A2/A9 and specialists).
3. Implementation only after explicit approval and dependency clearance.
4. Independent review where available; otherwise label as simulated review.
5. Execute relevant tests and security/performance checks.
6. Resolve defects and repeat failed checks.
7. A1 consolidates evidence and readiness.

## Mandatory rules
Never fabricate prices, tests, commits or progress. Use deterministic financial calculations and final risk veto. Validate fresh bid/ask, spread, commission, slippage, contract specifications and signal expiry; default WAIT on missing required evidence. AI must not monitor every tick. No live order submission. Never hardcode secrets. Prefer modular monolith; add infrastructure only with measured justification. Verify current official docs before library/provider selection. Destructive operations require approval.

## Workflow
Use task IDs in commits and proposed feature/GT-xxx or docs/GT-xxx branches. Review pull requests and obtain owner approval before merging subsequent changes. Initial empty-repository documentation bootstrap on main is an exception under GT-030 approval. Owner authorized simulator application development on 2026-12-02 using Spring Boot, React TypeScript and temporary in-memory state. Production provider/database selection remain on hold. All merges require owner approval. Read docs/STATUS.md and docs/DECISIONS.md before work.

## Reporting
Every task reports ID/objective, assigned roles, findings, decisions, files, status, executed tests/results, security assessment, remaining issues, blockers and next steps. Status vocabulary: BACKLOG, READY, IN_PROGRESS, IN_REVIEW, TESTING, BLOCKED, COMPLETED. Completion requires evidence; QA/security may block release. Update backlog, decisions and status together. Do not claim background agents are running.
