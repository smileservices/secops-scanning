# Scan orchestrator

## Responsibility

Own the **scan state machine**. On a request, run preflight (authorization +
scope + RBAC), persist the scan, enqueue work, track progress, and drive the scan
to a terminal state including pause/cancel/resume.

## Owns

- `scans` table and its state machine (`state-scan`).
- Preflight decisions and reason codes.
- Checkpointing/resume of in-progress scans.
- Cancellation (drains in-flight work through the worker).

## Does NOT own

- The actual requests to a target (→ worker + egress).
- Authorization *content* (→ API owns the record; orchestrator only reads it).
- Findings persistence (→ findings service).

## Interfaces

| Interface | Direction | Contract |
|---|---|---|
| Start/pause/cancel scan | inbound (from API) | Internal API/queue |
| Enqueue scan job | outbound | Queue message `{scan_id}` (opaque, no secrets) |
| Progress/checkpoints | inbound (from worker) | Idempotent updates |

## Data

| Store | Data | Notes |
|---|---|---|
| Postgres | scans, checkpoints | tenant-scoped |
| Queue | scan jobs | no credentials in the message |

## Failure and scaling notes

- Preflight is **fail-closed**: if authorization or scope cannot be read, refuse.
- Re-queue on worker loss; idempotent by `scan_id`.
- If authorization expires mid-scan, transition to `Paused` and instruct egress
  to deny until resumed.

## Open questions

- [ ] Exactly-once vs. at-least-once job semantics — OQ-7.
