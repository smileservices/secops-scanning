---
id: flow-ci-scan
type: flow
title: Gate CI on a scan
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
scope: scanner / CI integration
actors: [ci-system, api, orchestrator]
entry: CI pipeline job calls the scan API with a scoped token
success: Pipeline passes or fails deterministically on the severity gate
related:
  states: [state-scan]
  sequences: [seq-scan-orchestration]
  code: []
---

# Gate CI on a scan

## Purpose

Let a pipeline trigger a scan against an already-authorized target and fail the
build deterministically when a finding meets or exceeds the configured severity.
The CI actor cannot widen scope or edit authorization.

## Actors and systems

| Actor / system | Role in this flow |
| --- | --- |
| CI system | Authenticates with a scoped token; triggers and polls |
| API | Validates token scope; starts scan; returns gate result |
| Orchestrator | Runs the scan under the same preflight as the console |
| Findings service | Supplies the severity result for the gate |

## Diagram

```mermaid
flowchart TD
    IN(["Entry - CI job starts"]) --> A1["Authenticate scoped token"]
    A1 --> D1{"Token valid for engagement?"}
    D1 -- no --> E1["Exit - auth error"]
    E1 --> OUTERR(["Exit - pipeline fails"])
    D1 -- yes --> A2["POST scan with profile + gate"]
    A2 --> D2{"Preflight passes?"}
    D2 -- no --> E2["Return 403 + reason"]
    E2 --> OUTERR
    D2 -- yes --> S1["Run scan"]
    S1 --> S2["Poll status"]
    S2 --> D3{"Completed?"}
    D3 -- no --> W1["Wait / backoff"] 
    W1 --> S2
    D3 -- yes --> G1["Evaluate severity gate"]
    G1 --> D4{"Finding ≥ threshold?"}
    D4 -- yes --> F1["Exit code 1 + report"]
    F1 --> OUTF(["Exit - pipeline fails"])
    D4 -- no --> P1["Exit code 0 + report"]
    P1 --> OUTP(["Exit - pipeline passes"])
```

## Node dictionary

| ID | Kind | Label | What happens | Owner surface |
| --- | --- | --- | --- | --- |
| IN | entry | Entry - CI job starts | Pipeline runs the scan step | CI config |
| A1 | step | Authenticate scoped token | Token limited to engagement + start-scan | API |
| D1 | decision | Token valid for engagement? | Signature/expiry/scope checked | API |
| A2 | step | POST scan with profile + gate | Request includes severity threshold | API |
| D2 | decision | Preflight passes? | Same authorization + scope preflight | orchestrator |
| S1 | step | Run scan | Normal scan lifecycle | orchestrator |
| S2 | step | Poll status | `GET /scans/{id}` with backoff | API |
| D3 | decision | Completed? | Terminal scan state reached | API |
| G1 | step | Evaluate severity gate | Max open finding severity vs threshold | findings service |
| D4 | decision | Finding ≥ threshold? | Compare against configured gate | findings service |
| OUTF | exit | Exit - pipeline fails | Exit code 1, machine-readable report | — |
| OUTP | exit | Exit - pipeline passes | Exit code 0, report attached | — |
| OUTERR | exit | Exit - pipeline fails | Auth/preflight error, no scan | — |

Kinds: `entry`, `step`, `decision`, `exit`, `subflow`.

## Decision rules

| Decision | Branch | Condition (explicit) |
| --- | --- | --- |
| D1 | yes | Token unexpired, engagement matches, scope includes `scan:start` |
| D1 | no | Expired, wrong engagement, or missing scope |
| D2 | yes | Same conditions as `flow-run-scan` D1 |
| D3 | yes | Scan state ∈ {Succeeded, Failed, Cancelled} |
| D4 | yes | Any open finding severity ≥ gate threshold |

## Failure paths and edge cases

- **Scan does not complete within the job timeout** — CI fails with
  `scan-timeout`, not a success; the scan may continue server-side.
- **Scoped token tries to widen scope** — 403; audited.
- **Gate on a failed scan** — fails closed (treat `Failed` as gate failure unless
  policy says otherwise).
- **No authorization** — 403 before any request to target; pipeline fails safely.

## Open questions

- [ ] Whether CI can wait synchronously or must use webhooks — OQ-6.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
