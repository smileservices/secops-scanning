# Authorization records

The authorization record is the **lawful basis** and **safety gate** for
contacting a target. This document defines what a valid record contains and how
it is evidenced and audited. Enforcement lives in ADR-0001 and the egress proxy.

## A valid authorization contains

| Field | Meaning | Enforced where |
|---|---|---|
| `engagement_id` | Tenant that owns the target | API, every query |
| `target_id` | Exact target | API, egress |
| `scope_digest` | Hash of the exact scope rules | API (activation), egress (per request) |
| `valid_from` / `valid_until` | Window during which scanning is permitted | Preflight + egress |
| `attested_by` | Identity of the owner who granted permission | API, audit |
| `attested_at` | When | Audit |
| `artifact` | Signed record / DNS proof / document reference | Audit |
| `state` | Draft / Active / Expired / Revoked | Preflight + egress |

## Evidence of permission

- The record must reference an **owner attestation**: a signed authorization
  (e.g. signed statement or token) and/or a DNS TXT proof of control, depending
  on OQ-1.
- The attestation is retained with the record and never edited; renewing creates
  a new record.

## Audit

- Creating, renewing, and revoking an authorization writes an append-only audit
  event.
- Every scan's audit trail references the authorization id and scope digest it
  ran under, so scanning can be proven lawful after the fact.
- Revocation immediately affects running scans (they pause; egress denies).

## Rules

- No editing of an active authorization; only create, renew, expire, revoke.
- A scope change requires a new attestation and a new digest.
- The artifact may contain identifying data; store it encrypted and access-log it.

## Open questions

- [ ] Accepted attestation format(s) and maximum validity — OQ-1, blocker.
