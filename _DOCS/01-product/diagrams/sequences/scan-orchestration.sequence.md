---
id: seq-scan-orchestration
type: sequence
title: Orchestrate one scan
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
trigger: POST /targets/{id}/scans
participants: [client, api, orchestrator, worker, egress, target, findings, db]
sync: mixed
idempotent: yes
related:
  flows: [flow-run-scan, flow-ci-scan]
  states: [state-scan, state-authorization]
  code: []
---

# Orchestrate one scan — sequence

## Purpose

Pin the contract for starting and running one scan: preflight, the single egress
path to the target, verification, and persistence. It shows exactly where
authorization and scope are enforced.

## Diagram

```mermaid
sequenceDiagram
    autonumber
    actor C as Client
    participant A as API
    participant O as Orchestrator
    participant D as Database
    participant W as Worker
    participant E as Egress Proxy
    participant T as Target
    participant F as Findings

    C->>A: POST /targets/{id}/scans
    A->>A: validate token + RBAC
    A->>O: start scan(profile)
    O->>D: load target + authorization + scope
    O->>O: preflight
    alt preflight fails
        O-->>A: refuse(reason)
        A-->>C: 403 + reason
    else preflight ok
        O->>D: persist scan = Queued
        O->>W: enqueue scan job
        W->>E: GET https://target/...
        E->>E: scope check
        alt out of scope
            E-->>W: deny(reason)
            W->>F: observation(OOS)
        else in scope
            E->>T: request
            T-->>E: response
            E-->>W: response(redacted)
            W->>W: verify candidate
            W->>F: finding + evidence | observation
        end
        W-->>O: progress/checkpoint
        O->>D: scan = Succeeded
        A-->>C: result (poll or webhook)
    end
```

## Participants

| Alias | Name | Kind | Responsibility |
| --- | --- | --- | --- |
| C | Client | actor | Engineer or CI triggering the scan |
| A | API | service | Auth/RBAC, request validation, result |
| O | Orchestrator | service | Preflight, scan state, scheduling |
| D | Database | store | Targets, authorizations, scans, findings |
| W | Worker | service | Crawl, checks, verification |
| E | Egress Proxy | service | **Only** component that opens target connections; scope gate |
| T | Target | external | The scanned application |
| F | Findings service | service | Persist findings/evidence/observations |

## Step contract

| # | From → To | Message | Payload / shape | Notes |
| --- | --- | --- | --- | --- |
| 1 | C → A | POST /targets/{id}/scans | `{profile_id, gate?}` | Bearer token |
| 2 | A → A | validate token + RBAC | — | Engagement scope `scan:start` |
| 3 | A → O | start scan(profile) | `{target_id, profile_id}` | Idempotency key |
| 4 | O → D | load target + auth + scope | — | Read scope digest |
| 5 | O → O | preflight | — | Authorization active + scope match |
| 6 | O → D | persist scan = Queued | — | On success |
| 7 | O → W | enqueue scan job | `{scan_id}` | Queue message is opaque |
| 8 | W → E | request(method,url) | redacted headers | Never a direct socket |
| 9 | E → E | scope check | — | Deny-by-default |
| 10 | E → T | request | — | Only egress may reach T |
| 11 | T → E | response | — | Captured for evidence |
| 12 | E → W | response(redacted) | — | Secrets stripped |
| 13 | W → F | finding + evidence or observation | `{check_id, endpoint, evidence}` | Verified only |
| 14 | O → D | scan = Succeeded | — | Terminal |
| 15 | A → C | result | `{scan_id, gate}` | Poll or webhook |

## Failure modes

| Step | Failure | Response | Retry / recovery |
| --- | --- | --- | --- |
| 2 | Token invalid/expired | 401 | Client refreshes token |
| 5 | Auth expired / scope mismatch | 403 + reason | Owner renews authorization |
| 7 | Queue unavailable | 503 | Retry with backoff; idempotency key |
| 9 | Out of scope | observation(OOS) | Never retried; logged |
| 10 | Target timeout/5xx | Recorded on endpoint | Bounded retries; respects budget |
| 13 | Evidence cannot be redacted | Finding withheld | Fail check, log reason |

## Non-functional notes

- **Timeouts** — per request budget in the scan profile; global job timeout in CI.
- **Retries** — safe/idempotent GETs only; never blindly retry mutating checks.
- **Auth** — every step 1–4 is server-side; egress enforces scope regardless of
  what the worker asks for.

## Open questions

- [ ] Queue technology and at-least-once semantics (OQ-7).
- [ ] Webhook vs polling for CI completion (OQ-6).

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
