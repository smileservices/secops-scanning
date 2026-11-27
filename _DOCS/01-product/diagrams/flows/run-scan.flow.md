---
id: flow-run-scan
type: flow
title: Start and run a scan
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
scope: scanner / scan execution
actors: [security-engineer, console, api, orchestrator, worker, egress-proxy]
entry: Security engineer selects a target and profile, then starts a scan
success: Scan completes and findings (with evidence) are available
related:
  states: [state-scan, state-authorization]
  sequences: [seq-scan-orchestration, seq-scope-enforcement]
  code: []
---

# Start and run a scan

## Purpose

Execute one **Scan** of a **Scan profile** against an authorized, in-scope
target. Preflight re-checks authorization and scope so a scan queued earlier
cannot run after authorization expires.

## Actors and systems

| Actor / system | Role in this flow |
| --- | --- |
| Security engineer | Chooses target + profile, starts/cancels |
| API | Validates request, enforces engagement RBAC |
| Orchestrator | Runs preflight, enqueues work, owns scan state |
| Worker | Crawls, executes checks, verifies candidates |
| Egress proxy | Allows/denies every target request (scope gate) |
| Findings service | Persists verified findings + evidence |

## Diagram

```mermaid
flowchart TD
    IN(["Entry - start scan"]) --> P1["Preflight: auth + scope"]
    P1 --> D1{"Authorization active and in scope?"}
    D1 -- no --> X1["Refuse: 403 with reason"]
    X1 --> OUTERR(["Exit - refused"])
    D1 -- yes --> Q1["Enqueue scan"]
    Q1 --> R1["Crawl in-scope surface"]
    R1 --> C1["Run checks within rate budget"]
    C1 --> V1["Verify candidates"]
    V1 --> D2{"Verified?"}
    D2 -- yes --> FD1["Store finding + evidence"]
    D2 -- no --> OB1["Store observation"]
    FD1 --> OUT(["Exit - completed"])
    OB1 --> OUT
    C1 -. cancel .-> CX(["Exit - cancelled"])
    C1 -. failure .-> ER(["Exit - failed"])
```

## Node dictionary

| ID | Kind | Label | What happens | Owner surface |
| --- | --- | --- | --- | --- |
| IN | entry | Entry - start scan | Engineer selects target + profile, presses Start | `screen-scan-detail` |
| P1 | step | Preflight: auth + scope | Re-validate authorization window and scope digest | orchestrator |
| D1 | decision | Authorization active and in scope? | See decision rules | orchestrator |
| X1 | step | Refuse: 403 with reason | No request leaves the host; reason code returned | API |
| Q1 | step | Enqueue scan | Persist scan `Queued→Preflight`, publish job | orchestrator |
| R1 | step | Crawl in-scope surface | Discover endpoints; every fetch via egress | worker |
| C1 | step | Run checks within rate budget | Non-destructive checks; bounded concurrency | worker |
| V1 | step | Verify candidates | Re-test with confirmation logic | worker |
| D2 | decision | Verified? | Candidate reproducible with evidence? | worker |
| FD1 | step | Store finding + evidence | Append finding + redacted evidence | findings service |
| OB1 | step | Store observation | Append observation (not a finding) | findings service |
| OUT | exit | Exit - completed | Scan `Succeeded`; findings available | — |
| OUTERR | exit | Exit - refused | Nothing requested from target | — |
| CX | exit | Exit - cancelled | In-flight requests drained; `Cancelled` | — |
| ER | exit | Exit - failed | `Failed` with reason; partial evidence retained | — |

Kinds: `entry`, `step`, `decision`, `exit`, `subflow`.

## Decision rules

| Decision | Branch | Condition (explicit) |
| --- | --- | --- |
| D1 | yes | Target `Active`, authorization `Active` and unexpired, profile scope ⊆ target scope (or equal) |
| D1 | no | Any of: target not Active, authorization missing/expired/revoked, scope mismatch, engagement RBAC denies |
| D2 | yes | Confirmation check reproduces the signal and both request+response are captured |
| D2 | no | Signal not reproducible, or evidence incomplete/unredactable |

## Failure paths and edge cases

- **Authorization expires during a scan** — orchestrator pauses; egress denies;
  scan moves to `Failed` with reason `AUTH_EXPIRED`; partial results retained.
- **Target starts redirecting out of scope** — redirect not followed; endpoint
  recorded as `OUT_OF_SCOPE_REDIRECT`.
- **Rate budget exhausted** — scan pauses until the window resets; it does not
  exceed the budget.
- **Worker crash** — scan is resumable from checkpointed crawl/check state.
- **Empty crawl** — scan `Succeeded` with zero endpoints and an explicit note,
  never a silent success.

## Open questions

- [ ] Default concurrency and rate budget per host — OQ-4.
- [ ] Whether partial findings are visible before completion.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
