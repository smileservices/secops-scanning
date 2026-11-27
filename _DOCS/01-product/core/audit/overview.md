# Audit behaviour

`SECOPS` must be able to answer, for any request it ever made: *who authorized
this, under what scope, as part of which scan, and what did we see?*

## What is recorded (append-only)

| Event | Fields (no secrets) | Owner |
|---|---|---|
| Authorization created / revoked | engagement, target, scope digest, actor, timestamp, validity window | engagement owner |
| Scan started / finished | scan id, target id, profile version, actor, start/end, request count | orchestrator |
| Scope decision | scan id, method, host, path, decision (allow/deny), reason code | egress proxy |
| Check executed | scan id, check id+version, endpoint, outcome (candidate/observation/none) | worker |
| Finding created / triaged | finding id, severity, CWE, evidence id, actor, state change | findings service |
| Report exported | report id, engagement, actor, format, timestamp | findings service |

## Rules

- **Secrets never enter the audit trail** — no cookies, tokens, request bodies,
  or credentials, only hashes/identifiers and metadata.
- The audit trail is **append-only**; corrections are new events referencing the
  old id.
- Every scope *deny* is logged with a reason code (`OUT_OF_SCOPE`,
  `PRIVATE_RANGE_BLOCKED`, `AUTH_EXPIRED`, `METHOD_DENIED`, …). A silent block is
  a defect.
- An auditor can reconstruct, per scan, the complete set of requests the scanner
  was *permitted* to send versus those it *did* send.

## Open questions

- [ ] Is the authorization artifact a signed token, a DNS TXT proof, or both?
  See `07-open_questions/index.md` (OQ-1).
