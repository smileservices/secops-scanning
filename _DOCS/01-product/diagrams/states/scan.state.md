---
id: state-scan
type: state
title: Scan lifecycle
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
subject: scan
persisted_in: scans.state
initial: Queued
terminal: [Succeeded, Failed, Cancelled]
related:
  flows: [flow-run-scan, flow-ci-scan]
  sequences: [seq-scan-orchestration]
  code: []
---

# Scan lifecycle — states

## Purpose

Govern one execution of a scan profile against a target, from enqueue to a
terminal outcome, so progress, cancellation, and resume are unambiguous.

## Diagram

```mermaid
stateDiagram-v2
    [*] --> Queued
    Queued --> Preflight: dequeue
    Preflight --> Queued: requeue
    Preflight --> Running: authorize_ok
    Preflight --> Failed: refuse
    Running --> Paused: auth_expired
    Running --> Paused: rate_limit
    Paused --> Running: resume
    Paused --> Failed: cannot_resume
    Running --> Succeeded: complete
    Running --> Failed: error
    Queued --> Cancelled: cancel
    Running --> Cancelled: cancel
    Paused --> Cancelled: cancel
    Succeeded --> [*]
    Failed --> [*]
    Cancelled --> [*]
```

## State dictionary

| State | Meaning | Invariants (always true here) | Visible to user as | Terminal |
| --- | --- | --- | --- | --- |
| Queued | Accepted, waiting for a worker | No request has been sent to the target | "Queued" | no |
| Preflight | Re-checking authorization + scope | No target request until allow | "Starting" | no |
| Running | Crawling/checking within scope | Every request passes egress scope check | "Running" | no |
| Paused | Temporarily stopped (auth/rate) | No request is sent while paused | "Paused — reason" | no |
| Succeeded | Completed | Findings/observations persisted | "Completed" | yes |
| Failed | Stopped with error | Reason code recorded; partial evidence retained | "Failed — reason" | yes |
| Cancelled | Stopped on request | In-flight requests drained | "Cancelled" | yes |

## Transition table

| From | Event | Guard (must be true) | To | Side effects |
| --- | --- | --- | --- | --- |
| Queued | dequeue | Worker available | Preflight | Audit: scan started |
| Preflight | authorize_ok | Authorization active + scope covers target | Running | Audit: requests allowed |
| Preflight | requeue | Worker lost before first request | Queued | — |
| Preflight | refuse | Auth missing/expired/scope mismatch | Failed | Reason code; audit |
| Running | auth_expired | Authorization expired mid-scan | Paused | Egress denies; audit |
| Running | rate_limit | Budget exhausted for host window | Paused | Resume at window reset |
| Paused | resume | Auth active again and/or budget reset | Running | Audit: resumed |
| Paused | cannot_resume | Authorization revoked / unrecoverable | Failed | Reason code |
| Running | complete | Crawl + checks + verify finished | Succeeded | Findings/observations persisted |
| Running | error | Unrecoverable worker/egress error | Failed | Reason code; partial retained |
| Queued | cancel | Actor may cancel | Cancelled | Audit |
| Running | cancel | Actor may cancel | Cancelled | Drain in-flight |
| Paused | cancel | Actor may cancel | Cancelled | Audit |

## Illegal transitions

- `Queued -> Running` — must pass preflight; skipping it is a scope defect.
- `Running -> Succeeded` without `complete` — a scan cannot succeed while work
  remains.
- `* -> Running` from a terminal state — terminal is terminal; start a new scan.
- `Paused -> Succeeded` — a paused scan has not completed.

## Timeouts and automatic transitions

| From | Trigger | After | To |
| --- | --- | --- | --- |
| Preflight | no worker picks up | 10 min | Queued |
| Running | no progress (heartbeat lost) | 5 min | Failed |
| Paused | auth still expired | validity hard-stop | Failed |

## Open questions

- [ ] Should `Paused` be visible as a distinct UI state or folded into "Running"?

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
