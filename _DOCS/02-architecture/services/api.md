# API / console backend

## Responsibility

Serve the console and the public API. Authenticates users and CI tokens, enforces
engagement RBAC, manages targets and scope, stores authorizations, and exposes
scan/finding results. It orchestrates work but never talks to a target.

## Owns

- Authentication (sessions, CI tokens) and authorization (RBAC per engagement).
- `engagements`, `targets` (+ scope rules + digest), `authorizations`,
  `audit_events` (append-only).
- Input validation for target/scope/authorization creation.

## Does NOT own

- Opening connections to targets (→ [egress-proxy.md](egress-proxy.md)).
- Scan execution and state machine (→ [orchestrator.md](orchestrator.md)).
- Findings lifecycle (→ [findings.md](findings.md)).

## Interfaces

| Interface | Direction | Contract |
|---|---|---|
| HTTPS `/api/*` | inbound | Console + CI; OpenAPI (TBD) |
| Scan job publish | outbound | To orchestrator/queue |
| Results read | outbound | From findings service |

## Data

| Store | Data | Notes |
|---|---|---|
| Postgres | engagements, targets, scopes, authorizations, audit | tenant-scoped; audit append-only |
| Secret manager | signed-token keys, CI token secrets | never in DB |

## Failure and scaling notes

- Stateless; scale horizontally behind the proxy.
- If the orchestrator is down, scan-create returns 503; reads still work.
- Never falls back to sending requests itself when egress is unavailable.

## Open questions

- [ ] API contract source (OpenAPI-first vs. code-first) — OQ-11.
