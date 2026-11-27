---
id: screen-finding-detail
type: screen
title: Finding detail
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
route: /findings/{id}
area: dashboard
related:
  flows: [flow-triage-finding]
  states: [state-finding]
  sequences: []
  code: []
---

# Finding detail — screen

## Purpose

Render a verified finding with its evidence and remediation so an engineer can
understand, reproduce, and triage it — and record a decision with an audit trail.

## Layout

- **Header**: title, severity, confidence, target, endpoint, state badge.
- **Summary**: what the check proves, impact, CWE/OWASP mapping.
- **Evidence viewer**: redacted request/response pair, diff highlight, replay
  affordance (only if a safe replay is possible).
- **Remediation**: fix guidance, references.
- **Triage panel**: actions and rationale field.

## Copy

| Element | Copy (placeholder form) | Pinned |
| --- | --- | --- |
| Evidence notice | Evidence is redacted. Credentials and session data are never shown. | yes (safety) |
| Unverified notice | This candidate was not verified and is not shown as a finding. | yes (truth) |
| Severity label | {severity} ({confidence} confidence) | no |
| Triage rationale | Required: explain this decision. | no |
| Accepted risk warning | Accepting risk requires engagement owner sign-off and expires {date}. | yes |

## Actions

| Action | Trigger | Result |
| --- | --- | --- |
| Confirm | Button | `Triaged → Confirmed` |
| False positive | Button + rationale | `Triaged → FalsePositive` |
| Accept risk | Owner only + rationale | `Triaged/Confirmed → AcceptedRisk` |
| Start fix | Button | `Confirmed → Remediating` |
| Copy evidence | Button | Copies redacted curl |

## Validation

- Rationale is required for false-positive and accepted-risk.
- Accept-risk requires owner authority (server-enforced).
- Evidence cannot be viewed until redaction has run (fail closed).

## Navigation outcomes

| Outcome | Trigger | Next screen / exit |
| --- | --- | --- |
| Back to scan | Breadcrumb | `screen-scan-detail` |
| Next finding | Prev/next | sibling finding |
| Decided | Triage action saved | stays, state updated |

## Edge cases

- **Evidence contains a secret** — the viewer refuses and flags the finding for
  re-redaction; it is never displayed raw.
- **Finding disputed** — reviewer approval required for High/Critical before
  closing.
- **Duplicate** — links to the canonical finding.

## Open questions

- [ ] Safe replay: manual vs sandboxed re-request (OQ-8).

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
