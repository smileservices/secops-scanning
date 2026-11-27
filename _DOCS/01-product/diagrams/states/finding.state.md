---
id: state-finding
type: state
title: Finding lifecycle
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
subject: finding
persisted_in: findings.state
initial: New
terminal: [Closed, FalsePositive, AcceptedRisk]
related:
  flows: [flow-triage-finding]
  sequences: []
  code: []
---

# Finding lifecycle — states

## Purpose

Govern a verified finding from creation through triage and remediation to a
terminal decision, so that status is honest and every change is audited.

## Diagram

```mermaid
stateDiagram-v2
    [*] --> New
    New --> Triaged: triage
    Triaged --> Confirmed: confirm
    Triaged --> FalsePositive: mark_false_positive
    Triaged --> AcceptedRisk: accept_risk
    Confirmed --> Remediating: start_fix
    Remediating --> Verified: fix_verified
    Verified --> Closed: close
    Confirmed --> AcceptedRisk: accept_risk
    FalsePositive --> [*]
    AcceptedRisk --> [*]
    Closed --> [*]
```

## State dictionary

| State | Meaning | Invariants (always true here) | Visible to user as | Terminal |
| --- | --- | --- | --- | --- |
| New | Verified, not yet reviewed | Evidence attached | "New" | no |
| Triaged | Reviewed, decision in progress | Rationale recorded | "Triaged" | no |
| Confirmed | Accepted as real | Severity + location fixed | "Confirmed" | no |
| Remediating | Fix in progress | Ticket/ref recorded | "Remediating" | no |
| Verified | Fix observed by a later scan | New evidence shows gone | "Fix verified" | no |
| Closed | Remediated and verified | Evidence of absence recorded | "Closed" | yes |
| FalsePositive | Not a real issue | Rationale + actor recorded | "False positive" | yes |
| AcceptedRisk | Real but accepted | Owner sign-off + expiry | "Accepted risk" | yes |

## Transition table

| From | Event | Guard (must be true) | To | Side effects |
| --- | --- | --- | --- | --- |
| New | triage | Actor is engagement member | Triaged | Audit: triager, note |
| Triaged | confirm | Evidence sufficient | Confirmed | Audit |
| Triaged | mark_false_positive | Rationale present | FalsePositive | Audit; evidence retained |
| Triaged | accept_risk | Engagement owner sign-off | AcceptedRisk | Audit; expiry set |
| Confirmed | start_fix | — | Remediating | Audit |
| Remediating | fix_verified | Later scan shows issue absent | Verified | New evidence linked |
| Verified | close | Evidence of absence stored | Closed | Audit |
| Confirmed | accept_risk | Owner sign-off | AcceptedRisk | Audit; expiry set |

## Illegal transitions

- `New -> Closed` — must be triaged first.
- `FalsePositive -> *` — terminal; reopen as a new finding in a new scan if
  evidence changes.
- `Verified -> Confirmed` — verification is forward-only; a regression is a new
  finding.
- `AcceptedRisk -> Closed` without a fresh review — accepted risk is terminal
  until its expiry triggers re-review.

## Timeouts and automatic transitions

| From | Trigger | After | To |
| --- | --- | --- | --- |
| AcceptedRisk | expiry reached | expiry date | Re-review (new finding state) |
| New | no triage | 30 days | unchanged, surfaced as overdue |

## Open questions

- [ ] Dedupe/fingerprint across scans (OQ-5).
- [ ] Auto-expiry behaviour for `AcceptedRisk`.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
