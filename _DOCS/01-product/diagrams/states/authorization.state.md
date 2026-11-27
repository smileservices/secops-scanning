---
id: state-authorization
type: state
title: Authorization lifecycle
status: review
version: 0.1.0
updated: 2026-11-27
owners: [owner]
subject: authorization
persisted_in: authorizations.state
initial: Draft
terminal: [Revoked]
related:
  flows: [flow-onboard-target, flow-run-scan]
  sequences: [seq-scope-enforcement]
  code: []
---

# Authorization lifecycle — states

## Purpose

Govern the owner-attested permission to scan a target. A scan may only run while
its authorization is `Active` and its bound scope matches the target scope.

## Diagram

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Active: attest
    Active --> Expired: window_ends
    Active --> Revoked: revoke
    Expired --> Active: renew
    Expired --> Revoked: revoke
    Revoked --> [*]
```

## State dictionary

| State | Meaning | Invariants (always true here) | Visible to user as | Terminal |
| --- | --- | --- | --- | --- |
| Draft | Being prepared | Cannot be used by a scan | "Draft" | no |
| Active | Valid permission | `now ∈ [valid_from, valid_until]`; scope digest set | "Active" | no |
| Expired | Window passed | No scan may start or continue | "Expired" | no |
| Revoked | Withdrawn by owner | No scan may start or continue | "Revoked" | yes |

## Transition table

| From | Event | Guard (must be true) | To | Side effects |
| --- | --- | --- | --- | --- |
| Draft | attest | Owner identity verified; window valid; scope digest set | Active | Audit; scans may start |
| Active | window_ends | Clock passes `valid_until` | Expired | Running scans pause |
| Active | revoke | Owner requests | Revoked | Running scans pause/fail |
| Expired | renew | Owner re-attests; new window | Active | Audit |
| Expired | revoke | Owner requests | Revoked | Audit |

## Illegal transitions

- `Draft -> Active` without an owner attestation — an unattested authorization is
  not permission.
- `Revoked -> *` — revocation is terminal; renewing means creating a new record.
- `* -> Active` with a changed scope but the old digest — the digest binds scope.

## Timeouts and automatic transitions

| From | Trigger | After | To |
| --- | --- | --- | --- |
| Active | window ends | `valid_until` | Expired |
| Expired | no renewal | — | stays Expired (reminder only) |

## Open questions

- [ ] Maximum allowed validity window (OQ-1).
- [ ] Whether revocation requires a reason string.

## Changelog

| Date | Version | Change |
| --- | --- | --- |
| 2026-11-27 | 0.1.0 | Initial draft. |
