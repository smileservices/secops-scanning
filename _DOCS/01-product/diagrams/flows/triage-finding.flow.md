---
id: flow-triage-finding
type: flow
title: Triage a finding
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
scope: scanner / findings
actors: [security-engineer, reviewer, console, api, findings-service]
entry: Engineer opens a finding from the dashboard or a scan
success: Finding reaches a decided state with rationale recorded
related:
  states: [state-finding]
  sequences: []
  code: []
---

# Triage a finding

## Purpose

Decide what a verified **Finding** means: confirm it, mark a false positive,
accept the risk, and track remediation to closure. Every decision is recorded
with an actor and rationale; the evidence stays attached.

## Actors and systems

| Actor / system | Role in this flow |
| --- | --- |
| Security engineer | Reviews evidence, proposes triage |
| Reviewer | Confirms high-severity triage (four-eyes) |
| Console | Renders evidence + actions |
| Findings service | Persists lifecycle changes + audit |

## Diagram

```mermaid
flowchart TD
    IN(["Entry - open finding"]) --> R1["Review evidence"]
    R1 --> D1{"Evidence sufficient?"}
    D1 -- no --> RP1["Re-open as observation"]
    RP1 --> OBS(["Exit - not a finding"])
    D1 -- yes --> D2{"Real issue?"}
    D2 -- no --> FP["Mark false positive"]
    FP --> OUTFP(["Exit - false positive"])
    D2 -- yes --> D3{"Exploitable impact?"}
    D3 -- accepted --> AR["Accept risk with owner sign-off"]
    AR --> OUTAR(["Exit - accepted risk"])
    D3 -- yes --> CF["Confirm finding"]
    CF --> D4{"Requires reviewer approval?"}
    D4 -- yes --> RV["Reviewer approves"]
    D4 -- no --> REM["Track remediation"]
    RV --> REM
    REM --> VF["Verify fix on next scan"]
    VF --> OUT(["Exit - remediated and verified"])
```

## Node dictionary

| ID | Kind | Label | What happens | Owner surface |
| --- | --- | --- | --- | --- |
| IN | entry | Entry - open finding | Engineer opens a finding | `screen-finding-detail` |
| R1 | step | Review evidence | Renders redacted request/response, replay link | `screen-finding-detail` |
| D1 | decision | Evidence sufficient? | Evidence present, complete, and replayable | findings service |
| RP1 | step | Re-open as observation | Downgrade; record reason | findings service |
| D2 | decision | Real issue? | Matches check semantics and target behaviour | reviewer |
| FP | step | Mark false positive | Record rationale + actor | findings service |
| D3 | decision | Exploitable impact? | Severity/impact assessed | reviewer |
| AR | step | Accept risk with owner sign-off | Requires engagement owner | findings service |
| CF | step | Confirm finding | State → Confirmed | findings service |
| D4 | decision | Requires reviewer approval? | Severity ≥ High or policy says so | policy |
| RV | step | Reviewer approves | Four-eyes approval recorded | findings service |
| REM | step | Track remediation | State → Remediating; ticket ref optional | findings service |
| VF | step | Verify fix on next scan | New evidence shows issue gone | findings service |
| OUT | exit | Exit - remediated and verified | State → Closed | — |
| OUTFP | exit | Exit - false positive | Terminal, audited | — |
| OUTAR | exit | Exit - accepted risk | Terminal until re-reviewed | — |
| OBS | exit | Exit - not a finding | Candidate retained as observation | — |

Kinds: `entry`, `step`, `decision`, `exit`, `subflow`.

## Decision rules

| Decision | Branch | Condition (explicit) |
| --- | --- | --- |
| D1 | yes | Evidence id resolves, request+response present, redaction applied |
| D1 | no | Evidence missing/incomplete or cannot be redacted |
| D2 | yes | Behaviour reproducible and matches the check's claim |
| D2 | no | Not reproducible or explained by intended target behaviour |
| D3 | accepted | Engagement owner signs off `accepted-risk` with expiry |
| D3 | yes | Impact confirmed by reviewer |
| D4 | yes | Severity ∈ {High, Critical} or engagement policy requires it |

## Failure paths and edge cases

- **Evidence contains a secret** — triage is blocked; evidence is re-redacted,
  never silently shown.
- **Finding disputed by target owner** — requires reviewer; decision + rationale
  recorded; evidence is the arbiter.
- **Fix cannot be verified** — remains `Remediating`; never auto-closed.
- **Duplicate finding on re-scan** — merged by fingerprint; lifecycle preserved.

## Open questions

- [ ] Finding fingerprint strategy (dedupe across scans) — OQ-5.
- [ ] Whether accepted-risk expires automatically.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
