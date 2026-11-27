---
id: screen-target-new
type: screen
title: New target + authorization
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
route: /targets/new
area: dashboard
related:
  flows: [flow-onboard-target]
  states: [state-authorization]
  sequences: [seq-scope-enforcement]
  code: []
---

# New target + authorization — screen

## Purpose

Capture a target's seed URLs, its scope allow-list, and an owner-attested
authorization, then validate reachability inside scope. This is the only screen
that creates the permission a scan later relies on.

## Layout

- **Section: Identity** — target name, description, tags.
- **Section: Seeds** — one or more seed URLs.
- **Section: Scope** — allow rules: scheme, host, port, path prefix, methods.
  A visible "deny by default" note.
- **Section: Authorization** — attestation checkbox, validity window,
  authorization reference/artifact, scope digest preview (read-only).
- **Section: Review** — summary + Activate action.

## Copy

| Element | Copy (placeholder form) | Pinned |
| --- | --- | --- |
| Scope note | Only URLs matching these rules will ever be requested. Everything else is denied. | yes (safety) |
| Attestation | I confirm I am authorized to test this target within the scope above. | yes (legal) |
| Digest label | Authorization is bound to scope digest {digest}. | yes (safety) |
| Blocked reason | Authorization is not active or does not cover the scope. | yes (safety) |
| Unverified note | Target saved but not reachable in scope. No scans can run. | no |

## Actions

| Action | Trigger | Result |
| --- | --- | --- |
| Add seed | Button | Append a seed URL row |
| Add scope rule | Button | Append an allow rule |
| Preview digest | Automatic | Recompute scope digest |
| Activate | Submit | Run `flow-onboard-target` |

## Validation

- At least one seed and one scope rule.
- Every scope rule parses; seed URLs match at least one rule.
- Client-side checks are convenience only; API re-validates and computes the
  authoritative digest.

## Navigation outcomes

| Outcome | Trigger | Next screen / exit |
| --- | --- | --- |
| Activated | Preflight + probe pass | `screen-dashboard` |
| Saved unverified | Probe fails in-scope | Target detail with warning |
| Blocked | Auth invalid | Stay, show reason |

## Edge cases

- **Private/loopback seed** — blocked unless dev flag + explicit authorization.
- **Overlapping rules** — later, more specific rules do not override a deny.
- **Expired window chosen** — validation rejects a window ending in the past.
- **Scope changed after authorization** — digest mismatch blocks activation.

## Open questions

- [ ] Authorization artifact format (OQ-1).

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
