# Findings service

## Responsibility

Persist and serve **findings**, **observations**, and **evidence**. Owns the
finding lifecycle (`state-finding`), redaction-at-write, evidence integrity, and
triage audit.

## Owns

- `findings`, `observations`, `evidence` (append-only).
- Evidence redaction and content hashing; object-store writes/reads.
- Finding fingerprint/dedupe across scans.
- Triage transitions and their audit events.

## Does NOT own

- Verification decisions (→ worker produces verified candidates).
- Evidence *transport* to targets (→ egress).
- Authorization/scope (→ API / egress).

## Interfaces

| Interface | Direction | Contract |
|---|---|---|
| Create finding/observation/evidence | inbound (from worker) | `{scan_id, check_id, endpoint, evidence}` |
| List/detail | inbound (from API) | tenant-scoped |
| Triage | inbound (from API) | lifecycle transition + rationale |
| Evidence read | internal | short-lived, tenant-scoped URL |

## Data

| Store | Data | Notes |
|---|---|---|
| Postgres | findings, observations, evidence metadata | tenant-scoped; append-only |
| Object store | evidence blobs | encrypted, immutable, content-hashed |

## Failure and scaling notes

- If evidence cannot be redacted, **withhold the finding** and record the failure.
- Evidence reads are mediated; no direct public bucket access.

## Open questions

- [ ] Fingerprint/dedupe strategy — OQ-5.
- [ ] Retention vs. storage cost — OQ-9.
