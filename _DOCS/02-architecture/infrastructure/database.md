# Database

Operational detail for the scanner's relational store. The decision to use
Postgres is recorded as an ADR when accepted; this file covers how it is used.

## Engine

- Postgres 16.
- One database for the scanner control plane; one role per service (API,
  orchestrator, worker, findings) with least privilege.

## Core tables (logical)

| Table | Owner service | Notes |
|---|---|---|
| `engagements` | API | Tenant boundary. |
| `targets` | API | Scope stored as structured rules + digest. |
| `authorizations` | API | Append-only; `state`, window, scope digest, attestation. |
| `scans` | Orchestrator | State machine; resumable checkpoints. |
| `scan_requests` | Orchestrator | Audit of scope decisions? (see egress) |
| `findings` | Findings | Append-only; `state`, severity, CWE. |
| `observations` | Findings | Unverified candidates. |
| `evidence` | Findings | Pointer to object store + content hash + redaction status. |
| `audit_events` | API | Append-only. Never contains secrets. |
| `credentials_meta` | API | Secret-manager path only; **never** the secret value. |

## Tenant isolation

- Every table that holds tenant data carries `engagement_id`.
- Query paths are enforced at the repository layer; no ad-hoc cross-engagement
  joins.
- Row-level security is considered a defense-in-depth layer, not the only gate.

## Migrations and backups

- All schema changes go through the single versioned migration tool.
- Migrations touching evidence, credentials, or findings state their privacy and
  irreversibility impact in a comment.
- Backups are encrypted; restore is exercised (see `05-operations/`).

## Open questions

- [ ] Row-level security vs. repository-only enforcement — OQ-10.
